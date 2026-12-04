import * as THREE from '../../vendor/three.module.js';
import { createArchetypeBuilder, mergeGeometries } from '../core/geo-utils.mjs';

const box = new THREE.BoxGeometry();
const tau = Math.PI * 2;
const xz = Math.PI * 0.5;
const extents = {
  twistedTwins: [13.8, 10.6], forestCanopy: [12.3, 12.1], helicalSpire: [12.8, 12.8],
  sailMall: [14.8, 11.2], atriumCube: [13.4, 13.4], megaTimber: [12.0, 12.0],
  starSailHotel: [13.4, 10.9], starshipDrydock: [15.3, 12.5], luxuryMidriseA: [10.7, 9.5],
  luxuryMidriseB: [10.7, 9.7], bioDomePlaza: [13.7, 11.3],
};

const block = (b, key, x, y, z, w, h, d, ry = 0, rz = 0) =>
  b.add(key, box, x, y, z, 0, ry, rz, w, h, d);

function circular(b, key, r, y, count, w, h, d, ox = 0, oz = 0) {
  for (let i = 0; i < count; i++) {
    const a = (i + 0.5) * tau / count;
    block(b, key, ox + r * Math.cos(a), y, oz + r * Math.sin(a), w, h, d, -a);
  }
}

function fineDetail(type) {
  const b = createArchetypeBuilder();
  const [w, d] = extents[type];
  for (const side of [-1, 1]) {
    block(b, 'anodizedBlue', w * side * 0.47, 0.47, 0, 0.20, 0.12, d * 0.64);
    block(b, 'signalAmber', w * side * 0.49, 0.53, d * 0.26, 0.11, 0.08, d * 0.13);
    block(b, 'urbanCeramic', w * side * 0.30, 0.92, d * 0.48, w * 0.18, 0.42, 0.62);
    block(b, 'foliageSage', w * side * 0.30, 1.15, d * 0.48, w * 0.16, 0.23, 0.49);
  }
  for (let i = -2; i <= 2; i++) {
    block(b, 'urbanCeramic', i * w * 0.12, 0.65, d * 0.49, w * 0.078, 0.072, 0.72);
  }

  switch (type) {
    case 'twistedTwins':
      for (const side of [-1, 1]) {
        block(b, 'anodizedBlue', 0, 22.08, side * 1.11, 6.25, 0.18, 0.14);
        for (let i = -4; i <= 4; i++) block(b, 'urbanCeramic', i * 0.64, 23.22, side * 1.06, 0.12, 2.47, 0.14);
      }
      break;
    case 'forestCanopy':
      for (const side of [-1, 1]) {
        circular(b, 'urbanCeramic', 3.9, 26.59, 16, 0.11, 0.71, 0.12, side * 6.5);
        circular(b, 'signalAmber', 3.89, 25.96, 12, 0.14, 0.12, 0.47, side * 6.5);
      }
      circular(b, 'urbanCeramic', 5.01, 29.36, 20, 0.13, 0.75, 0.13);
      break;
    case 'helicalSpire':
      for (const [y, r] of [[3.6, 5.15], [8.7, 4.24], [14.1, 3.38], [19.4, 2.62]]) {
        circular(b, 'bronzeSeal', r, y, 12, 0.42, 0.55, 0.27);
      }
      break;
    case 'sailMall':
      for (const side of [-1, 1]) {
        for (let i = -4; i <= 4; i++) {
          block(b, i % 3 === 0 ? 'signalAmber' : 'urbanCeramic', i * 1.45, 2.75, side * 4.37, 0.27, 0.33, 0.29);
          block(b, 'bronzeSeal', i * 1.45, 1.46, side * 4.38, 0.11, 2.32, 0.16);
        }
      }
      break;
    case 'atriumCube':
      for (const side of [-1, 1]) {
        for (let i = -2; i <= 2; i++) {
          block(b, 'anodizedBlue', i * 1.98, 2.78, side * 4.40, 0.12, 3.40, 0.20);
          block(b, 'urbanCeramic', side * 4.40, 2.78, i * 1.98, 0.20, 3.40, 0.12);
        }
      }
      break;
    case 'megaTimber':
      for (let i = 0; i < 11; i++) {
        const r = 4.55 * (1 - i / 11 * 0.44) + 0.38;
        circular(b, 'warmTimber', r, 3.13 + i * 2.35, 16, 0.10, 0.55, 0.12);
      }
      break;
    case 'starSailHotel':
      for (const side of [-1, 1]) {
        for (let f = 0; f < 10; f++) {
          const x = -3.63 + 0.30 * f, y = 4.45 + f * 2.66;
          block(b, 'windowDark', x, y, side * 2.98, 1.13, 0.30, 0.12, 0, -0.09);
          block(b, 'bronzeSeal', x, y - 0.20, side * 3.04, 1.28, 0.105, 0.14, 0, -0.09);
        }
      }
      break;
    case 'starshipDrydock':
      for (const z of [-5.04, 5.04]) {
        for (let i = -2; i <= 2; i++) {
          block(b, 'anodizedBlue', i * 2.3, 10.68, z, 2.93, 0.32, 0.31, 0, (i % 2 ? -1 : 1) * 0.40);
          block(b, 'signalAmber', i * 2.3, 0.98, z, 0.55, 0.16, 0.18);
        }
        block(b, 'safetyStripe', 0, 0.56, z, 11.8, 0.12, 0.45);
      }
      break;
    case 'luxuryMidriseA':
    case 'luxuryMidriseB':
      for (const side of [-1, 1]) {
        for (let i = -3; i <= 3; i++) block(b, 'warmTimber', i * 1.28, 1.38, d * side * 0.45, 0.17, 1.92, 0.24);
        block(b, 'anodizedBlue', side * w * 0.35, 0.91, d * 0.46, 0.64, 0.26, 0.43);
      }
      break;
    case 'bioDomePlaza':
      circular(b, 'urbanCeramic', 3.92, 0.92, 24, 0.19, 0.54, 0.23);
      circular(b, 'warmTimber', 4.42, 0.82, 8, 0.55, 0.24, 1.0);
      circular(b, 'signalIce', 3.90, 1.15, 12, 0.15, 0.09, 0.26);
      break;
  }
  return b.build();
}

