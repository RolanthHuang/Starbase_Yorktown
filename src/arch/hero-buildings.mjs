// Landmark ("hero") archetypes — refined massing + articulation; windows, rooms and panels come from shaders.
// Every kit returns { near, far, beacons, top, foot } where near = full detail, far = massing only.
import * as THREE from '../../vendor/three.module.js';
import { KitBuilder, CLAD, GLOW, GLASS_TINT, LEAF } from '../core/kit-builder.mjs';
import { createCrispSlab, createCrispEllipseSlab, createLShapeSlab, boxBase, cylBase, treeGeometries, mergeSimple, flat } from '../core/geo-utils.mjs';

const TREE = treeGeometries(1);
const V2 = (x, y) => new THREE.Vector2(x, y);

function tree(k, x, y, z, s = 1, tone = 0) {
  k.clad(TREE.trunk, [x, y, z, 0, 0, 0, s, s, s], CLAD.TIMBER, 'near');
  k.foliage(TREE.canopy, [x, y, z, 0, x * 1.7 + z, 0, s, s, s], LEAF[tone % LEAF.length], 'near');
  k.foliage(TREE.farCanopy, [x, y, z, 0, 0, 0, s, s, s], LEAF[tone % LEAF.length], 'far');
}

// warm double-height lobby with slender columns, cantilevered canopy and soffit light
function colonnade(k, w, d, h = 2.8, y0 = 0.75, tint = GLASS_TINT.GOLD) {
  k.facade(createCrispSlab(w - 1.1, h, d - 1.1, 0.28, 0.02), [0, y0, 0], { tint, floorH: h, bayW: 1.7, yOff: y0, mode: 0, style: 0 });
  const col = cylBase(0.13, 0.16, h, 8);
  const nx = Math.max(3, Math.round(w / 2.2)), nz = Math.max(3, Math.round(d / 2.2));
  for (let i = 0; i <= nx; i++) {
    const px = -w * 0.47 + (i / nx) * w * 0.94;
    k.clad(col, [px, y0, d * 0.47], CLAD.SNOW, 'near');
    k.clad(col, [px, y0, -d * 0.47], CLAD.SNOW, 'near');
  }
  for (let j = 1; j < nz; j++) {
    const pz = -d * 0.47 + (j / nz) * d * 0.94;
    k.clad(col, [w * 0.47, y0, pz], CLAD.SNOW, 'near');
    k.clad(col, [-w * 0.47, y0, pz], CLAD.SNOW, 'near');
  }
  k.clad(createCrispSlab(w + 0.4, 0.22, d + 0.4, 0.34, 0.03), [0, y0 + h, 0], CLAD.SNOW);
  k.glow(new THREE.BoxGeometry(w * 0.9, 0.06, 0.08), [0, y0 + h - 0.04, d * 0.5 + 0.12], GLOW.WARM, 1, 'near');
  k.glow(new THREE.BoxGeometry(w * 0.9, 0.06, 0.08), [0, y0 + h - 0.04, -d * 0.5 - 0.12], GLOW.WARM, 1, 'near');
  k.glow(new THREE.BoxGeometry(0.08, 0.06, d * 0.9), [w * 0.5 + 0.12, y0 + h - 0.04, 0], GLOW.WARM, 1, 'near');
  k.glow(new THREE.BoxGeometry(0.08, 0.06, d * 0.9), [-w * 0.5 - 0.12, y0 + h - 0.04, 0], GLOW.WARM, 1, 'near');
  // entrance steps
  for (let s = 0; s < 3; s++) k.clad(boxBase(3.2 - s * 0.3, 0.12, 0.5), [0, y0 - 0.36 + s * 0.12, d * 0.5 + 0.8 - s * 0.3], CLAD.STONE, 'near');
}

function skyLounge(k, beacons, x, y, z, w = 2.6, d = 2.0, mastH = 4.6) {
  k.facade(createCrispSlab(w, 1.4, d, 0.24, 0.02), [x, y, z], { tint: GLASS_TINT.GOLD, floorH: 1.4, bayW: 0.9, yOff: y, mode: 0, style: 7 });
  k.clad(createCrispSlab(w + 0.7, 0.16, d + 0.7, 0.32, 0.025), [x, y + 1.4, z], CLAD.SNOW);
  k.glow(new THREE.BoxGeometry(w + 0.3, 0.05, d + 0.3), [x, y + 1.36, z], GLOW.WARM, 1, 'near');
  // rooftop garden planters
  k.clad(boxBase(w * 0.42, 0.3, 0.42), [x - w * 0.62, y, z + d * 0.62], CLAD.CHAMPAGNE, 'near');
  if (mastH > 0) {
    k.clad(cylBase(0.03, 0.1, mastH, 6), [x + w * 0.24, y + 1.56, z - d * 0.18], CLAD.TITANIUM, 'near');
    k.glow(new THREE.OctahedronGeometry(0.14, 0), [x + w * 0.24, y + 1.6 + mastH, z - d * 0.18], GLOW.PEARL, 1, 'near');
    beacons.push({ p: [x + w * 0.24, y + 1.7 + mastH, z - d * 0.18], t: 'red' });
  }
}

function pool(k, w, d, x, y, z) {
  k.water(new THREE.BoxGeometry(w, 0.12, d), [x, y + 0.06, z]);
  k.clad(createCrispSlab(w + 0.4, 0.14, d + 0.4, 0.1, 0.02), [x, y - 0.02, z], CLAD.STONE, 'near');
}

