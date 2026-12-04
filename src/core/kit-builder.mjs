// Kit builder: bakes transforms + per-vertex material attributes, merges into one indexed geometry per material
// bucket, and keeps a near (full detail) and far (massing only) LOD set.
import * as THREE from '../../vendor/three.module.js';

export const CLAD = {
  PEARL:     { tint: 0xf3f6f9, rough: 0.34, metal: 0.12, pat: 0, scale: 1 },
  SNOW:      { tint: 0xfbfcfd, rough: 0.30, metal: 0.10, pat: 4, scale: 1 },
  CHAMPAGNE: { tint: 0xe9dfcd, rough: 0.52, metal: 0.06, pat: 3, scale: 1 },
  TITANIUM:  { tint: 0xd3e0e9, rough: 0.27, metal: 0.66, pat: 2, scale: 1 },
  TIMBER:    { tint: 0xc4936a, rough: 0.62, metal: 0.0, pat: 1, scale: 1 },
  GOLD:      { tint: 0xe6c68c, rough: 0.22, metal: 0.82, pat: 4, scale: 1 },
  GRAPHITE:  { tint: 0x3d4650, rough: 0.40, metal: 0.55, pat: 2, scale: 1 },
  HULL:      { tint: 0xedf2f6, rough: 0.30, metal: 0.42, pat: 2, scale: 1.6 },
  LUMINA:    { tint: 0xe6f3f9, rough: 0.30, metal: 0.15, pat: 5, scale: 1 },
  STONE:     { tint: 0xdcd8cf, rough: 0.62, metal: 0.02, pat: 3, scale: 1.4 },
};
export const GLOW = {
  CYAN:  [0.50, 1.55, 2.00],
  ICE:   [1.20, 1.90, 2.20],
  WARM:  [2.30, 1.45, 0.72],
  AMBER: [2.40, 1.10, 0.40],
  PEARL: [1.70, 1.90, 2.10],
  RED:   [2.60, 0.32, 0.22],
  GREEN: [0.35, 2.30, 0.80],
  WHITE: [2.30, 2.30, 2.30],
  ROSE:  [2.20, 0.90, 1.40],
};
export const GLASS_TINT = {
  SKY: 0xd6eefc, GOLD: 0xf5e2c2, EMERALD: 0xb6eade, ROSE: 0xf2dcd8, SILVER: 0xe6ecf1, ICE: 0xdaf6ff, TEAL: 0xbfe6e8,
};
export const LEAF = [0x3b7a56, 0x4f8b5e, 0x2f6b58, 0x5f9460, 0x6c9b4c, 0xe8b8c8, 0xf1d2dc, 0xd9a24c, 0x3f8a7c];

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
const _c = new THREE.Color();

function xfMatrix(xf) {
  if (!xf) return _m.identity();
  if (xf.isMatrix4) return _m.copy(xf);
  const a = Array.isArray(xf) ? xf : [...(xf.p || [0, 0, 0]), ...(xf.r || [0, 0, 0]), ...(xf.s || [1, 1, 1])];
  _v.set(a[0] || 0, a[1] || 0, a[2] || 0);
  _e.set(a[3] || 0, a[4] || 0, a[5] || 0);
  _q.setFromEuler(_e);
  _s.set(a[6] ?? 1, a[7] ?? 1, a[8] ?? 1);
  return _m.compose(_v, _q, _s);
}

function constAttr(count, itemSize, values) {
  const arr = new Float32Array(count * itemSize);
  for (let i = 0; i < count; i++) for (let k = 0; k < itemSize; k++) arr[i * itemSize + k] = values[k];
  return new THREE.BufferAttribute(arr, itemSize);
}

const SCHEMA = {
  facade: ['position', 'normal', 'uv', 'aTint', 'aFStyle', 'aFUp'],
  clad: ['position', 'normal', 'aTint', 'aMat'],
  glow: ['position', 'normal', 'color'],
  glass: ['position', 'normal', 'color'],
  foliage: ['position', 'normal', 'color'],
  water: ['position', 'normal', 'uv', 'aTanU'],
};
const SIZES = { position: 3, normal: 3, uv: 2, aTint: 3, aFStyle: 4, aFUp: 3, aMat: 4, color: 3, aTanU: 3 };

