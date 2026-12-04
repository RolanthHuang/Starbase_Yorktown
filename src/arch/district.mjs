// Dense procedural districts: block/plot subdivision along every arm, typology selection, skyline rhythm,
// instanced facade towers (one draw call per typology) and placement of landmark heroes and trees.
import * as THREE from '../../vendor/three.module.js';
import {
  ARM_CONFIGS, ZONES, ARM_R, CIRC, BLOCK_P, STREET_W, CROSSINGS, STATIONS,
  armFrameInto, footprintClear, mulberry32, skyline,
} from '../world/layout.mjs';
import { prepGeometry, mergeIndexed, GLASS_TINT, CLAD, GLOW } from '../core/kit-builder.mjs';
import { boxBase, cylBase, flat } from '../core/geo-utils.mjs';

// ------------------------------------------------------------------ unit typology geometries (1 × 1 footprint, height 1)
function facadeUnit(geo, mode) {
  return prepGeometry('facade', geo, null, { tint: 0xffffff, floorH: 1.6, bayW: 1.4, yOff: 0, mode, style: 8, axis: [0, 0] });
}
function twistGeo(segs = 16, twist = 0.85) {
  const pos = [], idx = [];
  const corners = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
  // side faces, flat per face per segment
  for (let f = 0; f < 4; f++) {
    for (let i = 0; i < segs; i++) {
      const y0 = i / segs, y1 = (i + 1) / segs;
      const a0 = y0 * twist, a1 = y1 * twist;
      const s0 = 1 - y0 * 0.18, s1 = 1 - y1 * 0.18;
      const P = (c, a, s, y) => { const x = c[0] * s, z = c[1] * s; return [x * Math.cos(a) - z * Math.sin(a), y, x * Math.sin(a) + z * Math.cos(a)]; };
      const c0 = corners[f], c1 = corners[(f + 1) % 4];
      const v = [P(c0, a0, s0, y0), P(c1, a0, s0, y0), P(c1, a1, s1, y1), P(c0, a1, s1, y1)];
      const b = pos.length / 3;
      for (const p of v) pos.push(...p);
      idx.push(b, b + 2, b + 1, b, b + 3, b + 2);
    }
  }
  // roof cap
  const a = twist, s = 0.82;
  const b = pos.length / 3;
  for (const c of corners) { const x = c[0] * s, z = c[1] * s; pos.push(x * Math.cos(a) - z * Math.sin(a), 1, x * Math.sin(a) + z * Math.cos(a)); }
  idx.push(b, b + 2, b + 1, b, b + 3, b + 2);
  let g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g = g.toNonIndexed();
  g.computeVertexNormals();
  // orient faces outward
  const p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < p.count; i += 3) {
    const cx = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, cz = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
    const nx = n.getX(i), nz = n.getZ(i), ny = n.getY(i);
    if (Math.abs(ny) < 0.5 && nx * cx + nz * cz < 0) {
      // swap two vertices
      for (const attr of [p, n]) {
        const t = [attr.getX(i + 1), attr.getY(i + 1), attr.getZ(i + 1)];
        attr.setXYZ(i + 1, attr.getX(i + 2), attr.getY(i + 2), attr.getZ(i + 2));
        attr.setXYZ(i + 2, t[0], t[1], t[2]);
      }
    }
  }
  g.computeVertexNormals();
  return g;
}
function merge(list) { return mergeIndexed(list); }