// ------------------------------------------------------------------ 1. 星光翡翠雙塔 Twisted twin towers + skybridge
function buildTwistedTwins() {
  const k = new KitBuilder(); const beacons = [];
  k.clad(createCrispSlab(14.6, 0.8, 11.2, 0.55, 0.05), [0, 0, 0], CLAD.CHAMPAGNE);
  colonnade(k, 12.2, 8.6, 2.8, 0.78, GLASS_TINT.GOLD);
  pool(k, 6.4, 1.6, 0, 0.8, 4.75);
  const towers = [
    { ox: -3.3, oz: -0.4, floors: 19, rx: 2.8, rz: 2.3, twist: 0.044 },
    { ox: 3.3, oz: 0.4, floors: 16, rx: 2.6, rz: 2.2, twist: -0.044 },
  ];
  const fh = 1.76;
  for (const t of towers) {
    let y = 3.8;
    for (let f = 0; f < t.floors; f++) {
      const taper = 1 - (f / t.floors) * 0.32;
      const rx = t.rx * taper, rz = t.rz * taper, yaw = f * t.twist;
      const core = new THREE.CylinderGeometry(rx * 0.88, rx * 0.9, fh, 24, 1, true);
      core.translate(0, fh / 2, 0);
      k.facade(core, [t.ox, y, t.oz, 0, yaw, 0, 1, 1, rz / rx], { tint: GLASS_TINT.EMERALD, floorH: fh, bayW: 1.25, yOff: 3.8, mode: 1, style: 0, axis: [t.ox, t.oz] });
      k.clad(createCrispEllipseSlab(rx * 1.08, 0.14, rz * 1.08, 0.025, 24), [t.ox, y + fh - 0.1, t.oz, 0, yaw, 0], CLAD.SNOW);
      // vertical fins following the twist
      for (let q = 0; q < 10; q++) {
        const a = (q / 10) * Math.PI * 2 + yaw;
        k.clad(boxBase(0.07, fh - 0.14, 0.42), [t.ox + Math.cos(a) * rx * 0.98, y, t.oz + Math.sin(a) * rz * 0.98, 0, -a, 0], CLAD.PEARL, 'near');
      }
      if (f % 2 === 0) {
        const rail = new THREE.CylinderGeometry(rx * 1.05, rx * 1.05, 0.44, 24, 1, true);
        k.glass(rail, [t.ox, y + fh + 0.26, t.oz, 0, yaw, 0, 1, 1, rz / rx], GLASS_TINT.ICE, 'near');
      }
      if (f % 4 === 3) {
        k.glow(new THREE.TorusGeometry(rx * 1.09, 0.05, 6, 32), [t.ox, y + fh - 0.12, t.oz, Math.PI / 2, 0, yaw, 1, rz / rx, 1], GLOW.CYAN);
      }
      y += fh;
    }
    k.glow(new THREE.TorusGeometry(t.rx * 0.74, 0.08, 8, 32), [t.ox, y + 0.25, t.oz, Math.PI / 2, 0, 0], GLOW.PEARL);
    skyLounge(k, beacons, t.ox, y + 0.1, t.oz, 1.9, 1.6, 5.8);
  }
  // double-deck crystal skybridge
  for (const yy of [21.8, 24.4]) k.clad(createCrispSlab(7.6, 0.22, 2.5, 0.2, 0.03), [0, yy, 0], CLAD.SNOW);
  k.facade(boxBase(6.9, 2.4, 2.1), [0, 22.02, 0], { tint: GLASS_TINT.ICE, floorH: 2.6, bayW: 0.9, yOff: 21.8, mode: 0, style: 7 });
  for (const [zz, c] of [[1.24, GLOW.WARM], [-1.24, GLOW.WARM]]) {
    k.glow(new THREE.BoxGeometry(6.9, 0.07, 0.1), [0, 21.75, zz], c);
    k.glow(new THREE.BoxGeometry(6.9, 0.07, 0.1), [0, 24.66, zz], GLOW.CYAN);
  }
  tree(k, -5.9, 0.8, 4.2, 0.8, 0); tree(k, 5.9, 0.8, 4.2, 0.74, 5); tree(k, -5.9, 0.8, -4.3, 0.7, 1); tree(k, 5.9, 0.8, -4.3, 0.78, 2);
  return { ...k.build(), beacons, top: 40, foot: [14.6, 11.2] };
}

// ------------------------------------------------------------------ 2. 森林天冠 Biophilic sky-garden tower
function buildForestCanopy() {
  const k = new KitBuilder(); const beacons = [];
  k.clad(createCrispEllipseSlab(6.6, 0.75, 6.6, 0.05, 32), [0, 0, 0], CLAD.CHAMPAGNE);
  k.facade(createCrispEllipseSlab(5.3, 2.3, 5.3, 0.04, 32), [0, 0.72, 0], { tint: GLASS_TINT.GOLD, floorH: 2.3, bayW: 1.5, yOff: 0.72, mode: 1, style: 0 });
  k.clad(createCrispEllipseSlab(6.0, 0.2, 6.0, 0.03, 32), [0, 2.98, 0], CLAD.SNOW);
  k.glow(new THREE.TorusGeometry(5.95, 0.06, 6, 48), [0, 2.96, 0, Math.PI / 2, 0, 0], GLOW.WARM);
  const prof = (t) => 3.15 - Math.sin(t * Math.PI * 0.82) * 1.16 + t * 0.34;
  const pts = [];
  for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push(V2(prof(t), 3.0 + t * 23.0)); }
  k.facade(new THREE.LatheGeometry(pts, 36), [0, 0, 0], { tint: GLASS_TINT.SKY, floorH: 1.72, bayW: 1.1, yOff: 3.0, mode: 1, style: 6 });
  // floor bands
  for (let f = 1; f < 13; f++) {
    const t = f / 13;
    k.glow(new THREE.TorusGeometry(prof(t) + 0.04, 0.035, 5, 40), [0, 3.0 + t * 23.0, 0, Math.PI / 2, 0, 0], f % 3 === 0 ? GLOW.CYAN : GLOW.WARM, 0.8, 'near');
  }
  for (let q = 0; q < 12; q++) {
    const ang = (q / 12) * Math.PI * 2;
    const cp = [];
    for (let i = 0; i <= 10; i++) { const t = i / 10; const r = prof(t) + 0.1; cp.push(new THREE.Vector3(Math.cos(ang) * r, 3.0 + t * 23.0, Math.sin(ang) * r)); }
    k.clad(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cp), 20, 0.13, 6, false), null, CLAD.SNOW);
  }
  const bowl = (cx, cy, cz, rad) => {
    const bp = [V2(0.01, 0), V2(rad * 0.36, 0.18), V2(rad * 0.78, 0.92), V2(rad * 1.02, 2.05), V2(rad * 0.96, 2.28), V2(rad * 0.88, 1.98)];
    k.clad(new THREE.LatheGeometry(bp, 36), [cx, cy, cz], CLAD.SNOW);
    k.glass(new THREE.CylinderGeometry(rad * 0.98, rad * 0.98, 0.5, 32, 1, true), [cx, cy + 2.48, cz], GLASS_TINT.ICE, 'near');
    k.glow(new THREE.TorusGeometry(rad * 0.88, 0.08, 6, 36), [cx, cy + 1.55, cz, Math.PI / 2, 0, 0], GLOW.WARM);
    k.glow(new THREE.TorusGeometry(rad * 1.01, 0.055, 6, 36), [cx, cy + 2.27, cz, Math.PI / 2, 0, 0], GLOW.CYAN);
    k.facade(cylBase(rad * 0.42, rad * 0.46, 2.1, 20), [cx, cy + 1.9, cz], { tint: GLASS_TINT.GOLD, floorH: 2.1, bayW: 0.8, yOff: cy + 1.9, mode: 1, style: 7, axis: [cx, cz] });
    k.clad(createCrispEllipseSlab(rad * 0.58, 0.16, rad * 0.58, 0.03, 24), [cx, cy + 4.0, cz], CLAD.SNOW);
    k.clad(createCrispEllipseSlab(rad * 0.9, 0.12, rad * 0.9, 0.02, 32), [cx, cy + 1.9, cz], CLAD.TIMBER, 'near');
    for (let t = 0; t < 5; t++) {
      const a = (t / 5) * Math.PI * 2 + 0.35;
      tree(k, cx + Math.cos(a) * rad * 0.66, cy + 1.95, cz + Math.sin(a) * rad * 0.66, 0.78 + (t % 2) * 0.18, t + 1);
    }
  };
  for (const side of [-1, 1]) {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(side * 1.3, 18.2, 0), new THREE.Vector3(side * 4.3, 21.8, 0), new THREE.Vector3(side * 6.3, 24.4, 0)]);
    k.clad(new THREE.TubeGeometry(c, 14, 0.5, 10, false), null, CLAD.SNOW);
    bowl(side * 6.5, 24.2, 0, 4.0);
  }
  bowl(0, 27.0, 0, 5.1);
  k.clad(cylBase(0.04, 0.12, 6.0, 6), [0, 31.1, 0], CLAD.TITANIUM, 'near');
  beacons.push({ p: [0, 37.3, 0], t: 'red' });
  for (let q = 0; q < 5; q++) { const a = q * (Math.PI * 2 / 5) + 0.7; tree(k, Math.cos(a) * 5.4, 0.72, Math.sin(a) * 5.4, 0.78, q); }
  return { ...k.build(), beacons, top: 32, foot: [13, 13] };
}

