// LOD manager: distance-based near/far switching for instanced kits (landmarks, trees) and on-demand
// near-camera detail (rooftop kits, balcony slabs) for the procedural fabric. One shared instance buffer per
// LOD level keeps draw calls flat; buffers are refreshed only when the camera has moved.
import * as THREE from '../../vendor/three.module.js';

const BUCKET_MAT = { facade: 'facade', clad: 'clad', glow: 'glow', glass: 'glass', foliage: 'foliage', water: 'water' };

function sharedAttr(n, size) {
  const a = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, n) * size), size);
  a.setUsage(THREE.DynamicDrawUsage);
  return a;
}

export class LODManager {
  constructor(camera) {
    this.camera = camera;
    this.sets = [];
    this.details = [];
    this.group = new THREE.Group();
    this.group.name = 'lod';
    this.lastPos = new THREE.Vector3(1e9, 1e9, 1e9);
    this.forceFar = false;
    this.radiusScale = 1;
    this.stats = { near: 0, far: 0, detail: 0 };
  }

  // instances: [{ matrix: Matrix4, center: Vector3, istyle?: [4], color?: Color }]
  addSwitchSet({ name, near, far, instances, mats, nearR = 150, colorBuckets = ['facade'], castShadowFar = true }) {
    const N = instances.length;
    if (!N) return null;
    const src = { m: new Float32Array(N * 16), is: new Float32Array(N * 4), c: new Float32Array(N * 3), p: new Float32Array(N * 3) };
    instances.forEach((it, i) => {
      it.matrix.toArray(src.m, i * 16);
      const is = it.istyle || [1, 1, 0.5, 0.5];
      src.is.set(is, i * 4);
      const c = it.color || { r: 1, g: 1, b: 1 };
      src.c[i * 3] = c.r; src.c[i * 3 + 1] = c.g; src.c[i * 3 + 2] = c.b;
      src.p[i * 3] = it.center.x; src.p[i * 3 + 1] = it.center.y; src.p[i * 3 + 2] = it.center.z;
    });
    const mk = (geos, level) => {
      const attrs = { m: sharedAttr(N, 16), is: sharedAttr(N, 4), c: sharedAttr(N, 3) };
      const meshes = [];
      for (const [bucket, geo] of Object.entries(geos || {})) {
        if (!geo) continue;
        const mesh = new THREE.InstancedMesh(geo, mats[BUCKET_MAT[bucket]], N);
        mesh.instanceMatrix = attrs.m;
        if (colorBuckets.includes(bucket)) mesh.instanceColor = attrs.c;
        if (bucket === 'facade') geo.setAttribute('aIStyle', attrs.is);
        mesh.frustumCulled = false;
        mesh.castShadow = level === 'far' && castShadowFar && bucket !== 'glow' && bucket !== 'glass' && bucket !== 'water';
        mesh.receiveShadow = bucket !== 'glow';
        mesh.count = 0;
        mesh.visible = false;
        mesh.name = `${name}-${level}-${bucket}`;
        this.group.add(mesh);
        meshes.push(mesh);
      }
      return { attrs, meshes, count: 0 };
    };
    const set = { name, N, src, near: mk(near, 'near'), far: mk(far, 'far'), nearR, state: new Uint8Array(N) };
    this.sets.push(set);
    return set;
  }

  // Detail generator: fn(i, writer) writes 0..k matrices for instance i; meshes share one buffer.
  // sources: [{ center: Vector3 }] ; geos: { bucket: geo } ; writer(matrix)
  addDetail({ name, sources, geos, mats, radius = 120, maxInstances = 4000, emit }) {
    const attrs = { m: sharedAttr(maxInstances, 16) };
    const meshes = [];
    for (const [bucket, geo] of Object.entries(geos)) {
      if (!geo) continue;
      const mesh = new THREE.InstancedMesh(geo, mats[BUCKET_MAT[bucket]], maxInstances);
      mesh.instanceMatrix = attrs.m;
      mesh.frustumCulled = false;
      mesh.castShadow = false;
      mesh.receiveShadow = bucket !== 'glow';
      mesh.count = 0;
      mesh.visible = false;
      mesh.name = `${name}-detail-${bucket}`;
      this.group.add(mesh);
      meshes.push(mesh);
    }
    const P = new Float32Array(sources.length * 3);
    sources.forEach((s, i) => { P[i * 3] = s.center.x; P[i * 3 + 1] = s.center.y; P[i * 3 + 2] = s.center.z; });
    const det = { name, sources, P, attrs, meshes, radius, maxInstances, emit, count: 0 };
    this.details.push(det);
    return det;
  }

  setForceFar(v) { this.forceFar = v; this.update(true); }

  update(force = false) {
    const cp = this.camera.position;
    if (!force && cp.distanceToSquared(this.lastPos) < 9) return false;
    this.lastPos.copy(cp);
    const cx = cp.x, cy = cp.y, cz = cp.z;
    let nearTot = 0, farTot = 0, detTot = 0;
    for (const set of this.sets) {
      const R = set.nearR * this.radiusScale;
      const rIn = R * R, rOut = (R * 1.1) * (R * 1.1);
      const { src, state, near, far } = set;
      let nc = 0, fc = 0;
      for (let i = 0; i < set.N; i++) {
        const dx = src.p[i * 3] - cx, dy = src.p[i * 3 + 1] - cy, dz = src.p[i * 3 + 2] - cz;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (this.forceFar) state[i] = 0;
        else if (state[i]) { if (d2 > rOut) state[i] = 0; } else if (d2 < rIn) state[i] = 1;
        const L = state[i] ? near : far;
        const k = state[i] ? nc++ : fc++;
        L.attrs.m.array.set(src.m.subarray(i * 16, i * 16 + 16), k * 16);
        L.attrs.is.array.set(src.is.subarray(i * 4, i * 4 + 4), k * 4);
        L.attrs.c.array.set(src.c.subarray(i * 3, i * 3 + 3), k * 3);
      }
      for (const [L, n] of [[near, nc], [far, fc]]) {
        L.count = n;
        L.attrs.m.needsUpdate = true; L.attrs.is.needsUpdate = true; L.attrs.c.needsUpdate = true;
        for (const m of L.meshes) { m.count = n; m.visible = n > 0; }
      }
      nearTot += nc; farTot += fc;
    }
    for (const det of this.details) {
      let k = 0;
      if (!this.forceFar) {
        const R2 = (det.radius * this.radiusScale) ** 2;
        const arr = det.attrs.m.array;
        const write = (m) => { if (k < det.maxInstances) { m.toArray(arr, k * 16); k++; } };
        for (let i = 0; i < det.sources.length; i++) {
          const dx = det.P[i * 3] - cx, dy = det.P[i * 3 + 1] - cy, dz = det.P[i * 3 + 2] - cz;
          if (dx * dx + dy * dy + dz * dz < R2) det.emit(i, write);
          if (k >= det.maxInstances) break;
        }
      }
      det.count = k;
      det.attrs.m.needsUpdate = true;
      for (const m of det.meshes) { m.count = k; m.visible = k > 0; }
      detTot += k;
    }
    this.stats = { near: nearTot, far: farTot, detail: detTot };
    return true;
  }
}