export function buildTypologyGeometries() {
  const T = {};
  // slab tower with crown setback
  T.slab = merge([facadeUnit(boxBase(1, 0.95, 1), 0), facadeUnit(boxBase(0.84, 0.05, 0.84).translate(0, 0.95, 0), 0)]);
  // round / elliptical tower with crown
  T.cyl = merge([facadeUnit(cylBase(0.5, 0.5, 0.95, 28), 1), facadeUnit(cylBase(0.42, 0.42, 0.05, 28).translate(0, 0.95, 0), 1)]);
  // tapered octagonal obelisk (planar facets)
  T.taper = merge([facadeUnit(flat(cylBase(0.33, 0.54, 1, 8).rotateY(Math.PI / 8)), 0)]);
  // three-tier stepped tower
  T.stepped = merge([facadeUnit(boxBase(1, 0.5, 1), 0), facadeUnit(boxBase(0.78, 0.3, 0.78).translate(0, 0.5, 0), 0), facadeUnit(boxBase(0.55, 0.2, 0.55).translate(0, 0.8, 0), 0)]);
  // twisting tower
  T.twist = merge([facadeUnit(twistGeo(16, 0.9), 0)]);
  // courtyard block (square ring)
  T.court = merge([
    facadeUnit(boxBase(1, 1, 0.26).translate(0, 0, 0.37), 0), facadeUnit(boxBase(1, 1, 0.26).translate(0, 0, -0.37), 0),
    facadeUnit(boxBase(0.26, 1, 0.48).translate(0.37, 0, 0), 0), facadeUnit(boxBase(0.26, 1, 0.48).translate(-0.37, 0, 0), 0),
  ]);
  // stepped terrace low-rise
  T.terrace = merge([facadeUnit(boxBase(1, 0.6, 1), 0), facadeUnit(boxBase(1, 0.4, 0.55).translate(0, 0.6, -0.22), 0)]);
  return T;
}

// Rooftop kits (unit footprint, absolute heights) — near-LOD detail
export function buildRoofKits() {
  const kits = [];
  // A: parapet + HVAC + mast + crown light
  {
    const c = [], g = [];
    const P = (geo, xf, preset) => c.push(prepGeometry('clad', geo, xf, { preset }));
    const G = (geo, xf, col, k = 1) => g.push(prepGeometry('glow', geo, xf, { color: col, k }));
    for (const [x, z, w, d] of [[0, 0.49, 1, 0.02], [0, -0.49, 1, 0.02], [0.49, 0, 0.02, 1], [-0.49, 0, 0.02, 1]]) P(boxBase(w, 0.55, d), [x, 0, z], CLAD.SNOW);
    P(boxBase(0.22, 0.7, 0.16), [-0.18, 0, 0.12], CLAD.TITANIUM);
    P(boxBase(0.16, 0.5, 0.22), [0.2, 0, -0.16], CLAD.TITANIUM);
    P(cylBase(0.035, 0.035, 0.3, 8), [0.22, 0.5, -0.16], CLAD.GRAPHITE);
    P(cylBase(0.008, 0.016, 3.2, 5), [0.3, 0, 0.3], CLAD.TITANIUM);
    G(new THREE.OctahedronGeometry(0.05, 0), [0.3, 3.25, 0.3], GLOW.RED, 1.2);
    for (const [x, z, w, d] of [[0, 0.5, 1, 0.01], [0, -0.5, 1, 0.01], [0.5, 0, 0.01, 1], [-0.5, 0, 0.01, 1]]) G(boxBase(w, 0.05, d), [x, 0.58, z], GLOW.CYAN, 0.9);
    kits.push({ clad: mergeIndexed(c), glow: mergeIndexed(g) });
  }
  // B: rooftop garden pergola + skylight + warm crown
  {
    const c = [], g = [], f = [];
    const P = (geo, xf, preset) => c.push(prepGeometry('clad', geo, xf, { preset }));
    const G = (geo, xf, col, k = 1) => g.push(prepGeometry('glow', geo, xf, { color: col, k }));
    for (const [x, z, w, d] of [[0, 0.49, 1, 0.02], [0, -0.49, 1, 0.02], [0.49, 0, 0.02, 1], [-0.49, 0, 0.02, 1]]) P(boxBase(w, 0.4, d), [x, 0, z], CLAD.CHAMPAGNE);
    for (let i = 0; i < 6; i++) P(boxBase(0.012, 0.04, 0.5), [-0.3 + i * 0.12, 1.15, 0.12], CLAD.TIMBER);
    for (const [x, z] of [[-0.32, -0.12], [0.32, -0.12], [-0.32, 0.36], [0.32, 0.36]]) P(cylBase(0.01, 0.01, 1.15, 5), [x, 0, z], CLAD.TITANIUM);
    f.push(prepGeometry('foliage', boxBase(0.5, 0.35, 0.22), [-0.12, 0, -0.3], { color: 0x4f8b5e }));
    f.push(prepGeometry('foliage', new THREE.IcosahedronGeometry(0.12, 0).scale(1, 0.9, 1), [0.3, 0.25, -0.3], { color: 0x3b7a56 }));
    G(boxBase(0.3, 0.06, 0.3), [0.15, 0.0, 0.2], GLOW.WARM, 0.9);
    for (const [x, z, w, d] of [[0, 0.5, 1, 0.01], [0, -0.5, 1, 0.01], [0.5, 0, 0.01, 1], [-0.5, 0, 0.01, 1]]) G(boxBase(w, 0.04, d), [x, 0.42, z], GLOW.WARM, 0.8);
    kits.push({ clad: mergeIndexed(c), glow: mergeIndexed(g), foliage: mergeIndexed(f) });
  }
  return kits;
}

