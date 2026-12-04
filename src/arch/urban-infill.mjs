import * as THREE from '../../vendor/three.module.js';
import { createArchetypeBuilder } from '../core/geo-utils.mjs';

const box = new THREE.BoxGeometry();
const post = new THREE.CylinderGeometry(0.5, 0.5, 1, 6);
const crown = new THREE.IcosahedronGeometry(1, 0);
const tau = Math.PI * 2;
const cycle = (t) => THREE.MathUtils.euclideanModulo(t + Math.PI, tau) - Math.PI;

// Street frontage, cross-section, floor heights and silhouette are independent per type.
const catalog = {
  gallery:     { width: 6.0, depth: 7.8, levels: [3, 3], setback: 0.77, offset: 0, style: 'terrace' },
  townhouses:  { width: 5.1, depth: 7.7, levels: [3, 2], setback: 0.72, offset: -0.8, style: 'terrace' },
  orchard:     { width: 6.7, depth: 8.9, levels: [4, 3], setback: 0.66, offset: 0.7, style: 'garden' },
  galleryWing: { width: 4.8, depth: 6.2, levels: [2], setback: 1, offset: 0, style: 'arcade' },
  duplex:      { width: 6.7, depth: 7.3, levels: [2, 5, 3], setback: 0.81, offset: -0.62, style: 'terrace' },
  studio:      { width: 6.0, depth: 6.8, levels: [6, 4], setback: 0.80, offset: 0.43, style: 'screen' },
  conservatory:{ width: 5.4, depth: 8.2, levels: [2, 2], setback: 0.70, offset: 0.2, style: 'garden' },
  belvedere:   { width: 4.4, depth: 6.4, levels: [2, 1], setback: 0.66, offset: 0, style: 'arcade' },
  observatory: { width: 5.9, depth: 8.6, levels: [4, 5, 2], setback: 0.72, offset: 0.1, style: 'screen' },
};

function facade(b, w, d, h, x, y, phase) {
  const g = new THREE.BoxGeometry(w, h, d);
  const normal = g.attributes.normal;
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const span = Math.abs(normal.getX(i)) > 0.5 ? d : w;
    uv.setXY(i, uv.getX(i) * Math.max(2, Math.round(span / 1.45)) / 8 + phase / 8, uv.getY(i) * h / (1.64 * 8) + phase / 16);
  }
  b.add('urbanGlass', g, x, y + h * 0.5, 0);
  g.dispose();
}

function addPlantedStrip(b, w, d, x, y, z, full) {
  b.add('urbanCeramic', box, x, y + 0.12, z, 0, 0, 0, w, 0.25, d);
  b.add('foliageEmerald', box, x, y + 0.29, z, 0, 0, 0, w * 0.92, 0.23, d * 0.78);
  if (!full) return;
  for (let p = 0; p < 3; p++) {
    const c = x + (p - 1) * w * 0.28;
    b.add('warmTimber', post, c, y + 0.75, z, 0, 0, 0, 0.10, 1.02, 0.10);
    b.add(p % 2 ? 'foliageEmerald' : 'foliageSage', crown, c, y + 1.33, z, 0.1, 0.8 * p, 0, 0.49, 0.63, 0.52);
  }
}

