// Exterior "snowflake" superstructure: six fern-like stellar dendrites in the equatorial plane (habitable crystal
// spars with 60° side branches, sub-branches, sectored hexagonal plates, habitat pods, radiators, docking rings),
// twelve secondary dendrites at ±40° latitude and two polar axis stems. Each family is one instanced kit.
import * as THREE from '../../vendor/three.module.js';
import { SPHERE_R } from './layout.mjs';
import { KitBuilder, CLAD, GLOW, GLASS_TINT } from '../core/kit-builder.mjs';
import { flat } from '../core/geo-utils.mjs';
import { buildCrystalLinerKit } from '../arch/hero-buildings.mjs';
import { DENDRITE_AZ } from './shell.mjs';

const Yax = new THREE.Vector3(0, 1, 0);
const _q = new THREE.Quaternion();

function orient(p0, dir) {
  _q.setFromUnitVectors(Yax, dir.clone().normalize());
  return new THREE.Matrix4().compose(p0, _q, new THREE.Vector3(1, 1, 1));
}
// hexagonal crystal frustum from p0 along dir
function spar(k, bucket, p0, dir, len, r0, r1, opt = {}, lod = 'both') {
  let g = new THREE.CylinderGeometry(r1, r0, len, 6, 1, false);
  g.translate(0, len / 2, 0);
  g = flat(g);
  const M = orient(p0, dir);
  if (bucket === 'facade') k.facade(g, M, { tint: opt.tint || GLASS_TINT.ICE, floorH: opt.floorH || 2.2, bayW: opt.bayW || 1.6, yOff: 0, mode: 0, style: opt.style ?? 0, up: dir.toArray() }, lod);
  else if (bucket === 'clad') k.clad(g, M, opt.preset || CLAD.SNOW, lod);
  else if (bucket === 'glass') k.glass(g, M, opt.tint || GLASS_TINT.ICE, lod);
  else if (bucket === 'glow') k.glow(g, M, opt.color || GLOW.ICE, opt.k ?? 1, lod);
  // crystal tip cone
  if (opt.tip) {
    const c = new THREE.ConeGeometry(r1, r1 * 3.5, 6);
    c.translate(0, len + r1 * 1.75, 0);
    k.glass(c, M, GLASS_TINT.ICE, lod);
  }
}
// glowing ridge lines along the six arrises of a spar
function ridges(k, p0, dir, len, r0, r1, color = GLOW.ICE, kk = 1, lod = 'both') {
  const M = orient(p0, dir);
  for (let e = 0; e < 6; e++) {
    const a = (e / 6) * Math.PI * 2 + Math.PI / 6;
    const a0 = new THREE.Vector3(Math.cos(a) * (r0 + 0.08), 0, Math.sin(a) * (r0 + 0.08));
    const a1 = new THREE.Vector3(Math.cos(a) * (r1 + 0.08), len, Math.sin(a) * (r1 + 0.08));
    const d = a1.clone().sub(a0);
    const L = d.length();
    const g = new THREE.BoxGeometry(0.22, L, 0.22);
    g.translate(0, L / 2, 0);
    const m = new THREE.Matrix4().compose(a0, new THREE.Quaternion().setFromUnitVectors(Yax, d.normalize()), new THREE.Vector3(1, 1, 1));
    k.glow(g, M.clone().multiply(m), color, kk, lod);
  }
}
function hexPlate(k, center, normal, radius, thick, glass = true, lod = 'both') {
  const M = orient(center, normal);
  if (glass) k.glass(new THREE.CylinderGeometry(radius, radius, thick, 6), M, GLASS_TINT.ICE, lod);
  else k.clad(new THREE.CylinderGeometry(radius, radius, thick, 6), M, CLAD.LUMINA, lod);
  k.glow(new THREE.TorusGeometry(radius, Math.max(0.18, radius * 0.012), 4, 6).rotateX(Math.PI / 2).rotateY(Math.PI / 6), M, GLOW.ICE, 1, lod);
}

