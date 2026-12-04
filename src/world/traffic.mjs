// Living motion — all animated on the GPU (zero per-frame CPU cost): autonomous pods on four-lane boulevards
// (diving into underpasses at crossings), pedestrians on sidewalks and promenades, maglev trains, canal boats,
// atrium flyers and exterior ship traffic.
import * as THREE from '../../vendor/three.module.js';
import { ARM_CONFIGS, ZONES, ARM_R, insideOtherBand, nearStation, armFrameInto, mulberry32 } from './layout.mjs';
import { prepGeometry, mergeIndexed, KitBuilder, CLAD, GLOW } from '../core/kit-builder.mjs';
import { buildCrystalLinerKit } from '../arch/hero-buildings.mjs';

const TAU = Math.PI * 2;

function plain(g) { const o = g.index ? g : g; for (const k of Object.keys(o.attributes)) if (k !== 'position' && k !== 'normal') o.deleteAttribute(k); return o; }
function mergePlain(list) {
  return mergeIndexed(list.map((g) => {
    const c = plain(g.index ? g.clone() : g.clone());
    if (!c.index) { const n = c.attributes.position.count; const ix = new Uint16Array(n); for (let i = 0; i < n; i++) ix[i] = i; c.setIndex(new THREE.BufferAttribute(ix, 1)); }
    return c;
  }));
}

function makeSet(group, bodyGeo, glowGeo, bodyMat, glowMat, A, B, colors, name) {
  const N = A.length / 4;
  if (!N) return null;
  const aA = new THREE.InstancedBufferAttribute(A, 4), aB = new THREE.InstancedBufferAttribute(B, 4);
  const res = [];
  for (const [geo, mat] of [[bodyGeo, bodyMat], [glowGeo, glowMat]]) {
    if (!geo) continue;
    geo.setAttribute('aA', aA);
    geo.setAttribute('aB', aB);
    const im = new THREE.InstancedMesh(geo, mat, N);
    im.frustumCulled = false;
    if (colors && mat === bodyMat) {
      const c = new THREE.Color();
      for (let i = 0; i < N; i++) { c.setHex(colors[i]); im.setColorAt(i, c); }
    }
    im.name = name;
    group.add(im);
    res.push(im);
  }
  return res;
}

