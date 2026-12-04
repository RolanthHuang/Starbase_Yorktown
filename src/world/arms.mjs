// Habitable arms: spherical boulevard decks (seamlessly clipped at crossings), cliff-face dwellings, plated
// undersides with keels and ribs, raised reflecting canals, park curbs, glass balustrades, maglev viaducts,
// tethers to the shell, crossing plazas with transit terminals, skybridges, street lamps and park trees.
import * as THREE from '../../vendor/three.module.js';
import {
  ARM_CONFIGS, ZONES, ARM_R, DECK_THICK, ARM_N, CROSSINGS, STATIONS,
  armFrameInto, insideOtherBand, nearStation, mulberry32, deckLateral,
} from './layout.mjs';
import { prepGeometry, mergeIndexed, addConstAttribute, KitBuilder, CLAD, GLOW, GLASS_TINT } from '../core/kit-builder.mjs';
import { boxBase, cylBase, createCrispEllipseSlab } from '../core/geo-utils.mjs';

const TAU = Math.PI * 2;
const _p = new THREE.Vector3(), _q = new THREE.Quaternion();

function P(arm, th, u, h) { return armFrameInto(arm, th, u, h, new THREE.Vector3(), null); }

// ------------------------------------------------------------------ clipping against higher-priority arm bands
function lerpVert(A, B, t) {
  const v = { p: A.p.clone().lerp(B.p, t), uv: [A.uv[0] + (B.uv[0] - A.uv[0]) * t, A.uv[1] + (B.uv[1] - A.uv[1]) * t] };
  if (A.n) v.n = A.n.clone().lerp(B.n, t).normalize();
  if (A.up) v.up = A.up.clone().lerp(B.up, t).normalize();
  return v;
}
function clipPoly(poly, n, c, sign) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const A = poly[i], B = poly[(i + 1) % poly.length];
    const da = sign * A.p.dot(n) - c * A.p.length() / ARM_R, db = sign * B.p.dot(n) - c * B.p.length() / ARM_R;
    if (da >= 0) out.push(A);
    if ((da >= 0) !== (db >= 0)) out.push(lerpVert(A, B, da / (da - db)));
  }
  return out;
}
function bandCut(tris, arm) {
  let cur = tris;
  for (let j = 0; j < arm; j++) {
    const n = ARM_N[j], c = ARM_CONFIGS[j].width * 0.5;
    const next = [];
    for (const T of cur) {
      const d = T.map((v) => v.p.dot(n) * ARM_R / v.p.length());
      if (d.every((x) => Math.abs(x) >= c + 1e-3) && (d.every((x) => x > 0) || d.every((x) => x < 0))) { next.push(T); continue; }
      if (d.every((x) => Math.abs(x) < c)) continue;
      for (const sg of [1, -1]) {
        const poly = clipPoly(T, n, c, sg);
        for (let k = 1; k + 1 < poly.length; k++) next.push([poly[0], poly[k], poly[k + 1]]);
      }
    }
    cur = next;
  }
  return cur;
}

// ------------------------------------------------------------------ accumulator → BufferGeometry
class Acc {
  constructor() { this.pos = []; this.nor = []; this.uv = []; this.ext = {}; }
  tri(T, normalFn, extra) {
    for (const v of T) {
      this.pos.push(v.p.x, v.p.y, v.p.z);
      const n = normalFn ? normalFn(v) : v.n;
      this.nor.push(n.x, n.y, n.z);
      this.uv.push(v.uv[0], v.uv[1]);
      if (extra) for (const [k, fn] of Object.entries(extra)) { const val = fn(v); (this.ext[k] ||= { size: val.length, d: [] }).d.push(...val); }
    }
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    for (const [k, e] of Object.entries(this.ext)) g.setAttribute(k, new THREE.Float32BufferAttribute(e.d, e.size));
    const n = this.pos.length / 3;
    const idx = new Uint32Array(n);
    for (let i = 0; i < n; i++) idx[i] = i;
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.computeBoundingSphere();
    return g;
  }
}