function structuralKit(spec, close) {
  const b = createArchetypeBuilder();
  const { width: w, depth: d, offset, setback, style } = spec;
  b.add('champagneStone', box, 0, 0.14, 0, 0, 0, 0, w + 0.43, 0.29, d + 0.35);
  const entranceHeight = 2.12;
  facade(b, w * 0.90, d - 0.72, entranceHeight, 0, 0.24, 2);
  b.add('urbanCeramic', box, 0, 2.5, 0, 0, 0, 0, w + 0.23, 0.30, d + 0.24);
  b.add('warmTimber', box, 0, 2.39, d * 0.47, 0, 0, 0, w * 0.84, 0.17, 0.47);
  b.add('signalAmber', box, 0, 2.31, d * 0.48, 0, 0, 0, w * 0.69, 0.054, 0.21);
  if (close) {
    b.add('windowDark', box, 0, 0.98, d * 0.50 - 0.2, 0, 0, 0, 1.54, 1.8, 0.17);
    b.add('bronzeSeal', box, 0, 1.0, d * 0.51 - 0.21, 0, 0, 0, 0.08, 1.72, 0.13);
    for (const z of [-d * 0.43, d * 0.43]) {
      for (let i = 0; i < 4; i++) {
        b.add(i % 3 === 0 ? 'anodizedBlue' : 'urbanCeramic', post, (i / 3 - 0.5) * w * 0.91, 1.31, z, 0, 0, 0, 0.20, 2.13, 0.20);
      }
    }
  }
  let y = 2.53, bw = w, bd = d;
  for (const [tier, floors] of spec.levels.entries()) {
    bw = w * setback ** tier;
    bd = d * (0.93 ** tier);
    const x = offset * tier;
    const h = 1.64 * floors;
    facade(b, bw - 0.23, bd - 0.24, h, x, y, tier * 3 + floors);
    b.add('urbanCeramic', box, x, y + h - 0.09, 0, 0, 0, 0, bw + 0.22, 0.24, bd + 0.20);
    b.add('anodizedBlue', box, x, y + h + 0.095, 0, 0, 0, 0, bw * 0.90, 0.14, bd * 0.94);
    if (style === 'garden' || style === 'arcade') addPlantedStrip(b, bw * 0.83, 0.76, x, y + h + 0.17, bd * 0.37, close);
    if (close) {
      const finKey = style === 'screen' ? 'bronzeSeal' : style === 'garden' ? 'warmTimber' : 'urbanCeramic';
      const divisions = Math.max(3, Math.round(bw / 1.45));
      for (const side of [-1, 1]) {
        for (let f = 1; f < floors; f++) {
          const floor = y + f * 1.64;
          b.add('urbanCeramic', box, x, floor, side * (bd * 0.5 - 0.05), 0, 0, 0, bw * 1.015, 0.096, 0.30);
          if (style === 'terrace' && f % 2 === 0) {
            b.add('anodizedBlue', box, x + bw * (side * 0.12), floor + 0.11, side * bd * 0.51, 0, 0, 0, bw * 0.65, 0.14, 0.91);
            b.add('urbanCeramic', box, x + bw * (side * 0.12), floor + 0.41, side * (bd * 0.51 + 0.43), 0, 0, 0, bw * 0.65, 0.09, 0.10);
          }
        }
        for (let i = 0; i <= divisions; i++) {
          const fx = x + (i / divisions - 0.5) * (bw - 0.30);
          b.add(finKey, box, fx, y + h * 0.51, side * bd * 0.49, 0, side * 0.12, 0, 0.10, h * 0.95, style === 'screen' ? 0.45 : 0.18);
        }
      }
    }
    y += h;
  }
  const roofX = offset * (spec.levels.length - 1);
  if (style === 'screen') {
    b.add('anodizedBlue', box, roofX, y + 0.48, 0, 0, 0, 0, bw * 0.48, 0.94, bd * 0.40);
    b.add('solarCell', box, roofX, y + 0.77, -bd * 0.14, 0.28, 0, 0, bw * 0.66, 0.13, bd * 0.65);
    b.add('signalIce', box, roofX, y + 0.31, bd * 0.40, 0, 0, 0, bw * 0.47, 0.13, 0.15);
  } else {
    b.add('urbanCeramic', box, roofX - bw * 0.16, y + 0.56, -bd * 0.11, 0, 0, 0, bw * 0.43, 0.90, bd * 0.40);
    b.add('windowDark', box, roofX - bw * 0.16, y + 0.65, bd * 0.11, 0, 0, 0, bw * 0.34, 0.63, 0.19);
    if (close) {
      b.add('hullLouvers', box, roofX + bw * 0.19, y + 0.37, -bd * 0.15, 0, 0.15, 0, bw * 0.26, 0.52, bd * 0.30);
      addPlantedStrip(b, bw * 0.68, 0.86, roofX, y + 0.15, bd * 0.33, true);
    }
  }
  return b.build();
}

export function buildInfillKits() {
  return Object.fromEntries(Object.entries(catalog).map(([key, data]) => [
    key, { near: structuralKit(data, true), far: structuralKit(data, false) },
  ]));
}

export function placeInfill(configs, plots, push, intersectsOtherDeck) {
  const rows = [
    [[14.1, ['galleryWing', 'belvedere', 'townhouses']], [28.4, ['gallery', 'orchard', 'studio', 'duplex']], [39.9, ['observatory', 'studio', 'belvedere', 'conservatory']], [20.9, ['townhouses', 'belvedere', 'galleryWing']], [34.1, ['belvedere', 'galleryWing', 'townhouses']]],
    [[11.4, ['galleryWing', 'townhouses', 'belvedere']], [26.9, ['studio', 'gallery', 'duplex', 'conservatory']], [18.9, ['townhouses', 'belvedere', 'galleryWing']]],
    [[10.7, ['belvedere', 'conservatory', 'galleryWing']], [22.4, ['orchard', 'gallery', 'conservatory', 'townhouses']], [16.1, ['galleryWing', 'belvedere', 'conservatory']]],
  ];
  for (const cfg of configs) {
    const slots = cfg.id === 0 ? 132 : cfg.id === 1 ? 127 : 121;
    for (const [row, [offset, palette]] of rows[cfg.id].entries()) {
      for (const side of [-1, 1]) {
        for (let i = 0; i < slots; i++) {
          const seed = i * 79 + row * 317 + cfg.id * 443 + (side > 0 ? 165 : 0);
          if ((i + row * 3) % 12 === 0) continue;
          const th = (i + row * 0.38 + (side > 0 ? 0.29 : 0) + Math.sin(seed * 2.9) * 0.17) * tau / slots;
          if (Math.abs(cycle(th)) < 0.085 || Math.abs(cycle(th - Math.PI)) < 0.105) continue;
          const type = palette[(i * 11 + Math.floor(i / 3) + row * 2 + cfg.id + (side > 0 ? 2 : 0)) % palette.length];
          const data = catalog[type];
          const scale = 0.84 + (seed % 11) * 0.028;
          const u = side * (offset + Math.sin(seed * 1.1) * 0.42);
          const wx = (data.width * 0.5 + 0.65) * scale, wz = (data.depth * 0.5 + 0.64) * scale;
          if (Math.abs(u) + wx > cfg.width * 0.5 - 0.56) continue;
          if (intersectsOtherDeck(cfg.id, th, u, wx, wz)) continue;
          const blocked = plots[cfg.id].some((p) => {
            if (Math.abs(u - p.u) >= wx + p.halfX + 0.80) return false;
            return Math.abs(cycle(p.theta - th)) * cfg.radius < wz + p.halfZ + 1.03;
          });
          if (blocked) continue;
          push(type, cfg.id, th, u, side > 0 ? Math.PI : 0, scale, seed);
        }
      }
    }
  }
}