function lowPolygon(type) {
  const b = createArchetypeBuilder();
  const [w, d] = extents[type];
  block(b, 'urbanCeramic', 0, 0.45, 0, w, 0.90, d);
  const tube = (mat, x, y, z, top, base, h, n = 9, ratio = 1) => {
    const g = new THREE.CylinderGeometry(top, base, h, n);
    b.add(mat, g, x, y, z, 0, 0, 0, 1, 1, ratio);
    g.dispose();
  };
  const glass = 'urbanGlass', trim = 'urbanCeramic', warm = 'champagneStone', blue = 'anodizedBlue';
  if (type === 'twistedTwins') {
    for (const [x, h] of [[-3.25, 32], [3.25, 27]]) {
      tube(glass, x, 3.8 + h / 2, 0, 1.50, 2.62, h, 8, 0.84);
      for (let k = 0; k < 4; k++) tube(trim, x, 6 + k * h / 4.2, 0, 2.68 - k * 0.25, 2.68 - k * 0.25, 0.22, 8, 0.84);
      tube(trim, x, h + 5.4, 0, 0.07, 0.26, 4.3, 5);
    }
    block(b, blue, 0, 23.05, 0, 6.8, 2.0, 2.0);
  } else if (type === 'forestCanopy') {
    tube(glass, 0, 14.4, 0, 2.50, 3.5, 24);
    for (const [x, y, r] of [[-6.5, 25.7, 4.0], [6.5, 25.7, 4.0], [0, 28.3, 5.1]]) {
      tube(trim, x, y, 0, r, r * 0.26, 2.1, 10);
      tube('foliageSage', x, y + 1.1, 0, r * 0.87, r * 0.87, 0.4, 9);
      tube(blue, x, y + 1.7, 0, r * 0.4, r * 0.42, 1.5, 7);
    }
  } else if (type === 'helicalSpire' || type === 'megaTimber') {
    const h = type === 'helicalSpire' ? 40 : 29, r = type === 'helicalSpire' ? 5.5 : 4.8;
    tube(glass, 0, h * 0.5 + 0.9, 0, 1.46, r, h, 10);
    for (let i = 0; i < 7; i++) {
      const rad = r * (1 - i * 0.094);
      tube(type === 'megaTimber' ? warm : trim, 0, 3.1 + i * h / 7.5, 0, rad + 0.46, rad + 0.42, 0.27, 9);
    }
    tube(trim, 0, h + 3.4, 0, 0.11, 0.35, type === 'helicalSpire' ? 11 : 4, 5);
  } else if (type === 'starSailHotel' || type === 'sailMall') {
    const hotel = type === 'starSailHotel';
    const shape = new THREE.Shape();
    const top = hotel ? 35 : 15;
    shape.moveTo(-w * 0.47, 0);
    shape.quadraticCurveTo(-w * 0.27, top * 0.71, w * 0.46, top);
    shape.quadraticCurveTo(w * 0.45, top * 0.37, w * 0.38, 0);
    shape.lineTo(-w * 0.47, 0);
    const g = new THREE.ExtrudeGeometry(shape, { depth: d * 0.56, bevelEnabled: false, curveSegments: 4 });
    b.add(trim, g, 0, 0.7, -d * 0.28);
    g.dispose();
    block(b, glass, -w * 0.10, top * 0.23, 0, w * 0.53, top * 0.35, d * 0.58);
    if (hotel) tube(trim, w * 0.39, 41.1, 0, 0.03, 0.20, 10.8, 5);
  } else if (type === 'atriumCube' || type.startsWith('luxury')) {
    const civic = type === 'atriumCube';
    const h = civic ? 19.5 : 14.4;
    block(b, glass, 0, h / 2 + 1.0, 0, w * (civic ? 0.76 : 0.88), h, d * 0.82);
    for (let i = 0; i < 5; i++) block(b, trim, 0, 3.3 + h * 0.18 * i, 0, w * (1 - i * 0.04), 0.25, d * (0.95 - i * 0.04));
    block(b, civic ? blue : glass, -w * 0.12, h + 1.5, 0, w * 0.63, 3.96, d * 0.67);
  } else if (type === 'bioDomePlaza') {
    const g = new THREE.SphereGeometry(3.9, 10, 5, 0, tau, 0, xz);
    b.add(glass, g, 0, 0.78, 0);
    g.dispose();
    tube('foliageSage', 0, 0.75, 0, 4.2, 4.4, 0.3, 10);
  } else {
    for (const x of [-w * 0.43, w * 0.43]) {
      for (const z of [-d * 0.43, d * 0.43]) block(b, trim, x, 5.96, z, 0.75, 11.04, 0.79);
    }
    block(b, blue, 0, 11.35, 0, w * 0.86, 0.54, d * 0.90);
    tube(trim, 0, 4.9, -0.7, 2.85, 3.65, 0.78, 9);
    block(b, 'signalIce', 0, 10.96, d * 0.44, w * 0.75, 0.14, 0.18);
  }
  return b.build();
}

export function makeLandmarkKits(landmarks) {
  const result = {};
  for (const [type, near] of Object.entries(landmarks)) {
    for (const [material, geo] of Object.entries(fineDetail(type))) {
      const original = near[material];
      if (original) {
        near[material] = mergeGeometries([original, geo]);
        original.dispose();
        geo.dispose();
      } else {
        near[material] = geo;
      }
    }
    result[type] = { near, far: lowPolygon(type) };
  }
  return result;
}