function buildMainDendrite(beaconsLocal, docks) {
  const k = new KitBuilder();
  const X = new THREE.Vector3(1, 0, 0);
  const x0 = SPHERE_R + 6, x1 = 640, L = x1 - x0;
  const rAt = (x) => THREE.MathUtils.lerp(9.5, 2.2, (x - x0) / L);
  // base collar on the crown ring
  k.clad(new THREE.CylinderGeometry(15, 17, 16, 6), orient(new THREE.Vector3(x0 + 2, 0, 0), X), CLAD.HULL);
  k.facade(new THREE.CylinderGeometry(15.4, 15.4, 6, 6), orient(new THREE.Vector3(x0 + 7, 0, 0), X), { tint: GLASS_TINT.GOLD, floorH: 2, bayW: 1.4, mode: 0, style: 0, up: [1, 0, 0] });
  k.glow(new THREE.TorusGeometry(16.2, 0.4, 4, 6).rotateX(Math.PI / 2), orient(new THREE.Vector3(x0 + 13, 0, 0), X), GLOW.CYAN);
  // main habitable spar
  spar(k, 'facade', new THREE.Vector3(x0, 0, 0), X, L, 9.5, 2.2, { floorH: 2.4, bayW: 1.7, style: 6, tint: GLASS_TINT.ICE });
  ridges(k, new THREE.Vector3(x0, 0, 0), X, L, 9.5, 2.2, GLOW.ICE, 1.1);
  // needle tip
  spar(k, 'clad', new THREE.Vector3(x1, 0, 0), X, 52, 2.2, 0.35, { preset: CLAD.SNOW, tip: true });
  k.glow(new THREE.OctahedronGeometry(1.6, 0), [x1 + 58, 0, 0], GLOW.PEARL, 1.6);
  beaconsLocal.push({ p: [x1 + 60, 0, 0], t: 'strobe', s: 9 });
  // collars
  for (let x = x0 + 30; x < x1 - 10; x += 42) {
    const r = rAt(x) + 0.9;
    k.clad(new THREE.TorusGeometry(r, 0.8, 6, 6).rotateX(Math.PI / 2).rotateY(Math.PI / 6), orient(new THREE.Vector3(x, 0, 0), X), CLAD.TITANIUM);
    k.glow(new THREE.TorusGeometry(r + 0.6, 0.22, 4, 6).rotateX(Math.PI / 2).rotateY(Math.PI / 6), orient(new THREE.Vector3(x + 1.2, 0, 0), X), GLOW.CYAN, 1, 'near');
  }
  // running lights along the spar (chaser)
  for (let x = x0 + 8; x < x1; x += 7) for (const s of [-1, 1]) beaconsLocal.push({ p: [x, s * (rAt(x) + 0.6), 0], t: 'chase', s: 1.6, ph: (x - x0) / L });
  // sectored hexagonal plates (in-plane, normal = +Y)
  hexPlate(k, new THREE.Vector3(x0 + 46, 0, 0), Yax, 34, 0.8, true);
  hexPlate(k, new THREE.Vector3(x0 + 190, 0, 0), Yax, 20, 0.6, true);
  // side branches at ±60°
  const BR = [[300, 120], [346, 106], [393, 92], [440, 76], [488, 60], [536, 44], [584, 28]];
  for (const [bx, bl] of BR) {
    for (const sd of [-1, 1]) {
      const dir = new THREE.Vector3(0.5, 0, sd * 0.8660254);
      const p0 = new THREE.Vector3(bx, 0, sd * rAt(bx) * 0.6);
      const r0 = 1.2 + bl * 0.03, r1 = 0.5 + bl * 0.006;
      if (bl > 80) {
        spar(k, 'facade', p0, dir, bl, r0, r1, { floorH: 2.2, bayW: 1.5, style: 0, tint: GLASS_TINT.SKY });
      } else {
        spar(k, 'clad', p0, dir, bl, r0, r1, { preset: CLAD.SNOW });
      }
      ridges(k, p0, dir, bl, r0, r1, GLOW.ICE, 0.9, bl > 50 ? 'both' : 'near');
      const tip = p0.clone().addScaledVector(dir, bl);
      // sub-branches (parallel to the main spar and backward-out), both lods
      if (bl > 45) {
        for (const f of [0.34, 0.62]) {
          const sp = p0.clone().addScaledVector(dir, bl * f);
          const sl = bl * (0.34 - f * 0.2);
          for (const ang of [-Math.PI / 3, Math.PI / 3]) {
            const sdv = dir.clone().applyAxisAngle(Yax, ang * sd);
            spar(k, 'clad', sp, sdv, sl, 0.9 + sl * 0.02, 0.25, { preset: CLAD.SNOW }, sl > 18 ? 'both' : 'near');
            hexPlate(k, sp.clone().addScaledVector(sdv, sl), Yax, 1.2 + sl * 0.08, 0.3, true, 'near');
          }
        }
      }
      // tip plate + docking ring
      const pr = 2.5 + bl * 0.1;
      hexPlate(k, tip, Yax, pr, 0.5, true);
      if (bl > 70) {
        k.clad(new THREE.TorusGeometry(pr * 0.55, 0.5, 6, 24), orient(tip.clone().addScaledVector(Yax, 1.2), Yax), CLAD.TITANIUM);
        k.glow(new THREE.TorusGeometry(pr * 0.55, 0.18, 4, 24), orient(tip.clone().addScaledVector(Yax, 1.8), Yax), GLOW.GREEN, 0.9);
        docks.push({ p: tip.clone().addScaledVector(Yax, 6 + pr * 0.1), dir: dir.clone(), s: 2.4 + bl * 0.01 });
        beaconsLocal.push({ p: tip.clone().addScaledVector(Yax, 2.5).toArray(), t: sd > 0 ? 'green' : 'red', s: 3 });
      } else {
        beaconsLocal.push({ p: tip.clone().addScaledVector(Yax, 0.8).toArray(), t: 'pulse', s: 2 });
      }
    }
  }
  // habitat pods above / below the spar (vertical cylinders with windows)
  for (const [px, pr, ph] of [[318, 7.5, 12], [412, 6.0, 10], [506, 4.6, 8]]) {
    for (const sy of [-1, 1]) {
      const y0 = sy > 0 ? rAt(px) * 0.7 : -rAt(px) * 0.7 - ph;
      const g = new THREE.CylinderGeometry(pr, pr * 1.08, ph, 24, 1, false);
      g.translate(0, ph / 2, 0);
      k.facade(g, [px, y0, 0], { tint: GLASS_TINT.GOLD, floorH: 2.0, bayW: 1.3, yOff: y0, mode: 1, style: sy > 0 ? 4 : 0 });
      const capY = sy > 0 ? y0 + ph : y0;
      k.clad(new THREE.CylinderGeometry(pr * 0.7, pr * 1.06, 1.6, 24), [px, capY + sy * 0.8, 0], CLAD.SNOW);
      k.glow(new THREE.TorusGeometry(pr * 1.09, 0.16, 4, 32).rotateX(Math.PI / 2), [px, sy > 0 ? y0 + 0.2 : y0 + ph - 0.2, 0], GLOW.WARM);
      k.clad(new THREE.CylinderGeometry(0.15, 0.3, 6, 6), [px, capY + sy * 4.5, 0], CLAD.TITANIUM, 'near');
      beaconsLocal.push({ p: [px, capY + sy * 7.6, 0], t: 'red', s: 2.2 });
    }
  }
  // radiator wings (above/below, between pods)
  for (const [rx, rl] of [[360, 34], [455, 28], [548, 20]]) {
    for (const sy of [-1, 1]) {
      const g = new THREE.BoxGeometry(rl, 0.25, 9);
      k.clad(g, [rx, sy * (rAt(rx) + 6), 0], CLAD.TITANIUM);
      k.clad(new THREE.BoxGeometry(0.8, rAt(rx) * 0.8 + 6, 0.8), [rx, sy * (rAt(rx) * 0.4 + 3), 0], CLAD.GRAPHITE, 'near');
      k.glow(new THREE.BoxGeometry(rl, 0.12, 0.12), [rx, sy * (rAt(rx) + 6), 4.55], GLOW.CYAN, 0.9);
      k.glow(new THREE.BoxGeometry(rl, 0.12, 0.12), [rx, sy * (rAt(rx) + 6), -4.55], GLOW.CYAN, 0.9);
    }
  }
  return k.build();
}