// grid surface over (theta, u) at height h; normal sign: -1 toward core (deck), +1 outward (underside)
function gridSurface(acc, arm, us, h, NS, nsign, extra) {
  const ds = TAU / NS;
  for (let k = 0; k < NS; k++) {
    const t0 = k * ds, t1 = (k + 1) * ds;
    for (let j = 0; j + 1 < us.length; j++) {
      const u0 = us[j], u1 = us[j + 1];
      const V = (t, u) => ({ p: P(arm, t, u, h), uv: [u, t * ARM_R] });
      const a = V(t0, u0), b = V(t1, u0), c = V(t1, u1), d = V(t0, u1);
      const tris = bandCut([[a, b, c], [a, c, d]], arm);
      for (const T of tris) {
        // winding toward the normal side
        const e1 = T[1].p.clone().sub(T[0].p), e2 = T[2].p.clone().sub(T[0].p);
        const fn = e1.cross(e2);
        const want = T[0].p.clone().multiplyScalar(nsign);
        const TT = fn.dot(want) >= 0 ? T : [T[0], T[2], T[1]];
        acc.tri(TT, (v) => v.p.clone().normalize().multiplyScalar(nsign), extra);
      }
    }
  }
}

// swept rectangle (u0..u1, h0..h1) along theta, segments skipped where skip(theta) is true
function sweepBox(list, arm, u0, u1, h0, h1, NS, skip, faces = 'all') {
  const ds = TAU / NS;
  const pos = [], nor = [], idx = [];
  const quad = (a, b, c, d, n) => {
    const base = pos.length / 3;
    for (const v of [a, b, c, d]) { pos.push(v.x, v.y, v.z); nor.push(n.x, n.y, n.z); }
    const e = b.clone().sub(a).cross(c.clone().sub(a));
    if (e.dot(n) >= 0) idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    else idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
  };
  const q = new THREE.Quaternion(), pp = new THREE.Vector3();
  for (let k = 0; k < NS; k++) {
    const t0 = k * ds, t1 = (k + 1) * ds, tm = (t0 + t1) / 2;
    if (skip && skip(tm)) continue;
    const C = (t, u, h) => P(arm, t, u, h);
    armFrameInto(arm, tm, (u0 + u1) / 2, (h0 + h1) / 2, pp, q);
    const R = new THREE.Vector3(1, 0, 0).applyQuaternion(q), U = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
    if (faces === 'all' || faces.includes('top')) quad(C(t0, u0, h1), C(t1, u0, h1), C(t1, u1, h1), C(t0, u1, h1), U);
    if (faces === 'all' || faces.includes('bot')) quad(C(t0, u0, h0), C(t1, u0, h0), C(t1, u1, h0), C(t0, u1, h0), U.clone().negate());
    if (faces === 'all' || faces.includes('in')) quad(C(t0, u0, h0), C(t1, u0, h0), C(t1, u0, h1), C(t0, u0, h1), R.clone().negate());
    if (faces === 'all' || faces.includes('out')) quad(C(t0, u1, h0), C(t1, u1, h0), C(t1, u1, h1), C(t0, u1, h1), R);
  }
  if (!pos.length) return;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  list.push(g);
}

function plazaSkip(arm, margin = 2) {
  return (th) => {
    const p = P(arm, th, 0, 0);
    return insideOtherBand(arm, p, margin) || nearStation(p, 1);
  };
}