// ------------------------------------------------------------------ 3. 琉璃螺旋尖塔 Helical crystal spire
function buildHelicalSpire() {
  const k = new KitBuilder(); const beacons = [];
  k.clad(createCrispEllipseSlab(6.9, 0.8, 6.9, 0.05, 36), [0, 0, 0], CLAD.CHAMPAGNE);
  k.facade(createCrispEllipseSlab(5.5, 3.0, 5.5, 0.04, 36), [0, 0.78, 0], { tint: GLASS_TINT.GOLD, floorH: 3.0, bayW: 1.6, yOff: 0.78, mode: 1, style: 0 });
  k.clad(createCrispSlab(5.6, 0.15, 3.9, 0.4, 0.03), [0, 3.7, 4.9, -0.06, 0, 0], CLAD.SNOW);
  k.glow(new THREE.BoxGeometry(5.2, 0.07, 0.1), [0, 3.62, 6.8], GLOW.CYAN);
  const H = 37.5;
  const rad = (t, add = 0) => Math.max(0.35, (4.3 + add + Math.sin(t * Math.PI) * 1.15) * (1 - t * 0.74));
  const pts = [];
  for (let i = 0; i <= 28; i++) { const t = i / 28; pts.push(V2(rad(t), 3.6 + t * H)); }
  k.facade(new THREE.LatheGeometry(pts, 40), [0, 0, 0], { tint: GLASS_TINT.ICE, floorH: 1.62, bayW: 1.05, yOff: 3.6, mode: 1, style: 0 });
  for (const dir of [-1, 1]) {
    for (let q = 0; q < 8; q++) {
      const base = (q / 8) * Math.PI * 2;
      const cp = [];
      for (let i = 0; i <= 26; i++) {
        const t = i / 26; const r = Math.max(0.45, rad(t, 0.1));
        const a = base + dir * t * Math.PI * 1.35;
        cp.push(new THREE.Vector3(Math.cos(a) * r, 3.6 + t * H, Math.sin(a) * r));
      }
      const curve = new THREE.CatmullRomCurve3(cp);
      k.clad(new THREE.TubeGeometry(curve, 40, 0.1, 6, false), null, CLAD.SNOW, 'near');
      k.clad(new THREE.TubeGeometry(curve, 14, 0.12, 3, false), null, CLAD.SNOW, 'far');
    }
  }
  for (const ty of [12.5, 22.5, 32.5]) {
    const t = (ty - 3.6) / H; const r = rad(t, 0.18);
    k.clad(new THREE.TorusGeometry(r, 0.15, 8, 40), [0, ty, 0, Math.PI / 2, 0, 0], CLAD.TITANIUM);
    k.glow(new THREE.TorusGeometry(r + 0.13, 0.06, 6, 40), [0, ty, 0, Math.PI / 2, 0, 0], GLOW.CYAN);
  }
  k.glass(new THREE.SphereGeometry(1.6, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), [0, 40.6, 0], GLASS_TINT.ICE);
  k.glow(new THREE.SphereGeometry(0.7, 12, 8), [0, 41.1, 0], GLOW.PEARL, 0.8);
  k.clad(cylBase(0.04, 0.17, 8.6, 8), [0, 40.9, 0], CLAD.TITANIUM, 'near');
  k.glow(new THREE.OctahedronGeometry(0.22, 0), [0, 49.6, 0], GLOW.PEARL);
  beacons.push({ p: [0, 49.8, 0], t: 'white' });
  for (let q = 0; q < 6; q++) { const a = q * Math.PI / 3 + 0.4; tree(k, Math.cos(a) * 6.0, 0.8, Math.sin(a) * 6.0, 0.72, q + 2); }
  return { ...k.build(), beacons, top: 50, foot: [13.8, 13.8] };
}