const HERO_CYCLE = [
  'twistedTwins', 'helicalSpire', 'forestCanopy', 'starSailHotel', 'atriumCube', 'ringTower', 'megaTimber',
  'crystalObelisk', 'luxuryMidriseA', 'sailMall', 'luxuryMidriseB', 'bioDomePlaza', 'starshipDrydock',
];
// curated landmarks along the main boulevard views (arm 0, block index → [side -1, side +1])
const CURATED = {
  1: ['forestCanopy', 'helicalSpire'],
  2: ['twistedTwins', 'sailMall'],
  3: ['atriumCube', 'starSailHotel'],
  4: ['megaTimber', 'bioDomePlaza'],
  5: ['crystalObelisk', 'ringTower'],
  6: ['luxuryMidriseB', 'starshipDrydock'],
  [-1]: ['luxuryMidriseA', 'twistedTwins'],
  [-2]: ['helicalSpire', 'forestCanopy'],
  [-3]: ['ringTower', 'atriumCube'],
};

const ROWS = [
  [{ k: 'A', a: 18.8, b: 27.6 }, { k: 'B', a: 28.2, b: 35.0 }, { k: 'C', a: 35.6, b: 40.8 }],
  [{ k: 'A', a: 14.8, b: 22.4 }, { k: 'B', a: 23.0, b: 29.2 }],
  [{ k: 'A', a: 13.0, b: 19.6 }, { k: 'C', a: 20.2, b: 24.4 }],
];
const PLOT = { A: [8, 13], B: [6, 10], C: [4.6, 7.6] };
const TYP = {
  A: [['slab', 30], ['cyl', 18], ['taper', 16], ['twist', 12], ['stepped', 14], ['court', 0], ['terrace', 0]],
  B: [['slab', 32], ['court', 24], ['stepped', 18], ['cyl', 12], ['terrace', 14]],
  C: [['terrace', 46], ['slab', 26], ['court', 14], ['cyl', 14]],
};
const STY = {
  A: [[0, 28], [5, 12], [6, 13], [4, 18], [7, 9], [3, 14], [1, 6]],
  B: [[4, 30], [1, 24], [2, 24], [0, 14], [3, 8]],
  C: [[2, 34], [4, 34], [1, 20], [7, 12]],
};
const TINTS = [[GLASS_TINT.SKY, 30], [GLASS_TINT.GOLD, 18], [GLASS_TINT.EMERALD, 12], [GLASS_TINT.SILVER, 16], [GLASS_TINT.ICE, 12], [GLASS_TINT.TEAL, 8], [GLASS_TINT.ROSE, 4]];

function pick(rng, list) {
  let tot = 0; for (const [, w] of list) tot += w;
  let r = rng() * tot;
  for (const [v, w] of list) { if ((r -= w) <= 0) return v; }
  return list[0][0];
}

