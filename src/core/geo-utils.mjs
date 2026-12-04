// Geometry utilities: crisp architectural primitives and sweeps.
import * as THREE from '../../vendor/three.module.js';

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

// Sharp-chamfer slab (base at y=0, top at y=h)
export function createCrispSlab(w, h, d, radius = 0.14, bevel = 0.035, curveSegments = 4) {
  const b = Math.min(bevel, h * 0.35, w * 0.15, d * 0.15);
  const shape = createRoundedRectShape(Math.max(0.15, w - b * 2), Math.max(0.15, d - b * 2), radius);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.03, h - b * 2), bevelEnabled: b > 0.005, bevelThickness: b, bevelSize: b, bevelSegments: 1, curveSegments,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, b, 0);
  return geo;
}

export function createCrispEllipseSlab(rx, h, rz, bevel = 0.03, segs = 22) {
  const b = Math.min(bevel, h * 0.35);
  const shape = new THREE.Shape();
  shape.absellipse(0, 0, Math.max(0.15, rx - b), Math.max(0.15, rz - b), 0, Math.PI * 2, false, 0);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.03, h - b * 2), bevelEnabled: b > 0.005, bevelThickness: b, bevelSize: b, bevelSegments: 1, curveSegments: segs,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, b, 0);
  return geo;
}

export function createLShapeSlab(w, h, d, cutW, cutD, bevel = 0.03) {
  const b = Math.min(bevel, h * 0.35);
  const hw = w * 0.5, hd = d * 0.5;
  const s = new THREE.Shape();
  s.moveTo(-hw, -hd); s.lineTo(hw, -hd); s.lineTo(hw, hd - cutD); s.lineTo(hw - cutW, hd - cutD);
  s.lineTo(hw - cutW, hd); s.lineTo(-hw, hd); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: Math.max(0.03, h - b * 2), bevelEnabled: b > 0.005, bevelThickness: b, bevelSize: b, bevelSegments: 1,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, b, 0);
  return geo;
}

// Faceted (flat-shaded) copy of a geometry — needed for planar-mode facades on prisms / lathes
export function flat(g) {
  const n = g.index ? g.toNonIndexed() : g.clone();
  n.deleteAttribute('normal');
  n.computeVertexNormals();
  return n;
}

// Plain box with base at y=0
export function boxBase(w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(0, h / 2, 0);
  return g;
}
// Cylinder with base at y=0
export function cylBase(rTop, rBot, h, segs = 16, open = false) {
  const g = new THREE.CylinderGeometry(rTop, rBot, h, segs, 1, open);
  g.translate(0, h / 2, 0);
  return g;
}

// Unit-length strut along +Y from y=0 to y=1 (hexagonal)
export function unitStrut(r = 1, segs = 6) {
  const g = new THREE.CylinderGeometry(r, r, 1, segs, 1, true);
  g.translate(0, 0.5, 0);
  return g;
}

// I-beam extruded along +Y (unit length), width w (x), depth d (z), flange t
export function unitIBeam(w = 1, d = 1.4, t = 0.22) {
  const s = new THREE.Shape();
  const hw = w / 2, hd = d / 2, tw = t * 0.7;
  s.moveTo(-hw, -hd); s.lineTo(hw, -hd); s.lineTo(hw, -hd + t); s.lineTo(tw / 2, -hd + t);
  s.lineTo(tw / 2, hd - t); s.lineTo(hw, hd - t); s.lineTo(hw, hd); s.lineTo(-hw, hd);
  s.lineTo(-hw, hd - t); s.lineTo(-tw / 2, hd - t); s.lineTo(-tw / 2, -hd + t); s.lineTo(-hw, -hd + t);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false });
  g.rotateX(-Math.PI / 2); // extrude along +Y
  return g;
}

// Tapered crystal spar: hexagonal frustum along +Y (0..len)
export function crystalSpar(r0, r1, len, segs = 6, capTip = true) {
  const g = new THREE.CylinderGeometry(r1, r0, len, segs, 1, false);
  g.translate(0, len / 2, 0);
  if (capTip) {
    const tip = new THREE.ConeGeometry(r1, r1 * 3.2, segs);
    tip.translate(0, len + r1 * 1.6, 0);
    return mergeSimple([g, tip]);
  }
  return g;
}