// ------------------------------------------------------------------ 4. 星灣水岸市集 Sail-shell waterfront gallery
function buildSailMall() {
  const k = new KitBuilder(); const beacons = [];
  k.clad(createCrispSlab(15.4, 0.9, 11.6, 0.65, 0.05), [0, 0, 0], CLAD.CHAMPAGNE);
  colonnade(k, 13.2, 8.8, 2.4, 0.88, GLASS_TINT.GOLD);
  pool(k, 11.8, 1.7, 0, 0.9, 4.85);
  const sh = new THREE.Shape();
  sh.moveTo(-2.4, 0); sh.quadraticCurveTo(-2.0, 6.2, 0.4, 8.8); sh.quadraticCurveTo(2.4, 5.4, 2.2, 0); sh.lineTo(1.88, 0);
  sh.quadraticCurveTo(1.96, 4.9, 0.36, 7.95); sh.quadraticCurveTo(-1.58, 5.5, -1.96, 0); sh.closePath();
  const shell = new THREE.ExtrudeGeometry(sh, { depth: 5.4, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 2, curveSegments: 24 });
  shell.translate(0, 0, -2.7);
  const sails = [
    { x: -4.3, z: -0.4, sx: 1.05, sy: 1.0, ry: -0.18 }, { x: -1.1, z: -0.9, sx: 1.38, sy: 1.38, ry: -0.05 },
    { x: 2.2, z: -0.7, sx: 1.25, sy: 1.2, ry: 0.1 }, { x: 5.1, z: -0.2, sx: 0.92, sy: 0.88, ry: 0.22 },
  ];
  for (const s of sails) {
    k.clad(shell, [s.x, 3.25, s.z, 0.14, s.ry, 0, s.sx, s.sy, 1], CLAD.SNOW);
    const gl = new THREE.CylinderGeometry(1.75 * s.sx, 1.98 * s.sx, 5.4 * s.sy, 24, 1, false, -Math.PI * 0.5, Math.PI);
    k.facade(gl, [s.x, 3.25 + 2.5 * s.sy, s.z + 0.55, 0, s.ry, 0], { tint: GLASS_TINT.GOLD, floorH: 1.8, bayW: 0.9, yOff: 3.25, mode: 1, style: 0, axis: [s.x, s.z + 0.55] });
    k.glow(new THREE.BoxGeometry(0.1, 0.1, 5.5), [s.x, 3.35, s.z, 0, s.ry, 0], GLOW.WARM);
    // ribs on shells
    for (let r = 1; r < 5; r++) k.clad(new THREE.BoxGeometry(0.06, 0.06, 5.5), [s.x - 1.8 + r * 0.8, 3.25 + 2.0 * s.sy + r * 0.9 * s.sy, s.z, 0, s.ry, 0], CLAD.TITANIUM, 'near');
  }
  // market kiosks & canopy umbrellas along the pool
  for (let i = 0; i < 5; i++) {
    const x = -5.2 + i * 2.6;
    k.clad(cylBase(0.04, 0.04, 1.5, 6), [x, 0.9, 3.7], CLAD.TITANIUM, 'near');
    k.clad(new THREE.ConeGeometry(0.85, 0.3, 12), [x, 2.55, 3.7], CLAD.SNOW, 'near');
    k.glow(new THREE.SphereGeometry(0.08, 6, 4), [x, 2.3, 3.7], GLOW.WARM, 1, 'near');
  }
  for (const tx of [-6.6, -2.6, 2.6, 6.6]) tree(k, tx, 0.9, 5.0, 0.72, tx < 0 ? 0 : 6);
  beacons.push({ p: [-1.1, 3.25 + 8.8 * 1.38, -0.9], t: 'red' });
  return { ...k.build(), beacons, top: 16, foot: [15.4, 11.6] };
}

// ------------------------------------------------------------------ 5. 浮光學研立方 Luminous atrium cube
function buildAtriumCube() {
  const k = new KitBuilder(); const beacons = [];
  k.clad(createCrispSlab(13.8, 1.0, 13.8, 0.35, 0.05), [0, 0, 0], CLAD.CHAMPAGNE);
  const H = 22.8, off = 4.65;
  for (const sx of [-off, off]) for (const sz of [-off, off]) {
    k.clad(createCrispSlab(2.5, H, 2.5, 0.22, 0.04), [sx, 0.98, sz], CLAD.PEARL);
    k.glow(new THREE.BoxGeometry(0.14, H - 0.6, 0.14), [sx * 1.15, 0.98 + H / 2, sz * 1.15], GLOW.CYAN);
  }
  for (const gy of [5.4, 11.0, 16.6, 22.6]) {
    k.clad(createCrispSlab(12.2, 0.78, 2.0, 0.18, 0.035), [0, gy, off], CLAD.PEARL);
    k.clad(createCrispSlab(12.2, 0.78, 2.0, 0.18, 0.035), [0, gy, -off], CLAD.PEARL);
    k.clad(createCrispSlab(2.0, 0.78, 12.2, 0.18, 0.035), [off, gy, 0], CLAD.PEARL);
    k.clad(createCrispSlab(2.0, 0.78, 12.2, 0.18, 0.035), [-off, gy, 0], CLAD.PEARL);
    k.glow(new THREE.BoxGeometry(11.6, 0.05, 0.06), [0, gy - 0.03, off + 1.02], GLOW.WARM, 1, 'near');
    k.glow(new THREE.BoxGeometry(11.6, 0.05, 0.06), [0, gy - 0.03, -off - 1.02], GLOW.WARM, 1, 'near');
    if (gy < 21) {
      for (const [x, z, w, d] of [[0, off, 8.8, 1.0], [0, -off, 8.8, 1.0], [off, 0, 1.0, 8.8], [-off, 0, 1.0, 8.8]]) {
        k.facade(boxBase(w, 4.8, d), [x, gy + 0.78, z], { tint: GLASS_TINT.GOLD, floorH: 1.6, bayW: 1.1, yOff: gy + 0.78, mode: 0, style: 0 });
      }
    }
  }
  k.clad(createCrispSlab(12.6, 0.2, 12.6, 0.24, 0.03), [0, 23.42, 0], CLAD.TITANIUM);
  // floating crystal core
  k.glass(new THREE.OctahedronGeometry(3.1, 2), [0, 12.4, 0], GLASS_TINT.ICE);
  k.glow(new THREE.IcosahedronGeometry(1.4, 2), [0, 12.4, 0], GLOW.PEARL, 0.9);
  k.glow(new THREE.TorusGeometry(4.1, 0.1, 8, 48), [0, 12.4, 0, Math.PI / 2, 0, 0], GLOW.WARM);
  k.glow(new THREE.TorusGeometry(4.4, 0.07, 8, 48), [0, 12.4, 0, 0.55, 0.4, 0], GLOW.CYAN);
  k.clad(createCrispSlab(10.0, 0.22, 1.35, 0.1, 0.02), [0, 11.4, 0], CLAD.TITANIUM, 'near');
  k.clad(createCrispSlab(10.0, 0.22, 1.35, 0.1, 0.02), [0, 17.0, 0, 0, Math.PI / 2, 0], CLAD.TITANIUM, 'near');
  k.glass(new THREE.BoxGeometry(9.6, 0.5, 0.02), [0, 11.86, 0.64], GLASS_TINT.ICE, 'near');
  pool(k, 7.0, 7.0, 0, 1.0, 0);
  // roof terrace pergola
  for (let i = 0; i < 7; i++) k.clad(boxBase(0.12, 0.12, 9.0), [-4.5 + i * 1.5, 25.2, 0], CLAD.TIMBER, 'near');
  for (const [x, z] of [[-4.3, -4.3], [4.3, -4.3], [-4.3, 4.3], [4.3, 4.3]]) k.clad(cylBase(0.08, 0.08, 1.6, 6), [x, 23.6, z], CLAD.TITANIUM, 'near');
  tree(k, -2.6, 1.0, 2.6, 0.82, 0); tree(k, 2.6, 1.0, -2.6, 0.82, 5); tree(k, 2.8, 23.62, 2.8, 0.7, 3); tree(k, -2.8, 23.62, -2.8, 0.7, 1);
  beacons.push({ p: [4.65, 24.0, 4.65], t: 'red' }, { p: [-4.65, 24.0, -4.65], t: 'red' });
  return { ...k.build(), beacons, top: 25, foot: [13.8, 13.8] };
}