export function prepGeometry(bucket, srcGeo, xf, opt = {}) {
  const g = srcGeo.clone();
  for (const name of Object.keys(g.attributes)) if (!SCHEMA[bucket].includes(name)) g.deleteAttribute(name);
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.index) {
    const n = g.attributes.position.count;
    const idx = new (n > 65535 ? Uint32Array : Uint16Array)(n);
    for (let i = 0; i < n; i++) idx[i] = i;
    g.setIndex(new THREE.BufferAttribute(idx, 1));
  }
  const M = xfMatrix(xf);
  const tx = M.elements[12], tz = M.elements[14];
  g.applyMatrix4(M);
  const n = g.attributes.position.count;
  if (SCHEMA[bucket].includes('uv') && !g.attributes.uv) g.setAttribute('uv', constAttr(n, 2, [0, 0]));
  if (bucket === 'facade' && (opt.mode ?? 0) === 1) g.setAttribute('uv', constAttr(n, 2, opt.axis || [tx, tz]));
  if (bucket === 'facade') {
    _c.set(opt.tint ?? 0xd6eefc);
    g.setAttribute('aTint', constAttr(n, 3, [_c.r, _c.g, _c.b]));
    const mode = opt.mode ?? 0, style = opt.style ?? 0;
    g.setAttribute('aFStyle', constAttr(n, 4, [opt.floorH ?? 1.6, opt.bayW ?? 1.5, opt.yOff ?? 0, mode + 4 * style]));
    const up = opt.up || [0, 1, 0];
    if (!g.attributes.aFUp) g.setAttribute('aFUp', constAttr(n, 3, up));
  } else if (bucket === 'clad') {
    const p = opt.preset ? { ...opt.preset, ...opt } : opt;
    _c.set(p.tint ?? 0xf3f6f9);
    g.setAttribute('aTint', constAttr(n, 3, [_c.r, _c.g, _c.b]));
    g.setAttribute('aMat', constAttr(n, 4, [p.rough ?? 0.35, p.metal ?? 0.12, p.pat ?? 0, p.scale ?? 1]));
  } else if (bucket === 'glow') {
    const c = Array.isArray(opt.color) ? opt.color : GLOW.CYAN;
    const k = opt.k ?? 1;
    g.setAttribute('color', constAttr(n, 3, [c[0] * k, c[1] * k, c[2] * k]));
  } else if (bucket === 'glass') {
    _c.set(opt.tint ?? 0xd8f4ff);
    g.setAttribute('color', constAttr(n, 3, [_c.r, _c.g, _c.b]));
  } else if (bucket === 'foliage') {
    _c.set(opt.color ?? LEAF[0]);
    const pos = g.attributes.position;
    g.computeBoundingBox();
    const y0 = g.boundingBox.min.y, y1 = g.boundingBox.max.y;
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const t = (pos.getY(i) - y0) / Math.max(1e-3, y1 - y0);
      const k = 0.62 + 0.5 * t + (Math.sin(i * 12.9898) * 0.5 + 0.5) * 0.08;
      col[i * 3] = _c.r * k; col[i * 3 + 1] = _c.g * k; col[i * 3 + 2] = _c.b * k;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  } else if (bucket === 'water') {
    if (!g.attributes.aTanU) g.setAttribute('aTanU', constAttr(n, 3, opt.tan || [1, 0, 0]));
  }
  return g;
}

export function mergeIndexed(geos) {
  if (!geos.length) return null;
  const names = Object.keys(geos[0].attributes);
  let vCount = 0, iCount = 0;
  for (const g of geos) { vCount += g.attributes.position.count; iCount += g.index.count; }
  const out = new THREE.BufferGeometry();
  for (const name of names) {
    const size = SIZES[name] || geos[0].attributes[name].itemSize;
    const arr = new Float32Array(vCount * size);
    let off = 0;
    for (const g of geos) {
      const a = g.attributes[name];
      if (a) {
        if (a.itemSize === size && a.array.length === a.count * size && !a.isInterleavedBufferAttribute) arr.set(a.array, off * size);
        else for (let i = 0; i < a.count; i++) for (let k = 0; k < size; k++) arr[(off + i) * size + k] = a.getComponent(i, k);
      }
      off += g.attributes.position.count;
    }
    out.setAttribute(name, new THREE.BufferAttribute(arr, size));
  }
  const idx = new (vCount > 65535 ? Uint32Array : Uint16Array)(iCount);
  let io = 0, vo = 0;
  for (const g of geos) {
    const src = g.index.array;
    for (let i = 0; i < src.length; i++) idx[io + i] = src[i] + vo;
    io += src.length;
    vo += g.attributes.position.count;
  }
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  out.computeBoundingSphere();
  out.computeBoundingBox();
  return out;
}

export class KitBuilder {
  constructor() {
    this.near = Object.create(null);
    this.far = Object.create(null);
  }
  // lod: 'both' (default) | 'near' | 'far'
  add(bucket, geo, xf, opt = {}, lod = 'both') {
    const g = prepGeometry(bucket, geo, xf, opt);
    if (lod !== 'far') (this.near[bucket] ||= []).push(g);
    if (lod !== 'near') (this.far[bucket] ||= []).push(lod === 'both' ? g : g);
  }
  facade(geo, xf, opt, lod) { this.add('facade', geo, xf, opt, lod); }
  clad(geo, xf, preset, lod, extra) { this.add('clad', geo, xf, { preset, ...(extra || {}) }, lod); }
  glow(geo, xf, color, k = 1, lod = 'both') { this.add('glow', geo, xf, { color, k }, lod); }
  glass(geo, xf, tint, lod) { this.add('glass', geo, xf, { tint }, lod); }
  foliage(geo, xf, color, lod) { this.add('foliage', geo, xf, { color }, lod); }
  water(geo, xf, lod, tan) { this.add('water', geo, xf, { tan }, lod); }
  build() {
    const res = { near: {}, far: {} };
    for (const set of ['near', 'far']) {
      for (const [k, list] of Object.entries(this[set])) res[set][k] = mergeIndexed(list);
    }
    return res;
  }
}

export function addConstAttribute(geo, name, values) {
  geo.setAttribute(name, constAttr(geo.attributes.position.count, values.length, values));
  return geo;
}