function buildSecondaryDendrite(beaconsLocal) {
  const k = new KitBuilder();
  const X = new THREE.Vector3(1, 0, 0);
  const x0 = SPHERE_R + 2, x1 = 470, L = x1 - x0;
  const rAt = (x) => THREE.MathUtils.lerp(5.5, 1.4, (x - x0) / L);
  k.clad(new THREE.CylinderGeometry(8, 9.5, 8, 6), orient(new THREE.Vector3(x0, 0, 0), X), CLAD.HULL);
  k.glow(new THREE.TorusGeometry(8.6, 0.3, 4, 6).rotateX(Math.PI / 2), orient(new THREE.Vector3(x0 + 7.6, 0, 0), X), GLOW.CYAN);
  spar(k, 'facade', new THREE.Vector3(x0, 0, 0), X, L, 5.5, 1.4, { floorH: 2.2, bayW: 1.5, style: 1, tint: GLASS_TINT.SKY });
  ridges(k, new THREE.Vector3(x0, 0, 0), X, L, 5.5, 1.4, GLOW.ICE, 0.9);
  spar(k, 'clad', new THREE.Vector3(x1, 0, 0), X, 30, 1.4, 0.25, { preset: CLAD.SNOW, tip: true });
  k.glow(new THREE.OctahedronGeometry(1.0, 0), [x1 + 34, 0, 0], GLOW.PEARL, 1.4);
  beaconsLocal.push({ p: [x1 + 36, 0, 0], t: 'strobe', s: 6 });
  for (const [bx, bl] of [[300, 58], [340, 48], [380, 36], [420, 24]]) {
    for (const sd of [-1, 1]) {
      const dir = new THREE.Vector3(0.5, 0, sd * 0.8660254);
      const p0 = new THREE.Vector3(bx, 0, sd * rAt(bx) * 0.5);
      spar(k, 'clad', p0, dir, bl, 0.9 + bl * 0.02, 0.3, { preset: CLAD.SNOW });
      ridges(k, p0, dir, bl, 0.9 + bl * 0.02, 0.3, GLOW.ICE, 0.8, 'near');
      hexPlate(k, p0.clone().addScaledVector(dir, bl), Yax, 1.8 + bl * 0.08, 0.4, true);
      beaconsLocal.push({ p: p0.clone().addScaledVector(dir, bl + 0.5).toArray(), t: 'pulse', s: 1.6 });
    }
  }
  hexPlate(k, new THREE.Vector3(x0 + 30, 0, 0), Yax, 16, 0.5, true);
  for (let x = x0 + 6; x < x1; x += 8) beaconsLocal.push({ p: [x, rAt(x) + 0.4, 0], t: 'chase', s: 1.2, ph: (x - x0) / L });
  const g = new THREE.CylinderGeometry(4.2, 4.4, 8, 20, 1, false); g.translate(0, 4, 0);
  k.facade(g, [330, rAt(330) * 0.6, 0], { tint: GLASS_TINT.GOLD, floorH: 2, bayW: 1.2, yOff: rAt(330) * 0.6, mode: 1, style: 0 });
  k.clad(new THREE.CylinderGeometry(3.0, 4.3, 1.2, 20), [330, rAt(330) * 0.6 + 8.6, 0], CLAD.SNOW);
  return k.build();
}