export function buildTraffic(scene, mats, opts = {}) {
  const rng = mulberry32(4242);
  const group = new THREE.Group();
  group.name = 'traffic';
  const density = opts.density || 1;

  // ---------------- geometries (forward = +Z)
  const podBody = mergePlain([
    new THREE.CapsuleGeometry(0.34, 0.95, 2, 7).rotateX(Math.PI / 2).scale(1, 0.72, 1).translate(0, 0.33, 0),
    new THREE.SphereGeometry(0.27, 7, 3, 0, TAU, 0, Math.PI / 2).scale(1, 0.8, 1.6).translate(0, 0.52, 0.12),
  ]);
  const podGlow = mergeIndexed([
    prepGeometry('glow', new THREE.BoxGeometry(0.46, 0.06, 0.04), [0, 0.36, 0.83], { color: GLOW.WHITE, k: 1.4 }),
    prepGeometry('glow', new THREE.BoxGeometry(0.5, 0.06, 0.04), [0, 0.38, -0.82], { color: GLOW.RED, k: 1.2 }),
    prepGeometry('glow', new THREE.BoxGeometry(0.02, 0.03, 0.9), [0.34, 0.22, 0], { color: GLOW.CYAN, k: 0.9 }),
    prepGeometry('glow', new THREE.BoxGeometry(0.02, 0.03, 0.9), [-0.34, 0.22, 0], { color: GLOW.CYAN, k: 0.9 }),
  ].map((g) => { g.deleteAttribute('uv'); return g; }));
  const pedBody = mergePlain([
    new THREE.CylinderGeometry(0.1, 0.14, 0.62, 5, 1).translate(0, 0.33, 0),
    new THREE.OctahedronGeometry(0.1, 0).translate(0, 0.76, 0),
  ]);
  const carBody = mergePlain([new THREE.CapsuleGeometry(0.55, 4.9, 3, 10).rotateX(Math.PI / 2).scale(1, 0.85, 1)]);
  const carGlow = mergeIndexed([
    prepGeometry('glow', new THREE.BoxGeometry(0.04, 0.24, 4.6), [0.56, 0.08, 0], { color: GLOW.WARM, k: 1.2 }),
    prepGeometry('glow', new THREE.BoxGeometry(0.04, 0.24, 4.6), [-0.56, 0.08, 0], { color: GLOW.WARM, k: 1.2 }),
    prepGeometry('glow', new THREE.BoxGeometry(1.0, 0.05, 0.05), [0, -0.42, 0], { color: GLOW.CYAN, k: 1 }),
  ]);
  const boatBody = mergePlain([
    new THREE.SphereGeometry(0.5, 12, 6, 0, TAU, Math.PI / 2, Math.PI / 2).scale(0.7, 0.5, 1.9),
    new THREE.SphereGeometry(0.28, 10, 6, 0, TAU, 0, Math.PI / 2).scale(1, 0.8, 1.6).translate(0, 0.02, -0.1),
  ]);
  const boatGlow = mergeIndexed([prepGeometry('glow', new THREE.TorusGeometry(0.62, 0.025, 3, 20).rotateX(Math.PI / 2).scale(0.75, 1, 1.75), [0, 0.02, 0], { color: GLOW.WARM, k: 1.2 })]);
  const flyBody = mergePlain([
    new THREE.CapsuleGeometry(0.32, 1.5, 4, 10).rotateX(Math.PI / 2),
    new THREE.BoxGeometry(1.9, 0.06, 0.5).translate(0, 0, -0.35),
    new THREE.BoxGeometry(0.06, 0.5, 0.45).translate(0, 0.25, -0.65),
  ]);
  const flyGlow = mergeIndexed([
    prepGeometry('glow', new THREE.CylinderGeometry(0.2, 0.2, 0.1, 10).rotateX(Math.PI / 2), [0, 0, -1.12], { color: GLOW.ICE, k: 2 }),
    prepGeometry('glow', new THREE.BoxGeometry(0.06, 0.06, 0.06), [0.95, 0, -0.35], { color: GLOW.GREEN, k: 1.5 }),
    prepGeometry('glow', new THREE.BoxGeometry(0.06, 0.06, 0.06), [-0.95, 0, -0.35], { color: GLOW.RED, k: 1.5 }),
  ]);
  const lk = new KitBuilder();
  buildCrystalLinerKit(lk, 0, 0, 0, 1, 'both');
  const liner = lk.build().near;
  const linerBody = mergePlain([liner.clad]);
  const linerGlow = liner.glow;

  const podPal = [0xf4f7fa, 0xffffff, 0xe8eef4, 0xdfe8ef, 0xf6efe4, 0xcfe6f2, 0xbfe3e0, 0xf2d9d6, 0x9fb7c9, 0xe9e2f5];
  const pedPal = [0xe8e1d4, 0x3f4f62, 0xc96f5a, 0x5c8fb8, 0xf2f2f2, 0x7b9c6b, 0xd8b56a, 0x8a6fb3, 0x2f3540, 0xd98ca5];

  // ---------------- pods on the boulevards
  {
    const A = [], B = [], C = [];
    for (let arm = 0; arm < 3; arm++) {
      const Z = ZONES[arm];
      const lw = (Z.roadOut - Z.roadIn) / 4;
      for (const side of [-1, 1]) {
        for (let lane = 0; lane < 4; lane++) {
          const u = side * (Z.roadIn + (lane + 0.5) * lw);
          const dir = (lane < 2 ? 1 : -1) * side;
          const v = (lane === 0 || lane === 3) ? 7.0 + rng() * 0.6 : 9.5 + rng() * 0.8;
          const om = (v / ARM_R) * dir;
          let s = rng() * 10;
          while (s < TAU * ARM_R - 8) {
            const big = rng() < 0.06;
            A.push(arm, u, 0.02, s / ARM_R);
            B.push(om, big ? 1.55 : 1, 0, 0);
            C.push(big ? 0xe9f3f8 : podPal[Math.floor(rng() * podPal.length)]);
            s += (big ? 14 : 7) + rng() * 16 / density;
          }
        }
      }
    }
    makeSet(group, podBody, podGlow, mats.tBodyArm, mats.tGlowArm, new Float32Array(A), new Float32Array(B), C, 'pods');
  }
  // ---------------- pedestrians (sidewalks + promenades, both directions)
  {
    const A = [], B = [], C = [];
    for (let arm = 0; arm < 3; arm++) {
      const Z = ZONES[arm];
      const bands = [[Z.roadOut + 1.1, Z.walk - 0.25], [Z.bldOut + 0.25, Z.halfW - 0.55]];
      for (const side of [-1, 1]) {
        for (const [a, b] of bands) {
          let s = rng() * 5;
          while (s < TAU * ARM_R) {
            const u = side * (a + rng() * (b - a));
            const th = s / ARM_R;
            const dir = rng() < 0.5 ? 1 : -1;
            const v = 0.65 + rng() * 0.75;
            A.push(arm, u, 0.0, th);
            B.push((v / ARM_R) * dir, 0.95 + rng() * 0.15, 0.035, 8 + rng() * 3);
            C.push(pedPal[Math.floor(rng() * pedPal.length)]);
            s += (2.2 + rng() * 6.5) / density;
          }
        }
      }
    }
    makeSet(group, pedBody, null, mats.tBodyArm, null, new Float32Array(A), new Float32Array(B), C, 'pedestrians');
  }
  // ---------------- maglev trains (6 cars each)
  {
    const A = [], B = [], C = [];
    for (let arm = 0; arm < 3; arm++) {
      const h = ARM_CONFIGS[arm].railH + 0.78;
      for (let tr = 0; tr < 4; tr++) {
        const th0 = (tr / 4) * TAU + rng() * 0.3;
        const om = (16 + rng() * 4) / ARM_R * (tr % 2 ? 1 : -1);
        for (let car = 0; car < 6; car++) {
          A.push(arm, 0, h, th0 + car * (6.1 / ARM_R) * -Math.sign(om));
          B.push(om, 1, 0, 0);
          C.push(car === 0 ? 0xffffff : 0xf0f5f9);
        }
      }
    }
    makeSet(group, carBody, carGlow, mats.tBodyArm, mats.tGlowArm, new Float32Array(A), new Float32Array(B), C, 'trains');
  }
  // ---------------- canal boats (ping-pong within canal segments between plazas)
  {
    const A = [], B = [], C = [];
    for (let arm = 0; arm < 3; arm++) {
      const NS = 720;
      const open = [];
      for (let k = 0; k < NS; k++) {
        const th = ((k + 0.5) / NS) * TAU;
        const p = armFrameInto(arm, th, 0, 0, new THREE.Vector3(), null);
        open.push(!(insideOtherBand(arm, p, ZONES[arm].canal + 4) || nearStation(p, 3)));
      }
      // find runs
      const runs = [];
      let start = -1;
      for (let k = 0; k < NS * 2; k++) {
        const o = open[k % NS];
        if (o && start < 0) start = k;
        if ((!o || k === NS * 2 - 1) && start >= 0) { if (k - start > 8 && start < NS) runs.push([start, Math.min(k, start + NS)]); start = -1; }
      }
      for (const [a, b] of runs) {
        const ta = (a / NS) * TAU, tb = (b / NS) * TAU;
        const mid = (ta + tb) / 2, half = (tb - ta) / 2 - 0.02;
        for (let i = 0; i < 4; i++) {
          A.push(arm, (i % 2 ? 1 : -1) * ZONES[arm].canal * 0.45, 0.42, mid);
          B.push(half, (0.006 + rng() * 0.004) * (i % 2 ? 1 : -1), rng() * TAU, 1 + rng() * 0.3);
          C.push(0xffffff);
        }
      }
    }
    makeSet(group, boatBody, boatGlow, mats.tBodyBoat, mats.tGlowBoat, new Float32Array(A), new Float32Array(B), C, 'boats');
  }
  // ---------------- atrium flyers (inside the sphere, clear of the skyline)
  {
    const A = [], B = [], C = [];
    const q = new THREE.Quaternion(), e = new THREE.Euler();
    for (let i = 0; i < Math.round(320 * density); i++) {
      e.set(rng() * Math.PI, rng() * TAU, rng() * Math.PI);
      q.setFromEuler(e);
      const R = 92 + rng() * 56;
      A.push(q.x, q.y, q.z, q.w);
      B.push(R, ((12 + rng() * 14) / R) * (rng() < 0.5 ? 1 : -1), rng() * TAU, 0.9 + rng() * 0.6);
      C.push(podPal[Math.floor(rng() * podPal.length)]);
    }
    makeSet(group, flyBody, flyGlow, mats.tBodyOrbit, mats.tGlowOrbit, new Float32Array(A), new Float32Array(B), C, 'flyers');
  }
  // ---------------- exterior traffic: shuttles + crystal-sail liners
  {
    const A = [], B = [], C = [];
    const q = new THREE.Quaternion(), e = new THREE.Euler();
    for (let i = 0; i < Math.round(110 * density); i++) {
      e.set((rng() - 0.5) * 1.6, rng() * TAU, (rng() - 0.5) * 1.6);
      q.setFromEuler(e);
      const R = 290 + rng() * 380;
      A.push(q.x, q.y, q.z, q.w);
      B.push(R, ((18 + rng() * 22) / R) * (rng() < 0.5 ? 1 : -1), rng() * TAU, 1.6 + rng() * 1.8);
      C.push(podPal[Math.floor(rng() * podPal.length)]);
    }
    makeSet(group, flyBody.clone(), flyGlow.clone(), mats.tBodyOrbit, mats.tGlowOrbit, new Float32Array(A), new Float32Array(B), C, 'shuttles');
    const LA = [], LB = [], LC = [];
    for (let i = 0; i < 9; i++) {
      e.set((rng() - 0.5) * 0.9, rng() * TAU, (rng() - 0.5) * 0.9);
      q.setFromEuler(e);
      const R = 720 + rng() * 420;
      LA.push(q.x, q.y, q.z, q.w);
      LB.push(R, (6 / R) * (rng() < 0.5 ? 1 : -1), rng() * TAU, 3.2 + rng() * 2.4);
      LC.push(0xffffff);
    }
    makeSet(group, linerBody, linerGlow, mats.tBodyOrbit, mats.tGlowOrbit, new Float32Array(LA), new Float32Array(LB), LC, 'liners');
  }

  scene.add(group);
  return { group };
}

// Cruising crystal-sail liner gliding through the atrium (one CPU-animated hero ship)
export function buildCruiser(scene, mats) {
  const k = new KitBuilder();
  buildCrystalLinerKit(k, 0, 0, 0, 1, 'both');
  const kit = k.build().near;
  const ship = new THREE.Group();
  ship.name = 'cruiser';
  for (const [bucket, geo] of Object.entries(kit)) {
    const m = new THREE.Mesh(geo, mats[bucket]);
    ship.add(m);
  }
  ship.scale.setScalar(3.4);
  scene.add(ship);
  const ahead = new THREE.Vector3(), up = new THREE.Vector3();
  const pathAt = (a, out) => out.set(120 * Math.cos(a), 18 + 10 * Math.sin(2 * a), 120 * Math.sin(a));
  return {
    ship,
    update(t) {
      const a = t * 0.028 + 0.6;
      pathAt(a, ship.position);
      pathAt(a + 0.02, ahead);
      up.set(0.08 * Math.sin(a), 1, 0).normalize();
      ship.up.copy(up);
      ship.lookAt(ahead);
    },
  };
}