export function buildArms(scene, mats, opts = {}) {
  const NS = opts.segments || 720;
  const rng = mulberry32(777);
  const group = new THREE.Group();
  group.name = 'arms';
  const trees = [];
  const lampMats = [];
  const out = { group, trees, lanes: [] };

  const deckAcc = new Acc(), hullAcc = new Acc(), cliffAcc = new Acc();
  const clad = { stone: [], snow: [], titan: [], hull: [], timber: [] };
  const glow = [];
  const glass = [];
  const water = [];

  for (let arm = 0; arm < 3; arm++) {
    const cfg = ARM_CONFIGS[arm], Z = ZONES[arm];
    const hw = Z.halfW;
    // ---- deck
    const us = [-hw, -Z.bldOut, -Z.walk, -Z.roadOut, -Z.roadIn, -Z.park, -Z.canal, 0, Z.canal, Z.park, Z.roadIn, Z.roadOut, Z.walk, Z.bldOut, hw];
    gridSurface(deckAcc, arm, us, 0, NS, -1, { aArm: () => [arm] });
    // ---- underside hull
    gridSurface(hullAcc, arm, [-hw, -hw * 0.5, 0, hw * 0.5, hw], -DECK_THICK, NS / 2, 1, null);
    // ---- cliff walls (facade mode 2: u = side * arc, v = height above wall bottom, up = toward core)
    for (const side of [-1, 1]) {
      const ds = TAU / NS;
      for (let k = 0; k < NS; k++) {
        const t0 = k * ds, t1 = t0 + ds;
        const mk = (t, h) => {
          const pos = new THREE.Vector3(), q = new THREE.Quaternion();
          armFrameInto(arm, t, side * hw, h, pos, q);
          const n = new THREE.Vector3(side, 0, 0).applyQuaternion(q);
          const up = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
          return { p: pos, n, up, uv: [side * t * ARM_R, h + DECK_THICK] };
        };
        const a = mk(t0, -DECK_THICK), b = mk(t1, -DECK_THICK), c = mk(t1, 0), d = mk(t0, 0);
        const tris = bandCut([[a, b, c], [a, c, d]], arm);
        for (const T of tris) {
          const fn = T[1].p.clone().sub(T[0].p).cross(T[2].p.clone().sub(T[0].p));
          const TT = fn.dot(T[0].n) >= 0 ? T : [T[0], T[2], T[1]];
          cliffAcc.tri(TT, (v) => v.n, { aFUp: (v) => [v.up.x, v.up.y, v.up.z] });
        }
      }
    }
    // ---- raised reflecting canal (walls + water), skipped through plazas
    const skipC = plazaSkip(arm, Z.canal + 2);
    for (const s of [-1, 1]) sweepBox(clad.stone, arm, s > 0 ? Z.canal - 0.4 : -Z.canal, s > 0 ? Z.canal : -Z.canal + 0.4, 0, 0.62, NS, skipC);
    {
      const ds = TAU / NS;
      const pos = [], nor = [], uv = [], tan = [], idx = [];
      for (let k = 0; k < NS; k++) {
        const t0 = k * ds, t1 = t0 + ds;
        if (skipC((t0 + t1) / 2)) continue;
        const base = pos.length / 3;
        for (const [t, u] of [[t0, -Z.canal + 0.4], [t1, -Z.canal + 0.4], [t1, Z.canal - 0.4], [t0, Z.canal - 0.4]]) {
          const pp = new THREE.Vector3(), q = new THREE.Quaternion();
          armFrameInto(arm, t, u, 0.4, pp, q);
          const nn = new THREE.Vector3(0, 1, 0).applyQuaternion(q), rr = new THREE.Vector3(1, 0, 0).applyQuaternion(q);
          pos.push(pp.x, pp.y, pp.z); nor.push(nn.x, nn.y, nn.z); uv.push(u, t * ARM_R); tan.push(rr.x, rr.y, rr.z);
        }
        idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setAttribute('aTanU', new THREE.Float32BufferAttribute(tan, 3));
      g.setIndex(idx);
      // fix winding toward normal
      const pa = g.attributes.position, na = g.attributes.normal, ia = g.index.array;
      const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), N = new THREE.Vector3();
      for (let i = 0; i < ia.length; i += 3) {
        A.fromBufferAttribute(pa, ia[i]); B.fromBufferAttribute(pa, ia[i + 1]); C.fromBufferAttribute(pa, ia[i + 2]); N.fromBufferAttribute(na, ia[i]);
        if (B.sub(A).cross(C.sub(A)).dot(N) < 0) { const t = ia[i + 1]; ia[i + 1] = ia[i + 2]; ia[i + 2] = t; }
      }
      water.push(g);
    }
    // ---- park curbs + planter edges
    const skipP = plazaSkip(arm, 1);
    for (const s of [-1, 1]) sweepBox(clad.stone, arm, s > 0 ? Z.park - 0.25 : -Z.park, s > 0 ? Z.park : -Z.park + 0.25, 0, 0.32, NS, skipP);
    // ---- edge balustrade: glass panes + titanium handrail + warm glow strip
    const skipB = (th) => { const p = P(arm, th, hw, 0), q2 = P(arm, th, -hw, 0); return insideOtherBand(arm, p, 0.5) && insideOtherBand(arm, q2, 0.5); };
    for (const s of [-1, 1]) {
      const sk = (th) => insideOtherBand(arm, P(arm, th, s * hw, 0), 0.5);
      const ua = s > 0 ? hw - 0.16 : -hw + 0.12, ub = ua + 0.04;
      sweepBox(glass, arm, ua, ub, 0.05, 1.15, NS, sk, ['in', 'out']);
      sweepBox(clad.titan, arm, ua - 0.05, ub + 0.05, 1.15, 1.25, NS, sk);
      sweepBox(glow, arm, ua - 0.02, ub + 0.02, 1.08, 1.13, NS, sk, ['in', 'out', 'bot']);
      // fascia glow line along the top edge of the cliff
      sweepBox(glow, arm, s > 0 ? hw - 0.02 : -hw - 0.06, s > 0 ? hw + 0.06 : -hw + 0.02, -0.5, -0.38, NS, sk, ['out', 'in']);
    }
    void skipB;
    // ---- keel beam + glow line under the hull
    const skipK = (th) => insideOtherBand(arm, P(arm, th, 0, 0), 3);
    sweepBox(clad.hull, arm, -1.5, 1.5, -DECK_THICK - 3.4, -DECK_THICK, NS / 2, skipK);
    sweepBox(glow, arm, -0.3, 0.3, -DECK_THICK - 3.5, -DECK_THICK - 3.38, NS / 2, skipK, ['bot']);
    // ---- maglev viaduct (elevated, different height per arm so crossings pass over each other)
    sweepBox(clad.titan, arm, -0.75, 0.75, cfg.railH - 0.5, cfg.railH + 0.22, NS, null);
    for (const s of [-1, 1]) sweepBox(glow, arm, s * 0.76 - 0.03, s * 0.76 + 0.03, cfg.railH - 0.2, cfg.railH - 0.08, NS, null, ['in', 'out']);
    out.lanes.push({ arm, railH: cfg.railH });
  }

  // ---------------- instanced structure: ribs, cliff balconies, viaduct pylons, tethers, lamps
  const inst = {};
  const addInst = (key, theta, u, h, arm, extraQ = null, scale = null) => {
    const pp = new THREE.Vector3(), q = new THREE.Quaternion();
    armFrameInto(arm, theta, u, h, pp, q);
    if (extraQ) q.multiply(extraQ);
    (inst[key] ||= []).push(new THREE.Matrix4().compose(pp, q, scale || new THREE.Vector3(1, 1, 1)));
  };
  const flipQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI);
  for (let arm = 0; arm < 3; arm++) {
    const Z = ZONES[arm], hw = Z.halfW, cfg = ARM_CONFIGS[arm];
    // ribs every 2°
    for (let k = 0; k < 180; k++) {
      const th = (k / 180) * TAU;
      if (insideOtherBand(arm, P(arm, th, 0, 0), 4)) continue;
      addInst('rib', th, 0, -DECK_THICK - 0.8, arm, null, new THREE.Vector3(hw * 2 + 2.4, 1, 1));
    }
    // cliff balconies (two levels) + their glow lips
    const NB = Math.floor((TAU * ARM_R) / 4.2);
    for (let k = 0; k < NB; k++) {
      const th = (k / NB) * TAU;
      for (const s of [-1, 1]) {
        if (insideOtherBand(arm, P(arm, th, s * hw, 0), 1)) continue;
        for (const lv of [-3.55, -7.05]) {
          if (rng() < 0.18) continue;
          addInst('balc', th, s * (hw + 0.55), lv, arm, s < 0 ? new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI) : null);
        }
      }
    }
    // viaduct pylons every ~12 units, standing in the canal
    const NP = Math.floor((TAU * ARM_R) / 12);
    for (let k = 0; k < NP; k++) {
      const th = (k / NP) * TAU + 0.013;
      const pc = P(arm, th, 0, 0);
      let nearTerm = false;
      for (const c of CROSSINGS) if (pc.distanceTo(c.pos) < 8) nearTerm = true;
      for (const st of STATIONS) if (pc.distanceTo(st.pos) < 7) nearTerm = true;
      if (nearTerm) continue;
      addInst('pylon', th, 0, 0, arm, null, new THREE.Vector3(1, cfg.railH - 0.5, 1));
    }
    // tethers from the hull to the glass shell
    for (let k = 0; k < 24; k++) {
      const th = (k / 24) * TAU + 0.07;
      for (const s of [-1, 1]) {
        if (insideOtherBand(arm, P(arm, th, s * hw * 0.55, 0), 4)) continue;
        const L = 258 - (ARM_R + DECK_THICK + 0.6) - 0.6;
        addInst('tether', th, s * hw * 0.55, -DECK_THICK - 0.6, arm, flipQ, new THREE.Vector3(1, L, 1));
        addInst('tetherCap', th, s * hw * 0.55, -(257.4 - ARM_R), arm, flipQ);
      }
    }
    // street lamps: curbside + promenade
    const lamp = (th, u, facing) => {
      const p = P(arm, th, u, 0);
      if (insideOtherBand(arm, p, 1) || nearStation(p, 1)) return;
      addInst('lamp', th, u, 0, arm, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), facing));
    };
    const NL = Math.floor((TAU * ARM_R) / 9);
    for (let k = 0; k < NL; k++) {
      const th = (k / NL) * TAU;
      lamp(th, Z.roadOut + 0.45, Math.PI); lamp(th + 0.02, -Z.roadOut - 0.45, 0);
      if (k % 2 === 0) { lamp(th + 0.01, hw - 0.8, Math.PI); lamp(th + 0.01, -hw + 0.8, 0); }
    }
    // park trees (two staggered rows per side)
    const NT = Math.floor((TAU * ARM_R) / 6.5);
    for (let k = 0; k < NT; k++) {
      const th = (k / NT) * TAU + rng() * 0.004;
      for (const s of [-1, 1]) {
        const u = s * ((Z.canal + 0.6 + Z.park) / 2 + (k % 2 ? 0.55 : -0.55) * (Z.park - Z.canal - 0.6) * 0.4);
        const p = P(arm, th, u, 0);
        if (insideOtherBand(arm, p, 2) || nearStation(p, 2)) continue;
        const pp = new THREE.Vector3(), q = new THREE.Quaternion();
        armFrameInto(arm, th, u, 0, pp, q);
        q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng() * TAU));
        const tone = (arm === 0 && (k % 7 === 0)) ? 5 : (k % 11 === 0 ? 7 : Math.floor(rng() * 5));
        trees.push({ pos: pp, quat: q, scale: 0.85 + rng() * 0.45, tone });
      }
    }
  }
  const unitBox = boxBase(1, 1, 1);
  const instDefs = {
    rib: { geos: [['clad', prepGeometry('clad', new THREE.BoxGeometry(1, 1.4, 1.2), null, { preset: CLAD.HULL })]] },
    balc: {
      geos: [
        ['clad', prepGeometry('clad', new THREE.BoxGeometry(1.1, 0.14, 3.6), null, { preset: CLAD.SNOW })],
        ['glass', prepGeometry('glass', new THREE.BoxGeometry(0.03, 0.8, 3.5).translate(0.52, 0.47, 0), null, { tint: GLASS_TINT.ICE })],
        ['glow', prepGeometry('glow', new THREE.BoxGeometry(0.05, 0.04, 3.5).translate(0.53, -0.08, 0), null, { color: GLOW.WARM, k: 0.8 })],
      ],
    },
    pylon: {
      geos: [['clad', mergeIndexed([prepGeometry('clad', cylBase(0.32, 0.42, 1, 8), null, { preset: CLAD.TITANIUM })])]],
    },
    tether: { geos: [['clad', prepGeometry('clad', new THREE.CylinderGeometry(0.55, 0.85, 1, 6).translate(0, 0.5, 0), null, { preset: CLAD.TITANIUM })]] },
    tetherCap: {
      geos: [
        ['clad', prepGeometry('clad', new THREE.CylinderGeometry(1.8, 1.2, 1.2, 6), null, { preset: CLAD.PEARL })],
        ['glow', prepGeometry('glow', new THREE.TorusGeometry(1.9, 0.14, 4, 12).rotateX(Math.PI / 2), null, { color: GLOW.ICE })],
      ],
    },
    lamp: {
      geos: [
        ['clad', mergeIndexed([
          prepGeometry('clad', cylBase(0.05, 0.085, 3.6, 4), null, { preset: CLAD.TITANIUM }),
          prepGeometry('clad', new THREE.BoxGeometry(0.9, 0.06, 0.08), [0.42, 3.55, 0], { preset: CLAD.TITANIUM }),
          prepGeometry('clad', cylBase(0.16, 0.16, 0.3, 5), [0, 0, 0], { preset: CLAD.GRAPHITE }),
        ])],
        ['glow', prepGeometry('glow', new THREE.BoxGeometry(0.42, 0.06, 0.2), [0.75, 3.49, 0], { color: GLOW.WARM, k: 1.4 })],
      ],
    },
  };
  void unitBox;
  for (const [key, list] of Object.entries(inst)) {
    for (const [bucket, geo] of instDefs[key].geos) {
      const im = new THREE.InstancedMesh(geo, mats[bucket], list.length);
      list.forEach((m, i) => im.setMatrixAt(i, m));
      im.computeBoundingSphere();
      im.castShadow = bucket === 'clad' && (key === 'pylon' || key === 'lamp');
      im.receiveShadow = bucket !== 'glow';
      im.name = `arm-${key}-${bucket}`;
      group.add(im);
    }
  }

  // ---------------- merged meshes
  const deck = new THREE.Mesh(deckAcc.geometry(), mats.deck);
  deck.receiveShadow = true; deck.name = 'arm-deck';
  const hull = new THREE.Mesh(hullAcc.geometry(), mats.hull);
  hull.receiveShadow = true; hull.name = 'arm-hull';
  const cliffGeo = cliffAcc.geometry();
  {
    const n = cliffGeo.attributes.position.count;
    addConstAttribute(cliffGeo, 'aTint', [0.86, 0.93, 0.98]);
    addConstAttribute(cliffGeo, 'aFStyle', [1.76, 1.5, 0, 2 + 4 * 4]);
    addConstAttribute(cliffGeo, 'aIStyle', [1, 1, 4.61, 0.6]);
    void n;
  }
  const cliff = new THREE.Mesh(cliffGeo, mats.facade);
  cliff.receiveShadow = true; cliff.name = 'arm-cliff';
  group.add(deck, hull, cliff);
  const cladList = [
    ...clad.stone.map((g) => prepGeometry('clad', g, null, { preset: CLAD.STONE })),
    ...clad.titan.map((g) => prepGeometry('clad', g, null, { preset: CLAD.TITANIUM })),
    ...clad.hull.map((g) => prepGeometry('clad', g, null, { preset: CLAD.HULL })),
  ];
  const cladMesh = new THREE.Mesh(mergeIndexed(cladList), mats.clad);
  cladMesh.receiveShadow = true; cladMesh.castShadow = true; cladMesh.name = 'arm-clad';
  const glowMesh = new THREE.Mesh(mergeIndexed(glow.map((g) => prepGeometry('glow', g, null, { color: GLOW.WARM, k: 1 }))), mats.glow);
  glowMesh.name = 'arm-glow';
  const glassMesh = new THREE.Mesh(mergeIndexed(glass.map((g) => prepGeometry('glass', g, null, { tint: GLASS_TINT.ICE }))), mats.glass);
  glassMesh.name = 'arm-glass';
  const waterMesh = new THREE.Mesh(mergeIndexed(water.map((g) => prepGeometry('water', g, null, {}))), mats.water);
  waterMesh.receiveShadow = true; waterMesh.name = 'arm-water';
  group.add(cladMesh, glowMesh, glassMesh, waterMesh);

  // ---------------- crossing plazas + station terminals
  const tk = new KitBuilder();
  const termKit = (r, h) => {
    const k = new KitBuilder();
    k.clad(new THREE.CylinderGeometry(r + 1.2, r + 1.6, 0.5, 40).translate(0, 0.25, 0), null, CLAD.STONE);
    k.facade(cylBase(r, r, h, 40, true), [0, 0.5, 0], { tint: GLASS_TINT.GOLD, floorH: 3.4, bayW: 1.6, yOff: 0.5, mode: 1, style: 0, axis: [0, 0] });
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; k.clad(cylBase(0.16, 0.2, h, 8), [Math.cos(a) * (r + 0.35), 0.5, Math.sin(a) * (r + 0.35)], CLAD.SNOW); }
    k.clad(createCrispEllipseSlab(r + 3.2, 0.5, r + 3.2, 0.06, 48), [0, h + 0.5, 0], CLAD.SNOW);
    k.glow(new THREE.TorusGeometry(r + 3.15, 0.1, 6, 64), [0, h + 0.48, 0, Math.PI / 2, 0, 0], GLOW.WARM, 1.2);
    k.glow(new THREE.TorusGeometry(r + 0.4, 0.07, 6, 64), [0, 3.9, 0, Math.PI / 2, 0, 0], GLOW.CYAN);
    k.glass(new THREE.SphereGeometry(r * 0.75, 32, 12, 0, TAU, 0, Math.PI * 0.42), [0, h + 0.9, 0], GLASS_TINT.ICE);
    k.water(new THREE.RingGeometry(r + 0.6, r + 1.1, 48).rotateX(-Math.PI / 2), [0, 0.52, 0]);
    return k.build().near;
  };
  const terminals = [];
  for (const c of CROSSINGS) terminals.push({ pos: c.pos, kit: 'big' });
  for (const s of STATIONS) terminals.push({ pos: s.pos, kit: 'small' });
  const kits = { big: termKit(5.2, 14), small: termKit(4.4, 12) };
  void tk;
  for (const kind of ['big', 'small']) {
    const list = terminals.filter((t) => t.kit === kind);
    for (const [bucket, geo] of Object.entries(kits[kind])) {
      const im = new THREE.InstancedMesh(geo, mats[bucket], list.length);
      list.forEach((t, i) => {
        const up = t.pos.clone().normalize().negate();
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), up);
        im.setMatrixAt(i, new THREE.Matrix4().compose(t.pos, q, new THREE.Vector3(1, 1, 1)));
      });
      if (bucket === 'facade') {
        const a = new Float32Array(list.length * 4);
        for (let i = 0; i < list.length; i++) a.set([1, 1, 0.53, 0.8], i * 4);
        geo.setAttribute('aIStyle', new THREE.InstancedBufferAttribute(a, 4));
      }
      im.computeBoundingSphere();
      im.castShadow = bucket === 'clad' || bucket === 'facade';
      im.receiveShadow = true;
      group.add(im);
    }
  }
  // plaza groves (outside every road band, inside both decks)
  for (const c of CROSSINGS) {
    const nrm = c.pos.clone().normalize();
    const e1 = new THREE.Vector3().crossVectors(nrm, Math.abs(nrm.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0)).normalize();
    const e2 = new THREE.Vector3().crossVectors(nrm, e1);
    for (let r = 20; r < 60; r += 4.5) {
      for (let k = 0; k < 28; k++) {
        const a = (k / 28) * TAU + r * 0.1;
        const p = c.pos.clone().addScaledVector(e1, Math.cos(a) * r).addScaledVector(e2, Math.sin(a) * r).setLength(ARM_R);
        const la = Math.abs(deckLateral(c.a, p)), lb = Math.abs(deckLateral(c.b, p));
        const Za = ZONES[c.a], Zb = ZONES[c.b];
        const okA = la > Za.roadOut + 2.5 && la < Za.halfW - 2.5;
        const okB = lb > Zb.roadOut + 2.5 && lb < Zb.halfW - 2.5;
        const inA = la < Za.halfW - 2.5, inB = lb < Zb.halfW - 2.5;
        if (!(inA && inB && okA && okB)) continue;
        if (rng() < 0.45) continue;
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().normalize().negate());
        q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng() * TAU));
        trees.push({ pos: p, quat: q, scale: 0.9 + rng() * 0.6, tone: rng() < 0.3 ? 5 : Math.floor(rng() * 5) });
      }
    }
  }

  scene.add(group);
  out.lampMats = lampMats;
  return out;
}