function buildPolarStem(beaconsLocal) {
  const k = new KitBuilder();
  const X = new THREE.Vector3(1, 0, 0);
  const x0 = SPHERE_R + 10, x1 = 430, L = x1 - x0;
  k.clad(new THREE.CylinderGeometry(20, 24, 14, 6), orient(new THREE.Vector3(x0 - 6, 0, 0), X), CLAD.HULL);
  spar(k, 'facade', new THREE.Vector3(x0, 0, 0), X, L, 7, 2.0, { floorH: 2.4, bayW: 1.6, style: 5, tint: GLASS_TINT.ICE });
  ridges(k, new THREE.Vector3(x0, 0, 0), X, L, 7, 2.0, GLOW.ICE, 1.1);
  spar(k, 'clad', new THREE.Vector3(x1, 0, 0), X, 40, 2.0, 0.3, { preset: CLAD.SNOW, tip: true });
  beaconsLocal.push({ p: [x1 + 46, 0, 0], t: 'strobe', s: 8 });
  // stacked hexagonal rings (crystal column)
  for (let i = 0; i < 6; i++) {
    const x = x0 + 22 + i * 26;
    const r = 30 - i * 4;
    const M = orient(new THREE.Vector3(x, 0, 0), X);
    k.clad(new THREE.TorusGeometry(r, 0.9, 4, 6).rotateX(Math.PI / 2), M, CLAD.SNOW);
    k.glow(new THREE.TorusGeometry(r, 0.3, 4, 6).rotateX(Math.PI / 2).translate(0, 1.0, 0), M, GLOW.ICE, 1.1);
    for (let s = 0; s < 6; s++) {
      const a = (s / 6) * Math.PI * 2;
      const dir = new THREE.Vector3(0, Math.cos(a), Math.sin(a));
      spar(k, 'clad', new THREE.Vector3(x, 0, 0).addScaledVector(dir, 6), dir, r - 6, 0.6, 0.4, { preset: CLAD.TITANIUM }, 'near');
    }
  }
  hexPlate(k, new THREE.Vector3(x0 + 4, 0, 0), X, 42, 0.8, true);
  return k.build();
}

