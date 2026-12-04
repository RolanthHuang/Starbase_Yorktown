import assert from 'node:assert/strict';
import * as THREE from '../vendor/three.module.js';
import { buildYorktownSnowflakeWorld } from '../src/atrium/yorktown-snowflake.mjs';
import { PRESETS, SereneCameraRig } from '../src/controls/serene-rig.mjs';

// The scene's layout can be exercised in Node. Browser tests still exercise WebGL and real pixels.
const gradient = { addColorStop() {} };
const ctx = new Proxy({}, {
  get: (_, key) => key === 'createLinearGradient' ? () => gradient : () => {},
});
globalThis.document = {
  baseURI: new URL('../index.html', import.meta.url).href,
  createElement: () => ({ getContext: () => ctx }),
  createElementNS: () => ({ addEventListener() {}, removeEventListener() {} }),
};

const contents = new Map();
const mats = new Proxy({}, {
  get(_, key) {
    if (key === 'glowTex') return null;
    if (!contents.has(key)) contents.set(key, new THREE.MeshStandardMaterial());
    return contents.get(key);
  },
});
const scene = new THREE.Scene();
const world = buildYorktownSnowflakeWorld(scene, mats, new THREE.Vector3(1, 1, 1).normalize());
console.log(world.counts);
assert.ok(world.counts.buildings >= world.counts.landmarks * 3);
assert.equal(world.counts.archetypes, 20);
assert.equal(world.counts.docks, 6);
assert.equal(world.counts.arrays, 8);
assert.equal(world.counts.shellPanels, 180);
assert.equal(world.counts.deckBays, 288);
scene.traverse((object) => {
  const coordinates = object.geometry?.attributes.position?.array;
  if (coordinates) assert.ok(coordinates.every(Number.isFinite), object.name);
});

const camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.35, 3400);
const rig = new SereneCameraRig(camera);
world.update(1);
const frustum = new THREE.Frustum();
const vp = new THREE.Matrix4();
const stats = {};
let nearViews = 0;
for (const key of Object.keys(PRESETS)) {
  rig.applyPreset(key, true);
  rig.update(1 / 60, new Set(), false);
  stats[key] = [];
  for (const tier of [0, 1, 2]) {
    world.updateDetail(camera, tier, 1000, 900, true);
    scene.updateMatrixWorld(true);
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    assert.ok(world.detailStats.visible > 0);
    if (tier === 2 && world.detailStats.detailed > 0) nearViews++;
    let calls = 0, triangles = 0;
    scene.traverseVisible((object) => {
      if (!object.isMesh || object.frustumCulled && !frustum.intersectsObject(object)) return;
      calls++;
      triangles += (object.geometry.index?.count || object.geometry.attributes.position.count) / 3 *
        (object.isInstancedMesh ? object.count : 1);
    });
    assert.ok(Number.isFinite(triangles) && triangles < 950000, `${key} detail ${tier} triangle budget`);
    stats[key].push({ tier, calls, triangles: Math.round(triangles), ...world.detailStats });
  }
}
assert.ok(nearViews >= 2);
console.log(JSON.stringify(stats, null, 2));