// Skybridges across the boulevard between facing frontage towers
export function buildSkybridges(scene, mats, slots) {
  const group = new THREE.Group();
  group.name = 'skybridges';
  const byArm = [[], [], []];
  for (const s of slots) byArm[s.arm].push(s);
  for (let arm = 0; arm < 3; arm++) {
    if (!byArm[arm].length) continue;
    const Z = ZONES[arm];
    const span = (Z.bldIn - 0.2) * 2;
    const k = new KitBuilder();
    k.clad(boxBase(span, 0.3, 3.0), [0, 0, 0], CLAD.SNOW);
    const can = new THREE.CylinderGeometry(1.75, 1.75, span - 0.4, 20, 1, true, 0, Math.PI);
    can.rotateZ(Math.PI / 2);
    k.glass(can, [0, 0.3, 0], GLASS_TINT.ICE);
    for (let i = 0; i <= 10; i++) {
      const x = -span / 2 + 0.2 + (i / 10) * (span - 0.4);
      k.clad(new THREE.TorusGeometry(1.78, 0.06, 4, 14, Math.PI), [x, 0.3, 0, 0, Math.PI / 2, 0], CLAD.TITANIUM, 'near');
    }
    for (const z of [1.45, -1.45]) k.glow(new THREE.BoxGeometry(span - 0.4, 0.06, 0.08), [0, 0.02, z], GLOW.WARM, 1.1);
    k.glow(new THREE.BoxGeometry(span - 0.4, 0.05, 0.05), [0, 2.02, 0], GLOW.CYAN, 0.8);
    // under-arch truss
    const pts = [];
    for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push(new THREE.Vector3(-span / 2 + t * span, -Math.sin(t * Math.PI) * 1.6, 0)); }
    const arch = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.16, 6, false);
    k.clad(arch, [0, -0.1, 1.2], CLAD.TITANIUM);
    k.clad(arch, [0, -0.1, -1.2], CLAD.TITANIUM);
    const kit = k.build().near;
    const list = byArm[arm];
    for (const [bucket, geo] of Object.entries(kit)) {
      const im = new THREE.InstancedMesh(geo, mats[bucket], list.length);
      list.forEach((s, i) => {
        const pp = new THREE.Vector3(), q = new THREE.Quaternion();
        armFrameInto(arm, s.theta, 0, s.h, pp, q);
        im.setMatrixAt(i, new THREE.Matrix4().compose(pp, q, new THREE.Vector3(1, 1, 1)));
      });
      im.computeBoundingSphere();
      im.castShadow = bucket === 'clad';
      im.receiveShadow = true;
      group.add(im);
    }
  }
  scene.add(group);
  return group;
}