export function buildSnowflakeSuperstructure(scene, mats, beacons) {
  const group = new THREE.Group();
  group.name = 'snowflake';
  const families = [];
  const add = (kit, rotations, localBeacons, name) => {
    const N = rotations.length;
    for (const [bucket, geo] of Object.entries(kit.near)) {
      const mat = mats[bucket];
      const im = new THREE.InstancedMesh(geo, mat, N);
      rotations.forEach((q, i) => im.setMatrixAt(i, new THREE.Matrix4().makeRotationFromQuaternion(q)));
      if (bucket === 'facade') {
        const a = new Float32Array(N * 4);
        for (let i = 0; i < N; i++) a.set([1, 1, 0.37 + i * 0.11, 0.55], i * 4);
        geo.setAttribute('aIStyle', new THREE.InstancedBufferAttribute(a, 4));
      }
      im.computeBoundingSphere();
      im.receiveShadow = bucket !== 'glow';
      im.name = `${name}-${bucket}`;
      group.add(im);
    }
    for (const q of rotations) {
      for (const b of localBeacons) {
        const p = new THREE.Vector3().fromArray(Array.isArray(b.p) ? b.p : b.p.toArray()).applyQuaternion(q);
        beacons.push({ ...b, p: p.toArray() });
      }
    }
    families.push({ name, rotations });
  };

  const bMain = [], docksLocal = [];
  const mainKit = buildMainDendrite(bMain, docksLocal);
  const mainRot = DENDRITE_AZ.map((az) => new THREE.Quaternion().setFromAxisAngle(Yax, -az));
  add(mainKit, mainRot, bMain, 'dendrite');

  const bSec = [];
  const secKit = buildSecondaryDendrite(bSec);
  const secRot = [];
  for (const lat of [0.7, -0.7]) {
    for (let i = 0; i < 6; i++) {
      const az = i * Math.PI / 3;
      secRot.push(new THREE.Quaternion().setFromAxisAngle(Yax, -az).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), lat)));
    }
  }
  add(secKit, secRot, bSec, 'dendrite2');

  const bPol = [];
  const polKit = buildPolarStem(bPol);
  add(polKit, [new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI / 2), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -Math.PI / 2)], bPol, 'polar');

  // docked crystal-sail liners at the big branch tips
  const lk = new KitBuilder();
  buildCrystalLinerKit(lk, 0, 0, 0, 1, 'both');
  const liner = lk.build().near;
  const docks = [];
  for (const q of mainRot) for (const d of docksLocal) docks.push({ p: d.p.clone().applyQuaternion(q), dir: d.dir.clone().applyQuaternion(q), s: d.s });
  for (const [bucket, geo] of Object.entries(liner)) {
    const im = new THREE.InstancedMesh(geo, mats[bucket], docks.length);
    docks.forEach((d, i) => {
      const m = new THREE.Matrix4().lookAt(new THREE.Vector3(), d.dir, Yax);
      const qq = new THREE.Quaternion().setFromRotationMatrix(m);
      im.setMatrixAt(i, new THREE.Matrix4().compose(d.p, qq, new THREE.Vector3(d.s, d.s, d.s)));
    });
    im.computeBoundingSphere();
    group.add(im);
  }

  scene.add(group);
  return { group, docks };
}