// ------------------------------------------------------------------ 6. 溫木共居塔 Warm-timber eco residence
function buildMegaTimber() {
  const k = new KitBuilder(); const beacons = [];
  k.clad(createCrispEllipseSlab(6.2, 0.85, 6.2, 0.05, 32), [0, 0, 0], CLAD.CHAMPAGNE);
  const R = (t) => 4.15 * (1 - t * 0.46) + Math.sin(t * Math.PI * 2) * 0.3;
  const pts = [];
  for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push(V2(R(t) * 0.9, 0.85 + t * 28.0)); }
  k.clad(new THREE.LatheGeometry(pts, 32), [0, 0, 0], CLAD.TIMBER);
  for (let q = 0; q < 12; q++) {
    const a = (q / 12) * Math.PI * 2;
    const cp = [];
    for (let i = 0; i <= 12; i++) { const t = i / 12; const r = 4.45 * (1 - t * 0.46) + Math.sin(t * Math.PI * 2) * 0.34; cp.push(new THREE.Vector3(Math.cos(a + t * 0.5) * r, 0.85 + t * 28.2, Math.sin(a + t * 0.5) * r)); }
    k.clad(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cp), 24, 0.14, 6, false), null, CLAD.SNOW);
  }
  for (let f = 0; f < 11; f++) {
    const t = f / 11, y = 2.8 + f * 2.35, r = 4.55 * (1 - t * 0.44);
    k.clad(createCrispEllipseSlab(r + 0.5, 0.16, r + 0.5, 0.03, 32), [0, y, 0], CLAD.TIMBER);
    k.facade(cylBase(r * 0.95, r * 0.97, 1.9, 28, true), [0, y + 0.16, 0], { tint: GLASS_TINT.GOLD, floorH: 2.35, bayW: 1.2, yOff: 2.96, mode: 1, style: 4 });
    k.glass(new THREE.CylinderGeometry(r + 0.45, r + 0.45, 0.42, 32, 1, true), [0, y + 0.37, 0], GLASS_TINT.ICE, 'near');
    if (f % 3 === 1) k.glow(new THREE.TorusGeometry(r + 0.47, 0.045, 6, 36), [0, y + 0.04, 0, Math.PI / 2, 0, 0], GLOW.WARM);
    for (let p = 0; p < 3; p++) {
      const a = f * 1.2 + p * 2.1;
      tree(k, Math.cos(a) * (r + 0.1), y + 0.18, Math.sin(a) * (r + 0.1), 0.52, f + p);
    }
  }
  k.glass(new THREE.SphereGeometry(2.4, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), [0, 29.0, 0], GLASS_TINT.ICE);
  k.glow(new THREE.TorusGeometry(2.4, 0.07, 6, 32), [0, 29.02, 0, Math.PI / 2, 0, 0], GLOW.WARM);
  tree(k, 0, 28.9, 0, 1.0, 0);
  beacons.push({ p: [0, 31.6, 0], t: 'red' });
  return { ...k.build(), beacons, top: 31, foot: [12.4, 12.4] };
}

// ------------------------------------------------------------------ 7. 星帆旅宿塔 Curved-sail sanctuary hotel
function buildStarSailHotel() {
  const k = new KitBuilder(); const beacons = [];
  k.clad(createCrispSlab(13.6, 1.0, 11.2, 0.65, 0.05), [0, 0, 0], CLAD.CHAMPAGNE);
  colonnade(k, 10.8, 8.4, 2.6, 0.98, GLASS_TINT.GOLD);
  const sail = new THREE.Shape();
  sail.moveTo(-4.2, 0); sail.quadraticCurveTo(-5.8, 16.5, -0.75, 35.0); sail.lineTo(1.55, 35.0); sail.quadraticCurveTo(3.2, 18.0, 2.8, 0); sail.closePath();
  const body = new THREE.ExtrudeGeometry(sail, { depth: 5.8, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.08, bevelSegments: 2, curveSegments: 32 });
  body.translate(0, 3.4, -2.9);
  k.clad(body, null, CLAD.SNOW);
  const gs = new THREE.Shape();
  gs.moveTo(-3.9, 0.8); gs.quadraticCurveTo(-5.65, 16.5, -0.68, 33.8); gs.lineTo(0.45, 33.8); gs.quadraticCurveTo(-3.1, 16.5, -2.15, 0.8); gs.closePath();
  const gl = new THREE.ExtrudeGeometry(gs, { depth: 6.0, bevelEnabled: false, curveSegments: 28 });
  gl.translate(-0.18, 3.4, -3.0);
  k.facade(gl, null, { tint: GLASS_TINT.SKY, floorH: 1.7, bayW: 1.0, yOff: 3.4, mode: 0, style: 4 });
  for (let q = 0; q < 9; q++) {
    const y = 6.2 + q * 3.6, t = q / 9;
    const x = -4.5 + t * 2.5 - Math.sin(t * Math.PI) * 0.82;
    k.clad(new THREE.BoxGeometry(0.18, 0.18, 6.2), [x, y, 0], CLAD.TITANIUM);
    if (q % 2 === 0) k.glow(new THREE.BoxGeometry(0.08, 0.08, 6.25), [x - 0.08, y, 0], GLOW.CYAN);
  }
  k.clad(new THREE.BoxGeometry(3.8, 0.28, 1.5), [-2.6, 33.0, 0], CLAD.TITANIUM);
  k.clad(new THREE.CylinderGeometry(2.3, 1.95, 0.26, 32), [-4.4, 33.2, 0], CLAD.SNOW);
  k.glow(new THREE.TorusGeometry(2.12, 0.075, 6, 36), [-4.4, 33.34, 0, Math.PI / 2, 0, 0], GLOW.CYAN);
  k.glass(new THREE.CylinderGeometry(2.25, 2.25, 0.6, 32, 1, true), [-4.4, 33.66, 0], GLASS_TINT.ICE, 'near');
  k.clad(cylBase(0.05, 0.2, 9.2, 10), [0.6, 37.8, 0], CLAD.TITANIUM, 'near');
  k.glow(new THREE.OctahedronGeometry(0.2, 0), [0.6, 47.1, 0], GLOW.PEARL);
  k.glow(new THREE.CylinderGeometry(0.1, 0.1, 32.0, 8), [2.86, 19.8, 0], GLOW.CYAN, 0.9);
  beacons.push({ p: [0.6, 47.3, 0], t: 'red' });
  tree(k, -5.6, 1.0, 4.6, 0.74, 5); tree(k, 5.6, 1.0, 4.6, 0.74, 0);
  return { ...k.build(), beacons, top: 47, foot: [13.6, 11.2] };
}