// Merge a list of non-indexed/indexed geometries into one (position/normal/uv only)
export function mergeSimple(geos) {
  const parts = geos.map((g) => (g.index ? g.toNonIndexed() : g));
  let n = 0;
  for (const p of parts) n += p.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
  let o = 0;
  for (const p of parts) {
    if (!p.attributes.normal) p.computeVertexNormals();
    pos.set(p.attributes.position.array, o * 3);
    nor.set(p.attributes.normal.array, o * 3);
    if (p.attributes.uv) uv.set(p.attributes.uv.array, o * 2);
    o += p.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return out;
}

// Sweep a closed 2D profile (radial, axial) around a circle of radius R in the XZ plane, hard-edged (flat per profile edge).
export function ringSweep(R, profile, segs = 256, arcStart = 0, arcLen = Math.PI * 2) {
  const np = profile.length;
  const pos = [], nor = [], uv = [], idx = [];
  let vbase = 0;
  for (let e = 0; e < np; e++) {
    const a = profile[e], b = profile[(e + 1) % np];
    const ex = b[0] - a[0], ey = b[1] - a[1];
    const el = Math.hypot(ex, ey) || 1;
    const nx = ey / el, ny = -ex / el;
    for (let k = 0; k <= segs; k++) {
      const t = arcStart + (k / segs) * arcLen;
      const c = Math.cos(t), s = Math.sin(t);
      for (const [p, vv] of [[a, 0], [b, el]]) {
        const r = R + p[0];
        pos.push(c * r, p[1], s * r);
        nor.push(c * nx, ny, s * nx);
        uv.push(t * R, vv);
      }
    }
    for (let k = 0; k < segs; k++) {
      const i0 = vbase + k * 2, i1 = i0 + 1, i2 = i0 + 2, i3 = i0 + 3;
      idx.push(i0, i2, i1, i1, i2, i3);
    }
    vbase += (segs + 1) * 2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  fixWinding(g);
  return g;
}

// Outward-facing cylindrical band (facade mode 2): u increases along cross(up, n), v along +Y.
export function ringBand(R, y0, y1, segs = 256, outward = true, arcStart = 0, arcLen = Math.PI * 2) {
  const pos = [], nor = [], uv = [], up = [], idx = [];
  const sg = outward ? 1 : -1;
  for (let k = 0; k <= segs; k++) {
    const t = arcStart + (k / segs) * arcLen;
    const c = Math.cos(t), s = Math.sin(t);
    for (const y of [y0, y1]) {
      pos.push(c * R, y, s * R);
      nor.push(c * sg, 0, s * sg);
      uv.push(-sg * t * R, y - y0);
      up.push(0, 1, 0);
    }
  }
  for (let k = 0; k < segs; k++) {
    const i0 = k * 2, i1 = i0 + 1, i2 = i0 + 2, i3 = i0 + 3;
    idx.push(i0, i2, i1, i1, i2, i3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aFUp', new THREE.Float32BufferAttribute(up, 3));
  g.setIndex(idx);
  fixWinding(g);
  return g;
}

// Ensure triangle winding agrees with the supplied vertex normals (front faces point along the normals)
export function fixWinding(g) {
  const p = g.attributes.position, n = g.attributes.normal, ix = g.index.array;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), fn = new THREE.Vector3(), vn = new THREE.Vector3();
  for (let i = 0; i < ix.length; i += 3) {
    a.fromBufferAttribute(p, ix[i]); b.fromBufferAttribute(p, ix[i + 1]); c.fromBufferAttribute(p, ix[i + 2]);
    fn.subVectors(b, a).cross(c.clone().sub(a));
    vn.fromBufferAttribute(n, ix[i]);
    if (fn.dot(vn) < 0) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; }
  }
  g.index.needsUpdate = true;
  return g;
}

// Rectangle profile helper for ringSweep: radial thickness t (inward negative), axial width w, centred on axial 0
export function rectProfile(rIn, rOut, w) {
  return [[rIn, -w / 2], [rOut, -w / 2], [rOut, w / 2], [rIn, w / 2]];
}

// Simple low-poly tree parts (canopy lobes + trunk), base at y = 0, height ≈ 1.6 × scale
export function treeGeometries(detail = 1) {
  const trunk = new THREE.CylinderGeometry(0.07, 0.12, 0.95, 5);
  trunk.translate(0, 0.47, 0);
  const lobes = [];
  const L = [[0, 1.18, 0, 0.6, 0.8], [0.3, 1.02, 0.18, 0.44, 0.72], [-0.26, 1.26, -0.17, 0.42, 0.76], [0.05, 1.52, -0.05, 0.38, 0.8]];
  for (const [x, y, z, r, sy] of L) {
    const g = new THREE.IcosahedronGeometry(r, detail);
    g.scale(1.08, sy, 1.04);
    g.translate(x, y, z);
    lobes.push(g);
  }
  const canopy = mergeSimple(lobes);
  const farCanopy = new THREE.IcosahedronGeometry(0.66, 0);
  farCanopy.scale(1.1, 1.05, 1.1);
  farCanopy.translate(0, 1.25, 0);
  return { trunk, canopy, farCanopy };
}
