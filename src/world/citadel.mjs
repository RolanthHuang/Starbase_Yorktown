// Central starport citadel: faceted crystal core with habitable facets, tiered garden decks, three slowly rotating
// rings (the outermost habitable with docking bays), ten glass transit shafts with travelling capsules.
import * as THREE from '../../vendor/three.module.js';
import { ARM_R, SHAFT_DIRS } from './layout.mjs';
import { KitBuilder, CLAD, GLOW, GLASS_TINT, LEAF, prepGeometry, mergeIndexed, addConstAttribute } from '../core/kit-builder.mjs';
import { createCrispEllipseSlab, cylBase, ringSweep, ringBand, rectProfile, treeGeometries, flat } from '../core/geo-utils.mjs';
import { buildCrystalLinerKit } from '../arch/hero-buildings.mjs';

const TAU = Math.PI * 2;
const V2 = (x, y) => new THREE.Vector2(x, y);
const TREE = treeGeometries(1);

function addMeshes(group, kitSet, mats, istyle) {
  for (const [bucket, geo] of Object.entries(kitSet)) {
    if (bucket === 'facade') addConstAttribute(geo, 'aIStyle', istyle);
    const m = new THREE.Mesh(geo, mats[bucket]);
    m.castShadow = bucket === 'clad' || bucket === 'facade';
    m.receiveShadow = bucket !== 'glow';
    group.add(m);
  }
}