// ------------------------------------------------------------------ 8. 晶帆船塢工坊 Orbital drydock with an original crystal-sail liner
export function buildCrystalLinerKit(k, x, y, z, s = 1, lod = 'both') {
  // slender spindle hull, dorsal crystal sail, ring drive, bow lens — an original design
  const hp = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    const r = Math.sin(Math.pow(t, 0.75) * Math.PI) * 1.15 + 0.08;
    hp.push(V2(r * s, (-5.4 + t * 10.8) * s));
  }
  const hull = new THREE.LatheGeometry(hp, 18);
  k.clad(hull, [x, y, z, Math.PI / 2, 0, 0], CLAD.HULL, lod);
  const fin = new THREE.Shape();
  fin.moveTo(-3.6 * s, 0); fin.quadraticCurveTo(-1.2 * s, 2.6 * s, 2.4 * s, 3.1 * s); fin.lineTo(1.6 * s, 0.2 * s); fin.closePath();
  const fg = new THREE.ExtrudeGeometry(fin, { depth: 0.12 * s, bevelEnabled: false, curveSegments: 10 });
  fg.translate(0, 0, -0.06 * s);
  k.glass(fg, [x, y + 0.7 * s, z, 0, -Math.PI / 2, 0], GLASS_TINT.ICE, lod);
  k.glow(new THREE.BoxGeometry(0.05 * s, 0.05 * s, 5.6 * s), [x, y + 0.75 * s, z - 0.6 * s, 0.45, 0, 0], GLOW.CYAN, 1, lod);
  for (const sd of [-1, 1]) {
    const vg = fg.clone();
    k.glass(vg, [x + sd * 0.4 * s, y - 0.5 * s, z + 0.6 * s, Math.PI, -Math.PI / 2, sd * 0.5], GLASS_TINT.ICE, lod === 'both' ? 'near' : lod);
  }
  k.clad(new THREE.TorusGeometry(1.35 * s, 0.16 * s, 8, 28), [x, y, z - 5.0 * s], CLAD.TITANIUM, lod);
  k.glow(new THREE.TorusGeometry(1.35 * s, 0.07 * s, 6, 28), [x, y, z - 5.24 * s], GLOW.ICE, 1.2, lod);
  k.glow(new THREE.CircleGeometry(0.9 * s, 6), [x, y, z - 5.3 * s, 0, Math.PI, 0], GLOW.CYAN, 1.4, lod);
  k.glow(new THREE.IcosahedronGeometry(0.32 * s, 0), [x, y, z + 5.45 * s], GLOW.PEARL, 1, lod);
  for (const sd of [-1, 1]) k.glow(new THREE.BoxGeometry(0.04 * s, 0.1 * s, 6.5 * s), [x + sd * 0.98 * s, y + 0.1 * s, z + 0.2 * s], GLOW.WARM, 1, lod === 'both' ? 'near' : lod);
}
function buildStarshipDrydock() {
  const k = new KitBuilder(); const beacons = [];
  k.clad(createCrispSlab(15.8, 0.85, 12.8, 0.35, 0.04), [0, 0, 0], CLAD.STONE);
  for (let q = -2; q <= 2; q++) {
    const z = q * 2.65;
    k.clad(boxBase(0.54, 11.2, 0.54), [-6.3, 0.85, z], CLAD.TITANIUM);
    k.clad(boxBase(0.54, 11.2, 0.54), [6.3, 0.85, z], CLAD.TITANIUM);
    k.clad(new THREE.BoxGeometry(13.2, 0.58, 0.54), [0, 12.0, z], CLAD.TITANIUM);
    k.glow(new THREE.BoxGeometry(12.2, 0.09, 0.12), [0, 11.68, z], GLOW.CYAN);
    // diagonal bracing
    for (const sd of [-1, 1]) k.clad(new THREE.BoxGeometry(0.16, 5.6, 0.16), [sd * 6.3, 6.2, z + 1.3, 0.45, 0, 0], CLAD.TITANIUM, 'near');
  }
  k.glass(new THREE.BoxGeometry(12.2, 0.12, 11.2), [0, 12.35, 0], GLASS_TINT.ICE);
  // gantry cranes + work platforms
  for (const sd of [-1, 1]) {
    k.clad(new THREE.BoxGeometry(0.4, 0.4, 11.0), [sd * 3.2, 11.3, 0], CLAD.GOLD, 'near');
    k.clad(boxBase(0.18, 3.6, 0.18), [sd * 3.2, 7.7, 1.2], CLAD.TITANIUM, 'near');
    k.clad(new THREE.BoxGeometry(3.0, 0.1, 1.2), [sd * 4.2, 4.6, 0], CLAD.GRAPHITE, 'near');
    k.glow(new THREE.BoxGeometry(3.0, 0.03, 0.04), [sd * 4.2, 4.66, 0.6], GLOW.AMBER, 1, 'near');
  }
  buildCrystalLinerKit(k, 0, 5.6, 0, 0.95, 'both');
  k.facade(boxBase(3.2, 3.0, 2.6), [-5.4, 0.85, 4.6], { tint: GLASS_TINT.SILVER, floorH: 1.5, bayW: 0.9, yOff: 0.85, mode: 0, style: 1 });
  beacons.push({ p: [-6.3, 12.6, -5.3], t: 'red' }, { p: [6.3, 12.6, 5.3], t: 'red' });
  return { ...k.build(), beacons, top: 13, foot: [15.8, 12.8] };
}

