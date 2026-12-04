// Starbase Yorktown — world assembly: space, crystalline shell, exterior snowflake, citadel, arms, dense districts,
// landmark LODs, trees, skybridges, GPU traffic, beacons. Re-exports the layout API used by the camera rig.
import * as THREE from '../../vendor/three.module.js';
import {
  ARM_CONFIGS, ZONES, ARM_N, ARM_ROT_M3, STATIONS, BLOCK_P, ARM_R,
  armSurfaceFrame, findNearestArmFrame, mulberry32,
} from '../world/layout.mjs';
import { GU } from '../core/shader-lib.mjs';
import { prepGeometry, mergeIndexed, CLAD, GLOW, GLASS_TINT, LEAF } from '../core/kit-builder.mjs';
import { treeGeometries, boxBase, cylBase } from '../core/geo-utils.mjs';
import { buildOuterSpace } from '../world/space.mjs';
import { buildShell } from '../world/shell.mjs';
import { buildSnowflakeSuperstructure } from '../world/snowflake.mjs';
import { buildCitadel } from '../world/citadel.mjs';
import { buildArms, buildSkybridges } from '../world/arms.mjs';
import { buildTraffic, buildCruiser } from '../world/traffic.mjs';
import { buildBeacons, buildHalos } from '../world/lights.mjs';
import { LODManager } from '../world/lod.mjs';
import { buildAllHeroArchetypes } from '../arch/hero-buildings.mjs';
import { generateDistricts, buildProceduralCity, buildRoofKits } from '../arch/district.mjs';

export { ARM_CONFIGS, armSurfaceFrame, findNearestArmFrame };
export const SPHERE_R = 258;

function initUniforms() {
  for (let i = 0; i < 3; i++) {
    GU.uArmQ.value[i].copy(ARM_ROT_M3[i]);
    GU.uArmN.value[i].copy(ARM_N[i]);
    GU.uArmHW.value[i] = ZONES[i].halfW;
    const Z = ZONES[i];
    GU.uZoneA.value[i].set(Z.canal, Z.park, Z.roadIn, Z.roadOut);
    GU.uZoneB.value[i].set(Z.walk, Z.bldOut, Z.halfW, BLOCK_P);
  }
  GU.uArmR.value = ARM_R;
  STATIONS.forEach((s, i) => GU.uStations.value[i].set(s.pos.x, s.pos.y, s.pos.z, s.radius));
}

// roof-kit footprint per typology: [scaleX, scaleZ, offsetZ, extraYaw]
const ROOF_FIT = {
  slab: [0.84, 0.84, 0, 0], cyl: [0.6, 0.6, 0, 0], taper: [0.46, 0.46, 0, 0], stepped: [0.55, 0.55, 0, 0],
  twist: [0.8, 0.8, 0, 0.9], court: [0.9, 0.22, 0.37, 0], terrace: [1.0, 0.5, -0.22, 0],
};