function downtownBoost(armId, theta) {
  // taller clusters near plazas and transit stations
  const p = new THREE.Vector3();
  armFrameInto(armId, theta, 0, 0, p, null);
  let best = 1e9;
  for (const c of CROSSINGS) if (c.a === armId || c.b === armId) best = Math.min(best, p.distanceTo(c.pos));
  for (const s of STATIONS) if (s.arm === armId) best = Math.min(best, p.distanceTo(s.pos));
  return 1 + 0.45 * Math.exp(-Math.pow(Math.max(0, best - 40) / 110, 2));
}

export function generateDistricts(seed = 20251204) {
  const rng = mulberry32(seed);
  const proc = [];
  const heroes = [];
  const trees = [];
  const pos = new THREE.Vector3(), quat = new THREE.Quaternion();
  const yawQ = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  const nBlocks = Math.floor(CIRC / BLOCK_P);
  let heroIdx = 0;

  const pushTree = (arm, th, u, h = 0, sc = 1, tone = -1) => {
    armFrameInto(arm, th, u, h, pos, quat);
    yawQ.setFromAxisAngle(up, rng() * Math.PI * 2);
    trees.push({ pos: pos.clone(), quat: quat.clone().multiply(yawQ), scale: sc, tone: tone < 0 ? Math.floor(rng() * 9) : tone });
  };

  for (let arm = 0; arm < 3; arm++) {
    const Z = ZONES[arm];
    const rows = ROWS[arm];
    for (let kb = 0; kb < nBlocks; kb++) {
      const s0 = kb * BLOCK_P + STREET_W + 0.8;
      const s1 = (kb + 1) * BLOCK_P - 0.8;
      const blockSigned = kb <= nBlocks / 2 ? kb : kb - nBlocks; // signed block index for curation
      for (const side of [-1, 1]) {
        let heroType = null;
        if (arm === 0 && CURATED[blockSigned]) heroType = CURATED[blockSigned][side < 0 ? 0 : 1];
        else if ((kb * 7 + arm * 3 + (side > 0 ? 1 : 0)) % (arm === 0 ? 3 : 4) === 0) heroType = HERO_CYCLE[(heroIdx++) % HERO_CYCLE.length];
        let heroSpan = null;
        if (heroType) {
          const scl = arm === 2 ? 0.84 : 0.94 + rng() * 0.12;
          const footS = (heroType === 'starshipDrydock' ? 15.8 : 15) * scl;
          const footU = 14 * scl;
          const sc = (s0 + s1) / 2 + (rng() - 0.5) * 6;
          const th = sc / ARM_R;
          const uIn = rows[0].a, uC = side * (uIn + footU / 2 + 0.2);
          if (footprintClear(arm, th, uC, footU / 2, footS / 2, 3)) {
            armFrameInto(arm, th, uC, 0, pos, quat);
            yawQ.setFromAxisAngle(up, -side * Math.PI / 2);
            heroes.push({ type: heroType, arm, theta: th, u: uC, scale: scl, pos: pos.clone(), quat: quat.clone().multiply(yawQ), seed: rng() });
            heroSpan = [sc - footS / 2 - 1.2, sc + footS / 2 + 1.2, uIn + footU + 0.6];
          }
        }
        for (const row of rows) {
          const depth = row.b - row.a;
          let s = s0;
          while (s < s1 - 3) {
            let len = PLOT[row.k][0] + rng() * (PLOT[row.k][1] - PLOT[row.k][0]);
            if (s + len > s1) len = s1 - s;
            if (len < 4.2) break;
            const sMid = s + len / 2;
            const gap = 0.9 + rng() * 0.8;
            s += len + 0.2;
            // skip plots occupied by a hero
            if (heroSpan && row.a < heroSpan[2] && sMid + len / 2 > heroSpan[0] && sMid - len / 2 < heroSpan[1]) {
              continue;
            }
            const w = depth - 0.6 - rng() * 0.6;          // lateral size
            const d = len - gap;                            // along-ring size
            if (d < 3.2) continue;
            const uC = side * (row.a + 0.3 + w / 2);
            const th = sMid / ARM_R;
            if (!footprintClear(arm, th, uC, w / 2, d / 2, 2.5)) continue;
            const typ = pick(rng, TYP[row.k]);
            const sky = 0.72 + 0.62 * skyline(sMid / 150 + arm * 17.3, arm) * downtownBoost(arm, th);
            let h;
            if (row.k === 'A') h = (16 + 32 * Math.pow(rng(), 1.3)) * sky;
            else if (row.k === 'B') h = (9 + 16 * rng()) * (0.8 + 0.3 * sky);
            else h = 4.2 + 8 * rng();
            if (typ === 'terrace') h = Math.min(h, 14);
            if (typ === 'court') h = Math.min(h, 24);
            h = Math.min(h, arm === 0 ? 62 : 52);
            let ww = w, dd = d;
            if (typ === 'cyl' || typ === 'taper' || typ === 'twist') { const m = Math.min(w, d); ww = typ === 'cyl' ? w : m; dd = typ === 'cyl' ? d : m; }
            const style = pick(rng, STY[row.k]);
            armFrameInto(arm, th, uC, 0, pos, quat);
            const yaw = (typ === 'twist' || typ === 'taper') ? rng() * 0.8 : 0;
            yawQ.setFromAxisAngle(up, yaw);
            const q = quat.clone().multiply(yawQ);
            const tint = new THREE.Color(pick(rng, TINTS));
            proc.push({
              arm, theta: th, u: uC, side, row: row.k, typ, w: ww, d: dd, h, style,
              pos: pos.clone(), quat: q,
              floorMul: row.k === 'A' ? 1.0 + rng() * 0.12 : 0.95 + rng() * 0.1,
              bayMul: 0.8 + rng() * 0.5, seed: style + Math.min(0.99, rng()), lit: row.k === 'A' ? 0.35 + rng() * 0.3 : 0.45 + rng() * 0.35,
              tint,
            });
            // a tree in the gap between plots (garden courts)
            if (rng() < 0.55 && gap > 1.5) pushTree(arm, (sMid + len / 2 + 0.1) / ARM_R, side * (row.a + 0.6 + rng() * (depth - 1.2)), 0, 0.55 + rng() * 0.3);
          }
        }
        // promenade trees
        for (let s = s0 + 2; s < s1 - 1; s += 7 + rng() * 3) {
          const th = s / ARM_R, u = side * (Z.bldOut - 0.4);
          if (footprintClear(arm, th, u, 0.6, 0.6, 1.5)) pushTree(arm, th, u, 0, 0.7 + rng() * 0.35);
        }
      }
    }
  }
  return { proc, heroes, trees };
}