// ------------------------------------------------------------------ 9A. 水岸柔光階梯公寓 A — terraced L residences
function buildLuxuryMidriseA() {
  const k = new KitBuilder(); const beacons = [];
  k.clad(createCrispSlab(11.0, 0.7, 9.8, 0.35, 0.04), [0, 0, 0], CLAD.CHAMPAGNE);
  colonnade(k, 9.8, 8.6, 2.4, 0.68, GLASS_TINT.GOLD);
  const tiers = [
    { floors: 6, w: 9.5, d: 8.3, cutW: 3.4, cutD: 3.2, y0: 3.3, ox: 0, oz: 0 },
    { floors: 5, w: 6.4, d: 7.4, cutW: 1.6, cutD: 2.2, y0: 12.6, ox: -1.45, oz: -0.35 },
  ];
  const fh = 1.55;
  for (const t of tiers) {
    for (let f = 0; f < t.floors; f++) {
      const y = t.y0 + f * fh;
      k.facade(createLShapeSlab(t.w - 0.55, fh, t.d - 0.55, t.cutW, t.cutD, 0.02), [t.ox, y, t.oz], { tint: GLASS_TINT.SKY, floorH: fh, bayW: 1.15, yOff: t.y0, mode: 0, style: 4 });
      k.clad(createLShapeSlab(t.w + 0.36, 0.14, t.d + 0.36, Math.max(0.35, t.cutW - 0.36), Math.max(0.35, t.cutD - 0.36), 0.02), [t.ox, y + fh - 0.08, t.oz], CLAD.SNOW);
      k.glass(createLShapeSlab(t.w + 0.3, 0.42, t.d + 0.3, Math.max(0.35, t.cutW - 0.3), Math.max(0.35, t.cutD - 0.3), 0.0), [t.ox, y + fh + 0.06, t.oz], GLASS_TINT.ICE, 'near');
      // planters on terraces
      if (f % 2 === 0) k.foliage(boxBase(t.w * 0.5, 0.25, 0.3), [t.ox - t.w * 0.2, y + fh + 0.06, t.oz - t.d * 0.5 - 0.02], LEAF[(f + 1) % 5], 'near');
    }
  }
  pool(k, 2.8, 3.8, 2.8, 12.6, -1.1);
  k.glow(createLShapeSlab(6.5, 0.16, 7.5, 1.5, 2.1, 0.02), [-1.45, 20.36, -0.35], GLOW.CYAN);
  skyLounge(k, beacons, -1.7, 20.52, -1.5, 2.3, 1.8, 3.4);
  tree(k, 2.8, 12.68, 2.2, 0.66, 1); tree(k, -2.3, 20.55, 1.8, 0.6, 0); tree(k, 3.9, 0.7, 3.6, 0.72, 5); tree(k, -3.9, 0.7, 3.6, 0.7, 2);
  return { ...k.build(), beacons, top: 26, foot: [11, 9.8] };
}

// ------------------------------------------------------------------ 9B. 水岸柔光階梯公寓 B — louvred garden apartments
function buildLuxuryMidriseB() {
  const k = new KitBuilder(); const beacons = [];
  k.clad(createCrispSlab(11.0, 0.72, 10.0, 0.38, 0.04), [0, 0, 0], CLAD.CHAMPAGNE);
  colonnade(k, 9.8, 8.4, 2.35, 0.7, GLASS_TINT.GOLD);
  for (let f = 0; f < 10; f++) {
    const y = 3.2 + f * 1.58;
    const sh = f >= 6 ? 0.76 : 1;
    const w = 9.4 * sh, d = 7.8 * sh;
    k.facade(createCrispSlab(w - 0.45, 1.54, d - 0.45, 0.28, 0.02), [0, y, 0], { tint: GLASS_TINT.EMERALD, floorH: 1.58, bayW: 1.2, yOff: 3.2, mode: 0, style: f < 6 ? 2 : 0 });
    k.clad(createCrispSlab(w + 0.4, 0.14, d + 0.4, 0.34, 0.02), [0, y + 1.48, 0], CLAD.SNOW);
    if (f < 6) {
      const fin = boxBase(0.09, 1.5, 0.38);
      for (const fx of [-3.9, -3.0, -2.1, -1.2, 1.2, 2.1, 3.0, 3.9]) {
        k.clad(fin, [fx, y, d * 0.5 + 0.05], CLAD.TIMBER, 'near');
        k.clad(fin, [fx, y, -d * 0.5 - 0.05], CLAD.TIMBER, 'near');
      }
      k.foliage(boxBase(w * 0.8, 0.22, 0.28), [0, y + 1.6, d * 0.5 + 0.1], LEAF[(f * 3) % 6], 'near');
    }
    if (f === 5 || f === 9) {
      k.glow(new THREE.BoxGeometry(w + 0.42, 0.06, 0.08), [0, y + 1.46, d * 0.5 + 0.21], GLOW.WARM);
      k.glow(new THREE.BoxGeometry(w + 0.42, 0.06, 0.08), [0, y + 1.46, -d * 0.5 - 0.21], GLOW.WARM);
    }
  }
  skyLounge(k, beacons, 1.1, 19.05, 0.9, 2.2, 1.6, 2.8);
  tree(k, -2.2, 19.05, -1.2, 0.66, 0); tree(k, -2.6, 19.05, 1.4, 0.55, 6);
  return { ...k.build(), beacons, top: 24, foot: [11, 10] };
}

// ------------------------------------------------------------------ 10. 星光生態穹頂 Botanical conservatory plaza
function buildBioDomePlaza() {
  const k = new KitBuilder(); const beacons = [];
  k.clad(createCrispSlab(14.0, 0.65, 11.6, 0.85, 0.04), [0, 0, 0], CLAD.STONE);
  k.water(new THREE.CylinderGeometry(4.6, 4.75, 0.18, 48), [0, 0.65, 0]);
  k.glass(new THREE.SphereGeometry(3.9, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.52), [0, 0.72, 0], GLASS_TINT.ICE);
  for (let q = 0; q < 8; q++) k.clad(new THREE.TorusGeometry(3.92, 0.055, 6, 32, Math.PI), [0, 0.72, 0, 0, (q / 8) * Math.PI, 0], CLAD.SNOW);
  for (const yy of [1.6, 2.8]) k.clad(new THREE.TorusGeometry(Math.sqrt(3.92 * 3.92 - (yy - 0.72) ** 2), 0.04, 5, 48), [0, yy, 0, Math.PI / 2, 0, 0], CLAD.SNOW, 'near');
  k.glow(new THREE.TorusGeometry(3.95, 0.1, 8, 48), [0, 0.78, 0, Math.PI / 2, 0, 0], GLOW.CYAN);
  k.glow(new THREE.IcosahedronGeometry(0.62, 1), [0, 3.2, 0], GLOW.WARM, 0.9);
  tree(k, 0, 0.72, 0, 1.3, 0);
  tree(k, 1.6, 0.72, 1.2, 0.7, 5); tree(k, -1.5, 0.72, -1.3, 0.75, 8);
  for (const [tx, tz, tone] of [[-5.3, -3.9, 0], [5.3, -3.9, 1], [-5.3, 3.9, 2], [5.3, 3.9, 5], [-5.8, 0, 6], [5.8, 0, 3]]) tree(k, tx, 0.65, tz, 0.92, tone);
  // pergola kiosks
  for (const sx of [-1, 1]) {
    k.facade(boxBase(2.2, 2.4, 1.6), [sx * 5.2, 0.65, -0.1], { tint: GLASS_TINT.GOLD, floorH: 2.4, bayW: 0.7, yOff: 0.65, mode: 0, style: 7 }, 'near');
    k.clad(createCrispSlab(2.8, 0.14, 2.2, 0.2, 0.02), [sx * 5.2, 3.05, -0.1], CLAD.SNOW, 'near');
  }
  beacons.push({ p: [0, 4.9, 0], t: 'white' });
  return { ...k.build(), beacons, top: 8, foot: [14, 11.6] };
}