export function buildYorktownSnowflakeWorld(scene, mats, initialSunDir, camera, quality = {}) {
  initUniforms();
  const t0 = performance.now();
  const beacons = [];
  const halos = [];
  const timings = {};
  const mark = (k) => { timings[k] = Math.round(performance.now() - t0); };

  const space = buildOuterSpace(scene, mats); mark('space');
  const shell = buildShell(scene, mats, initialSunDir, beacons); mark('shell');
  const flake = buildSnowflakeSuperstructure(scene, mats, beacons); mark('snowflake');
  const citadel = buildCitadel(scene, mats, beacons, halos); mark('citadel');
  const arms = buildArms(scene, mats, { segments: quality.segments || 720 }); mark('arms');

  // ---------------- districts
  const dist = generateDistricts();
  const city = buildProceduralCity(mats, dist.proc);
  scene.add(city.group); mark('districts');

  const lod = new LODManager(camera);
  scene.add(lod.group);
  const up = new THREE.Vector3(), m4 = new THREE.Matrix4(), v3 = new THREE.Vector3(), q = new THREE.Quaternion();

  // landmark heroes (near/far LOD)
  const kits = buildAllHeroArchetypes(); mark('heroKits');
  const rng = mulberry32(99);
  const heroByType = {};
  for (const h of dist.heroes) (heroByType[h.type] ||= []).push(h);
  let heroCount = 0;
  for (const [type, list] of Object.entries(heroByType)) {
    const kit = kits[type];
    const instances = list.map((h) => {
      const s = h.scale;
      up.set(0, 1, 0).applyQuaternion(h.quat);
      const matrix = new THREE.Matrix4().compose(h.pos, h.quat, new THREE.Vector3(s, s, s));
      for (const b of kit.beacons) {
        v3.fromArray(b.p).multiplyScalar(s).applyQuaternion(h.quat).add(h.pos);
        beacons.push({ p: v3.toArray(), t: b.t, s: b.t === 'red' ? 1.8 : 2.4 });
      }
      const tint = new THREE.Color().setHSL(0.55 + (rng() - 0.5) * 0.1, 0.15, 0.9 + rng() * 0.1);
      return { matrix, center: h.pos.clone().addScaledVector(up, kit.top * 0.4 * s), istyle: [s, s, rng(), 0.5 + rng() * 0.25], color: tint };
    });
    heroCount += list.length;
    lod.addSwitchSet({ name: 'hero-' + type, near: kit.near, far: kit.far, instances, mats, nearR: quality.heroNear || 150 });
  }
  mark('heroes');

  // trees (park rows, gardens, promenades, plazas)
  const TREE = treeGeometries(1);
  const treeNear = { clad: prepGeometry('clad', TREE.trunk, null, { preset: CLAD.TIMBER }), foliage: prepGeometry('foliage', TREE.canopy, null, { color: 0xffffff }) };
  const treeFar = { foliage: prepGeometry('foliage', TREE.farCanopy, null, { color: 0xffffff }) };
  const allTrees = [...arms.trees, ...dist.trees];
  const treeInst = allTrees.map((t) => {
    const s = t.scale * 1.6;
    up.set(0, 1, 0).applyQuaternion(t.quat);
    return {
      matrix: new THREE.Matrix4().compose(t.pos, t.quat, new THREE.Vector3(s, s, s)),
      center: t.pos.clone().addScaledVector(up, 1.2 * s),
      color: new THREE.Color(LEAF[t.tone % LEAF.length]),
    };
  });
  lod.addSwitchSet({ name: 'trees', near: treeNear, far: treeFar, instances: treeInst, mats, nearR: quality.treeNear || 95, colorBuckets: ['foliage'] });
  mark('trees');

  // procedural near-detail: rooftop kits + balcony slabs
  const roofKits = buildRoofKits();
  const procA = [], procB = [];
  dist.proc.forEach((b, i) => { ((i * 7) % 3 === 0 ? procB : procA).push(b); });
  const roofEmit = (list) => (i, write) => {
    const b = list[i];
    const f = ROOF_FIT[b.typ] || ROOF_FIT.slab;
    up.set(0, 1, 0).applyQuaternion(b.quat);
    v3.set(0, 0, f[2] * b.d).applyQuaternion(b.quat);
    const pos = b.pos.clone().addScaledVector(up, b.h).add(v3);
    q.copy(b.quat);
    if (f[3]) q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), f[3]));
    m4.compose(pos, q, new THREE.Vector3(b.w * f[0], 1, b.d * f[1]));
    write(m4);
  };
  const srcOf = (list) => list.map((b) => { up.set(0, 1, 0).applyQuaternion(b.quat); return { center: b.pos.clone().addScaledVector(up, b.h) }; });
  lod.addDetail({ name: 'roofA', sources: srcOf(procA), geos: roofKits[0], mats, radius: quality.roofNear || 150, maxInstances: 1500, emit: roofEmit(procA) });
  lod.addDetail({ name: 'roofB', sources: srcOf(procB), geos: roofKits[1], mats, radius: quality.roofNear || 150, maxInstances: 1000, emit: roofEmit(procB) });

  const slabBox = {
    clad: prepGeometry('clad', boxBase(1, 1, 1), null, { preset: CLAD.SNOW }),
    glass: (() => {
      const parts = [[0, 0.5, 1, 0.004], [0, -0.5, 1, 0.004], [0.5, 0, 0.004, 1], [-0.5, 0, 0.004, 1]].map(([x, z, w, d]) => (
        prepGeometry('glass', boxBase(w, 7.0, d), [x, 1.0, z], { tint: GLASS_TINT.ICE })
      ));
      return mergeIndexed(parts);
    })(),
    glow: prepGeometry('glow', boxBase(1.002, 0.25, 1.002), [0, -0.05, 0], { color: GLOW.WARM, k: 0.55 }),
  };
  const balc = dist.proc.filter((b) => b.style === 4 && b.typ !== 'twist' && b.typ !== 'taper' && b.typ !== 'court' && b.typ !== 'cyl');
  lod.addDetail({
    name: 'balcony', sources: balc.map((b) => { up.set(0, 1, 0).applyQuaternion(b.quat); return { center: b.pos.clone().addScaledVector(up, b.h * 0.5) }; }),
    geos: slabBox, mats, radius: quality.slabNear || 110, maxInstances: 5000,
    emit: (i, write) => {
      const b = balc[i];
      const fh = 1.6 * b.floorMul;
      up.set(0, 1, 0).applyQuaternion(b.quat);
      const n = Math.floor((b.h * 0.94) / fh);
      for (let k = 1; k < n; k++) {
        const y = k * fh;
        const t = y / b.h;
        let fx = 1, fz = 1, oz = 0;
        if (b.typ === 'stepped') { if (t > 0.8) continue; fx = fz = t < 0.5 ? 1 : 0.78; if (Math.abs(t - 0.5) < 0.02) continue; }
        if (b.typ === 'slab' && t > 0.93) continue;
        if (b.typ === 'terrace') { if (t < 0.6) { fx = 1; fz = 1; } else { fz = 0.55; oz = -0.22; } }
        v3.set(0, 0, oz * b.d).applyQuaternion(b.quat);
        const pos = b.pos.clone().addScaledVector(up, y - 0.06).add(v3);
        m4.compose(pos, b.quat, new THREE.Vector3(b.w * fx + 0.6, 0.12, b.d * fz + 0.6));
        write(m4);
      }
    },
  });
  mark('lodDetails');

  // aviation lights on tall procedural towers
  for (const b of dist.proc) {
    if (b.h < 26) continue;
    up.set(0, 1, 0).applyQuaternion(b.quat);
    v3.copy(b.pos).addScaledVector(up, b.h + 0.5);
    beacons.push({ p: v3.toArray(), t: 'red', s: 1.4 + b.h * 0.012 });
  }

  // skybridges between facing frontage towers
  const slots = [];
  const byBlock = new Map();
  for (const b of dist.proc) {
    if (b.row !== 'A' || b.arm === 2 || b.h < 22) continue;
    const key = `${b.arm}:${Math.floor((b.theta * ARM_R) / BLOCK_P)}`;
    (byBlock.get(key) || byBlock.set(key, []).get(key)).push(b);
  }
  let bi = 0;
  for (const list of byBlock.values()) {
    const L = list.filter((b) => b.side < 0), R = list.filter((b) => b.side > 0);
    let best = null;
    for (const a of L) for (const c of R) {
      const d = Math.abs(a.theta - c.theta) * ARM_R;
      if (d < Math.min(a.d, c.d) * 0.35 && (!best || d < best.d)) best = { a, c, d };
    }
    if (best && (bi++ % 2 === 0)) {
      const h = Math.min(16 + (bi % 3) * 3, Math.min(best.a.h, best.c.h) - 5);
      if (h > 10) slots.push({ arm: best.a.arm, theta: (best.a.theta + best.c.theta) / 2, h });
    }
  }
  const bridges = buildSkybridges(scene, mats, slots);
  mark('bridges');

  const traffic = buildTraffic(scene, mats, { density: quality.trafficDensity || 1 });
  const cruiser = buildCruiser(scene, mats);
  mark('traffic');

  const beaconSys = buildBeacons(scene, beacons);
  for (const st of STATIONS) halos.push({ p: st.pos.clone().multiplyScalar(0.93).toArray(), s: 26, c: 0xffe4b3, o: 0.32 });
  const haloGroup = buildHalos(scene, mats.glowTex, halos);
  mark('lights');

  const buildingCount = city.count + heroCount;
  return {
    buildingCount, heroCount, procCount: city.count, treeCount: allTrees.length, bridgeCount: slots.length,
    lod, haloGroup, space, shell, timings,
    setHaloScale(mult) {
      haloGroup.children.forEach((sp) => { sp.material.opacity = Math.min(1, sp.userData.baseOpacity * mult); });
      beaconSys.mat.uniforms.uGlow.value = mult;
    },
    updateSun(newSunDir, mood) {
      shell.updateSun(newSunDir, mood);
      space.setSun(newSunDir, mood);
    },
    envHide() { return [citadel.citadel, haloGroup, beaconSys.points, traffic.group, cruiser.ship]; },
    update(t, cam, pxScale, dpr) {
      GU.uTime.value = t;
      space.update(t, cam, dpr);
      shell.update(t, cam);
      citadel.update(t);
      cruiser.update(t);
      beaconSys.mat.uniforms.uTime.value = t;
      beaconSys.mat.uniforms.uPx.value = pxScale;
      lod.update();
    },
  };
}