// Build the instanced facade meshes for the procedural fabric
export function buildProceduralCity(mats, proc) {
  const T = buildTypologyGeometries();
  const group = new THREE.Group();
  const byTyp = {};
  for (const b of proc) (byTyp[b.typ] ||= []).push(b);
  const m4 = new THREE.Matrix4(), sc = new THREE.Vector3();
  const meshes = [];
  for (const [typ, list] of Object.entries(byTyp)) {
    const geo = T[typ];
    const ist = new Float32Array(list.length * 4);
    const im = new THREE.InstancedMesh(geo, mats.facade, list.length);
    list.forEach((b, i) => {
      sc.set(b.w, b.h, b.d);
      m4.compose(b.pos, b.quat, sc);
      im.setMatrixAt(i, m4);
      im.setColorAt(i, b.tint);
      ist[i * 4] = b.floorMul; ist[i * 4 + 1] = b.bayMul; ist[i * 4 + 2] = b.seed; ist[i * 4 + 3] = b.lit;
    });
    geo.setAttribute('aIStyle', new THREE.InstancedBufferAttribute(ist, 4));
    im.instanceMatrix.needsUpdate = true;
    im.instanceColor.needsUpdate = true;
    im.castShadow = true;
    im.receiveShadow = true;
    im.computeBoundingSphere();
    im.name = 'proc-' + typ;
    group.add(im);
    meshes.push(im);
  }
  return { group, meshes, count: proc.length };
}