// ------------------------------------------------------------------ 11. 水晶方尖碑 Faceted crystal obelisk (new)
function buildCrystalObelisk() {
  const k = new KitBuilder(); const beacons = [];
  k.clad(new THREE.CylinderGeometry(7.4, 7.6, 0.8, 6), [0, 0.4, 0], CLAD.STONE);
  k.water(new THREE.RingGeometry(5.6, 7.0, 6, 1).rotateX(-Math.PI / 2), [0, 0.84, 0], 'both');
  const H = 46;
  const pts = [V2(5.0, 0.8), V2(5.2, 6), V2(4.6, 18), V2(3.6, 30), V2(2.2, 40), V2(0.9, H)];
  k.facade(flat(new THREE.LatheGeometry(pts, 6)), [0, 0, 0, 0, Math.PI / 6, 0], { tint: GLASS_TINT.ICE, floorH: 1.7, bayW: 1.2, yOff: 0.8, mode: 0, style: 5 });
  // luminous edge ribs along the six arrises
  for (let e = 0; e < 6; e++) {
    const a = (e / 6) * Math.PI * 2 + Math.PI / 6;
    const cp = pts.map((p) => new THREE.Vector3(Math.cos(a) * (p.x + 0.06), p.y, -Math.sin(a) * (p.x + 0.06)));
    const c = new THREE.CatmullRomCurve3(cp, false, 'catmullrom', 0.1);
    k.glow(new THREE.TubeGeometry(c, 24, 0.07, 4, false), null, GLOW.ICE, 1.1);
  }
  for (const yy of [12, 24, 34]) {
    const t = yy / H; const r = 5.0 * (1 - t * 0.78) + 0.3;
    k.clad(new THREE.TorusGeometry(r, 0.12, 6, 6), [0, yy, 0, Math.PI / 2, 0, Math.PI / 6], CLAD.TITANIUM);
  }
  k.glass(new THREE.ConeGeometry(0.95, 4.0, 6), [0, H + 2.0, 0], GLASS_TINT.ICE);
  k.glow(new THREE.OctahedronGeometry(0.45, 0), [0, H + 1.2, 0], GLOW.PEARL, 1.4);
  beacons.push({ p: [0, H + 4.2, 0], t: 'white' });
  for (let q = 0; q < 6; q++) { const a = q * Math.PI / 3; tree(k, Math.cos(a) * 6.3, 0.8, Math.sin(a) * 6.3, 0.7, q + 3); }
  return { ...k.build(), beacons, top: H + 4, foot: [15, 15] };
}

// ------------------------------------------------------------------ 12. 環冠塔 Halo-crown tower (new)
function buildRingTower() {
  const k = new KitBuilder(); const beacons = [];
  k.clad(createCrispSlab(12.4, 0.8, 12.4, 1.2, 0.05), [0, 0, 0], CLAD.CHAMPAGNE);
  k.facade(cylBase(5.4, 5.6, 3.2, 40), [0, 0.8, 0], { tint: GLASS_TINT.GOLD, floorH: 3.2, bayW: 1.6, yOff: 0.8, mode: 1, style: 0 });
  k.clad(createCrispEllipseSlab(5.9, 0.24, 5.9, 0.03, 40), [0, 4.0, 0], CLAD.SNOW);
  const H = 31;
  k.facade(cylBase(3.6, 3.9, H, 40, true), [0, 4.2, 0], { tint: GLASS_TINT.SILVER, floorH: 1.65, bayW: 1.15, yOff: 4.2, mode: 1, style: 6 });
  for (let f = 1; f < 19; f++) {
    const y = 4.2 + f * 1.65;
    const r = 3.9 - (f / 19) * 0.3;
    if (f % 3 === 0) k.clad(new THREE.TorusGeometry(r + 0.18, 0.1, 5, 40), [0, y, 0, Math.PI / 2, 0, 0], CLAD.SNOW);
    if (f % 6 === 0) k.glow(new THREE.TorusGeometry(r + 0.32, 0.04, 5, 40), [0, y - 0.1, 0, Math.PI / 2, 0, 0], GLOW.CYAN, 1, 'near');
  }
  k.clad(createCrispEllipseSlab(4.4, 0.3, 4.4, 0.04, 40), [0, H + 4.2, 0], CLAD.SNOW);
  // floating halo rings
  for (const [y, r, tilt] of [[H + 6.2, 5.6, 0.08], [H + 8.6, 4.4, -0.12], [H + 10.6, 3.0, 0.18]]) {
    k.clad(new THREE.TorusGeometry(r, 0.22, 8, 56), [0, y, 0, Math.PI / 2 + tilt, 0, 0], CLAD.SNOW);
    k.glow(new THREE.TorusGeometry(r, 0.09, 6, 56), [0, y - 0.18, 0, Math.PI / 2 + tilt, 0, 0], GLOW.ICE);
  }
  k.clad(cylBase(0.18, 0.3, 7.0, 8), [0, H + 4.5, 0], CLAD.TITANIUM);
  k.glow(new THREE.OctahedronGeometry(0.3, 0), [0, H + 11.8, 0], GLOW.PEARL);
  tree(k, 1.6, H + 4.5, 1.2, 0.7, 5); tree(k, -1.7, H + 4.5, -0.8, 0.72, 1);
  beacons.push({ p: [0, H + 12.1, 0], t: 'red' });
  for (const [x, z] of [[-5.4, 5.4], [5.4, 5.4], [-5.4, -5.4], [5.4, -5.4]]) tree(k, x, 0.8, z, 0.76, Math.abs(x + z) | 0);
  return { ...k.build(), beacons, top: H + 12, foot: [12.4, 12.4] };
}

export function buildAllHeroArchetypes() {
  return {
    twistedTwins: buildTwistedTwins(),
    forestCanopy: buildForestCanopy(),
    helicalSpire: buildHelicalSpire(),
    sailMall: buildSailMall(),
    atriumCube: buildAtriumCube(),
    megaTimber: buildMegaTimber(),
    starSailHotel: buildStarSailHotel(),
    starshipDrydock: buildStarshipDrydock(),
    luxuryMidriseA: buildLuxuryMidriseA(),
    luxuryMidriseB: buildLuxuryMidriseB(),
    bioDomePlaza: buildBioDomePlaza(),
    crystalObelisk: buildCrystalObelisk(),
    ringTower: buildRingTower(),
  };
}
export { mergeSimple };
