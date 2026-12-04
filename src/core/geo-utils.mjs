// Geometry Utilities: Static Batch Merging & Crisp Real-Scale Architectural Primitives
import * as THREE from '../../vendor/three.module.js';

export function mergeGeometries(geos) {
  if (!geos || geos.length === 0) return new THREE.BufferGeometry();
  const nonIndexed = [];
  let totalVerts = 0;

  for (let i = 0; i < geos.length; i++) {
    const raw = geos[i];
    if (!raw || !raw.attributes.position) continue;
    const g = raw.index ? raw.toNonIndexed() : raw.clone();
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) {
      const cnt = g.attributes.position.count;
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(cnt * 2), 2));
    }
    totalVerts += g.attributes.position.count;
    nonIndexed.push(g);
  }

  const pos = new Float32Array(totalVerts * 3);
  const norm = new Float32Array(totalVerts * 3);
  const uv = new Float32Array(totalVerts * 2);

  let offset = 0;
  for (let i = 0; i < nonIndexed.length; i++) {
    const g = nonIndexed[i];
    const p = g.attributes.position.array;
    const n = g.attributes.normal.array;
    const u = g.attributes.uv.array;
    const cnt = g.attributes.position.count;
    pos.set(p, offset * 3);
    norm.set(n, offset * 3);
    uv.set(u, offset * 2);
    offset += cnt;
    g.dispose();
  }

  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.computeBoundingSphere();
  return out;
}

export function bakeGeo(geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const g = geo.clone();
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(sx, sy, sz)
  );
  g.applyMatrix4(m);
  return g;
}

function projectBoxUVs(geo, scaleU = 0.14, scaleV = 0.14) {
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i), py = pos.getY(i), pz = pos.getZ(i);
    const nx = Math.abs(norm.getX(i)), ny = Math.abs(norm.getY(i)), nz = Math.abs(norm.getZ(i));
    if (ny > 0.72) uv.setXY(i, px * scaleU, pz * scaleU);
    else if (nx > nz) uv.setXY(i, pz * scaleU, py * scaleV);
    else uv.setXY(i, px * scaleU, py * scaleV);
  }
}

export function createRoundedRectShape(w, d, r = 0.16) {
  const hw = w * 0.5, hd = d * 0.5;
  const cr = Math.min(r, hw * 0.42, hd * 0.42);
  const s = new THREE.Shape();
  s.moveTo(-hw + cr, -hd);
  s.lineTo(hw - cr, -hd);
  s.quadraticCurveTo(hw, -hd, hw, -hd + cr);
  s.lineTo(hw, hd - cr);
  s.quadraticCurveTo(hw, hd, hw - cr, hd);
  s.lineTo(-hw + cr, hd);
  s.quadraticCurveTo(-hw, hd, -hw, hd - cr);
  s.lineTo(-hw, -hd + cr);
  s.quadraticCurveTo(-hw, -hd, -hw + cr, -hd);
  return s;
}

// Sharp-chamfer architectural slab (subtle 0.03-0.05 bevel eliminates toy/plastic balloon edges!)
export function createCrispSlab(w, h, d, radius = 0.14, bevel = 0.035) {
  const b = Math.min(bevel, h * 0.35, w * 0.15, d * 0.15);
  const shape = createRoundedRectShape(Math.max(0.15, w - b * 2), Math.max(0.15, d - b * 2), radius);
  const depth = Math.max(0.03, h - b * 2);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: b > 0.005,
    bevelThickness: b,
    bevelSize: b,
    bevelSegments: 1,
    curveSegments: 5,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, b, 0);
  projectBoxUVs(geo, 0.12, 0.11);
  return geo;
}

export function createCrispEllipseSlab(rx, h, rz, bevel = 0.03, segs = 22) {
  const b = Math.min(bevel, h * 0.35);
  const shape = new THREE.Shape();
  shape.absellipse(0, 0, Math.max(0.15, rx - b), Math.max(0.15, rz - b), 0, Math.PI * 2, false, 0);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.03, h - b * 2),
    bevelEnabled: b > 0.005,
    bevelThickness: b,
    bevelSize: b,
    bevelSegments: 1,
    curveSegments: segs,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, b, 0);
  projectBoxUVs(geo, 0.12, 0.11);
  return geo;
}

export function createLShapeSlab(w, h, d, cutW, cutD, bevel = 0.03) {
  const b = Math.min(bevel, h * 0.35);
  const hw = w * 0.5, hd = d * 0.5;
  const s = new THREE.Shape();
  s.moveTo(-hw, -hd);
  s.lineTo(hw, -hd);
  s.lineTo(hw, hd - cutD);
  s.lineTo(hw - cutW, hd - cutD);
  s.lineTo(hw - cutW, hd);
  s.lineTo(-hw, hd);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: Math.max(0.03, h - b * 2),
    bevelEnabled: b > 0.005,
    bevelThickness: b,
    bevelSize: b,
    bevelSegments: 1,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, b, 0);
  projectBoxUVs(geo, 0.12, 0.11);
  return geo;
}

export function createArchetypeBuilder() {
  const buckets = Object.create(null);
  return {
    add(matKey, geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
      if (!buckets[matKey]) buckets[matKey] = [];
      buckets[matKey].push(bakeGeo(geo, x, y, z, rx, ry, rz, sx, sy, sz));
    },
    build() {
      const merged = {};
      for (const k of Object.keys(buckets)) {
        merged[k] = mergeGeometries(buckets[k]);
        for (const g of buckets[k]) g.dispose();
      }
      return merged;
    },
  };
}