export function buildCitadel(scene, mats, beacons, halos) {
  const citadel = new THREE.Group();
  citadel.name = 'citadel';
  const k = new KitBuilder();

  // ---- faceted crystal core
  const prof = [[1.2, -58], [6.5, -42], [13.5, -22], [20.0, -6], [22.5, 2], [16.0, 20], [10.5, 40], [2.2, 58]];
  const pts = prof.map(([r, y]) => V2(r, y));
  k.facade(flat(new THREE.LatheGeometry(pts, 12)), null, { tint: GLASS_TINT.ICE, floorH: 2.0, bayW: 1.6, yOff: -58, mode: 0, style: 0 });
  for (let e = 0; e < 12; e++) {
    const a = (e / 12) * TAU;
    const cp = prof.map(([r, y]) => new THREE.Vector3(Math.sin(a) * (r + 0.15), y, Math.cos(a) * (r + 0.15)));
    const curve = new THREE.CatmullRomCurve3(cp, false, 'catmullrom', 0.05);
    k.clad(new THREE.TubeGeometry(curve, 48, e % 2 ? 0.28 : 0.5, 5, false), null, CLAD.SNOW);
    if (e % 2 === 0) k.glow(new THREE.TubeGeometry(curve, 48, 0.12, 4, false), [0, 0, 0, 0, 0.02, 0], GLOW.ICE, 1.2);
  }
  // ---- tiered garden decks
  const decks = [[-28, 15, CLAD.PEARL, false], [-14, 21, CLAD.TITANIUM, false], [0, 31, CLAD.SNOW, true], [14, 23, CLAD.TITANIUM, false], [28, 16, CLAD.PEARL, true], [42, 10, CLAD.GOLD, false]];
  for (const [y, r, preset, garden] of decks) {
    k.clad(createCrispEllipseSlab(r, 2.0, r, 0.16, 64), [0, y - 1, 0], preset);
    k.glow(new THREE.TorusGeometry(r + 0.35, 0.3, 8, 72), [0, y, 0, Math.PI / 2, 0, 0], y === 0 ? GLOW.WARM : GLOW.CYAN);
    k.glass(new THREE.CylinderGeometry(r - 0.2, r - 0.2, 1.0, 64, 1, true), [0, y + 1.55, 0], GLASS_TINT.ICE, 'near');
    k.glow(new THREE.TorusGeometry(r - 0.2, 0.05, 4, 72), [0, y + 2.06, 0, Math.PI / 2, 0, 0], GLOW.WARM, 0.8, 'near');
    // lantern lounges ring on the deck
    const lr = r * 0.78, n = Math.max(6, Math.round(r / 3));
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU;
      if (garden) {
        const s = 1.4 + (i % 3) * 0.25;
        k.clad(TREE.trunk, [Math.cos(a) * lr, y + 1, Math.sin(a) * lr, 0, 0, 0, s, s, s], CLAD.TIMBER, 'near');
        k.foliage(TREE.canopy, [Math.cos(a) * lr, y + 1, Math.sin(a) * lr, 0, a, 0, s, s, s], LEAF[i % LEAF.length], 'near');
        k.foliage(TREE.farCanopy, [Math.cos(a) * lr, y + 1, Math.sin(a) * lr, 0, 0, 0, s, s, s], LEAF[i % LEAF.length], 'far');
      } else if (i % 2 === 0) {
        k.facade(cylBase(1.3, 1.4, 2.6, 12), [Math.cos(a) * lr, y + 1, Math.sin(a) * lr], { tint: GLASS_TINT.GOLD, floorH: 2.6, bayW: 0.9, yOff: y + 1, mode: 1, style: 7 });
      }
    }
  }
  // spire masts + beacons
  for (const s of [1, -1]) {
    k.clad(new THREE.CylinderGeometry(0.15, 0.9, 16, 8), [0, s * 66, 0, s < 0 ? Math.PI : 0, 0, 0], CLAD.TITANIUM);
    k.glow(new THREE.OctahedronGeometry(1.1, 0), [0, s * 75, 0], GLOW.PEARL, 1.6);
    beacons.push({ p: [0, s * 76.5, 0], t: 'strobe', s: 7 });
  }
  const coreKit = k.build();
  addMeshes(citadel, coreKit.near, mats, [1, 1, 0.29, 0.75]);

  // ---- rotating rings
  const rings = new THREE.Group();
  rings.name = 'citadel-rings';
  const rk = new KitBuilder();
  for (const [rad, y, thick, spokes] of [[42, 6, 2.1, 6], [54, -8, 2.4, 6]]) {
    rk.clad(new THREE.TorusGeometry(rad, thick, 12, 120), [0, y, 0, Math.PI / 2, 0, 0], CLAD.TITANIUM);
    rk.glow(new THREE.TorusGeometry(rad + thick * 0.86, 0.34, 6, 120), [0, y, 0, Math.PI / 2, 0, 0], GLOW.CYAN);
    for (let i = 0; i < spokes; i++) {
      const a = (i / spokes) * TAU + y * 0.04;
      const len = rad - 20;
      rk.clad(new THREE.BoxGeometry(len, 1.6, 2.6), [Math.cos(a) * (20 + len / 2), y, Math.sin(a) * (20 + len / 2), 0, -a, 0], CLAD.PEARL);
      rk.glow(new THREE.BoxGeometry(len, 0.12, 0.12), [Math.cos(a) * (20 + len / 2), y + 0.86, Math.sin(a) * (20 + len / 2), 0, -a, 0], GLOW.ICE, 1, 'near');
      rk.clad(new THREE.BoxGeometry(6.8, 3.4, 5.8), [Math.cos(a) * rad, y - 1.6, Math.sin(a) * rad, 0, -a, 0], CLAD.SNOW);
      rk.glow(new THREE.BoxGeometry(5.0, 0.9, 0.3), [Math.cos(a) * (rad + 3.1), y - 1.6, Math.sin(a) * (rad + 3.1), 0, -a + Math.PI / 2, 0], GLOW.WARM);
    }
  }
  // habitable outer ring
  const RC = 76, yC = -12;
  rk.clad(ringSweep(RC, rectProfile(-4, 4, 7), 240), [0, yC, 0], CLAD.HULL);
  rk.facade(ringBand(RC + 4.03, -2.6, 2.6, 240), [0, yC, 0], { tint: GLASS_TINT.GOLD, floorH: 1.75, bayW: 1.3, yOff: 0, mode: 2, style: 1 });
  rk.facade(ringBand(RC - 4.03, -2.6, 2.6, 240, false), [0, yC, 0], { tint: GLASS_TINT.ICE, floorH: 1.75, bayW: 1.3, yOff: 0, mode: 2, style: 4 });
  for (const s of [-1, 1]) rk.glow(new THREE.TorusGeometry(RC + 4.1, 0.14, 4, 240), [0, yC + s * 3.3, 0, Math.PI / 2, 0, 0], GLOW.ICE);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    rk.clad(new THREE.BoxGeometry(4, 2.2, 12), [Math.cos(a) * (RC - 18), yC, Math.sin(a) * (RC - 18), 0, -a + Math.PI / 2, 0], CLAD.PEARL);
    const len = RC - 4 - 18;
    rk.clad(new THREE.BoxGeometry(len, 1.4, 2), [Math.cos(a) * (18 + len / 2), yC, Math.sin(a) * (18 + len / 2), 0, -a, 0], CLAD.TITANIUM);
    rk.glass(new THREE.SphereGeometry(3.2, 20, 10, 0, TAU, 0, Math.PI / 2), [Math.cos(a) * RC, yC + 3.5, Math.sin(a) * RC], GLASS_TINT.ICE);
    rk.glow(new THREE.TorusGeometry(3.3, 0.12, 4, 24), [Math.cos(a) * RC, yC + 3.55, Math.sin(a) * RC, Math.PI / 2, 0, 0], GLOW.WARM);
    buildCrystalLinerKit(rk, Math.cos(a + 0.2) * RC, yC + 6.2, Math.sin(a + 0.2) * RC, 0.7, 'near');
    beacons.push({ p: [Math.cos(a) * (RC + 4.5), yC, Math.sin(a) * (RC + 4.5)], t: i % 2 ? 'green' : 'red', s: 2.2 });
  }
  const ringKit = rk.build();
  // fix the up vector of uv-mode facades (flat rings → +Y is already correct)
  addMeshes(rings, ringKit.near, mats, [1, 1, 1.43, 0.7]);
  citadel.add(rings);

  const navHalo = new THREE.Mesh(new THREE.TorusGeometry(92, 0.5, 8, 160), mats.glow);
  navHalo.geometry = prepGeometry('glow', navHalo.geometry, null, { color: GLOW.WARM, k: 0.9 });
  navHalo.rotation.x = Math.PI / 2 + 0.1;
  citadel.add(navHalo);

  // ---- transit shafts to every crossing plaza and station terminal
  const sk = { glass: [], clad: [], glow: [] };
  const capsules = [];
  const Y = new THREE.Vector3(0, 1, 0);
  for (const d of SHAFT_DIRS) {
    const vertical = Math.abs(d.y) > 0.99;
    const r0 = vertical ? 64 : 27;
    const r1 = ARM_R - 14.6;
    const len = r1 - r0;
    const q = new THREE.Quaternion().setFromUnitVectors(Y, d);
    const M = new THREE.Matrix4().compose(d.clone().multiplyScalar(r0), q, new THREE.Vector3(1, 1, 1));
    sk.glass.push(prepGeometry('glass', new THREE.CylinderGeometry(3.0, 3.0, len, 24, 1, true).translate(0, len / 2, 0), M, { tint: GLASS_TINT.ICE }));
    sk.glow.push(prepGeometry('glow', new THREE.CylinderGeometry(0.4, 0.4, len, 6).translate(0, len / 2, 0), M, { color: GLOW.CYAN, k: 0.8 }));
    for (const x of [-2.1, 2.1]) sk.clad.push(prepGeometry('clad', new THREE.BoxGeometry(0.3, len, 0.3).translate(x, len / 2, 2.1), M, { preset: CLAD.TITANIUM }));
    for (let t = 6; t < len; t += 26) {
      sk.clad.push(prepGeometry('clad', new THREE.TorusGeometry(3.6, 0.5, 6, 24).rotateX(Math.PI / 2).translate(0, t, 0), M, { preset: CLAD.PEARL }));
      sk.glow.push(prepGeometry('glow', new THREE.TorusGeometry(3.15, 0.1, 4, 24).rotateX(Math.PI / 2).translate(0, t + 0.6, 0), M, { color: GLOW.ICE }));
    }
    for (let c = 0; c < 3; c++) capsules.push({ d: d.clone(), q: q.clone(), r0: r0 + 2, len: len - 4, phase: c / 3 + Math.random() * 0.1, speed: 0.022 + Math.random() * 0.01 });
  }
  const shaftGroup = new THREE.Group();
  shaftGroup.add(new THREE.Mesh(mergeIndexed(sk.glass), mats.glass), new THREE.Mesh(mergeIndexed(sk.clad), mats.clad), new THREE.Mesh(mergeIndexed(sk.glow), mats.glow));
  // capsules (CPU animated, few)
  const capGeo = mergeIndexed([
    prepGeometry('clad', new THREE.CapsuleGeometry(1.6, 3.4, 4, 12), null, { preset: CLAD.SNOW }),
  ]);
  const capGlowGeo = prepGeometry('glow', new THREE.CylinderGeometry(1.66, 1.66, 0.5, 12, 1, true), null, { color: GLOW.WARM, k: 1.3 });
  const capMesh = new THREE.InstancedMesh(capGeo, mats.clad, capsules.length);
  const capGlow = new THREE.InstancedMesh(capGlowGeo, mats.glow, capsules.length);
  capMesh.frustumCulled = false; capGlow.frustumCulled = false;
  shaftGroup.add(capMesh, capGlow);
  citadel.add(shaftGroup);

  // core halos
  halos.push({ p: [0, 0, 0], s: 96, c: 0xb8f0ff, o: 0.5 }, { p: [0, 60, 0], s: 30, c: 0xe8f9ff, o: 0.45 }, { p: [0, -60, 0], s: 30, c: 0xe8f9ff, o: 0.45 });

  scene.add(citadel);
  const m4 = new THREE.Matrix4(), pos = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  return {
    citadel, rings, navHalo,
    update(t) {
      rings.rotation.y = t * 0.018;
      navHalo.rotation.z = t * 0.05;
      for (let i = 0; i < capsules.length; i++) {
        const c = capsules[i];
        const f = (c.phase + t * c.speed) % 1;
        const tri = f < 0.5 ? f * 2 : 2 - f * 2;
        const e = tri * tri * (3 - 2 * tri);
        pos.copy(c.d).multiplyScalar(c.r0 + e * c.len);
        m4.compose(pos, c.q, one);
        capMesh.setMatrixAt(i, m4);
        capGlow.setMatrixAt(i, m4);
      }
      capMesh.instanceMatrix.needsUpdate = true;
      capGlow.instanceMatrix.needsUpdate = true;
    },
  };
}
