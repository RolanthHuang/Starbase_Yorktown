import * as THREE from '../../vendor/three.module.js';
import { createPartBatch } from '../core/part-batch.mjs';

const tau = Math.PI * 2;
const yAxis = new THREE.Vector3(0, 1, 0);
const v = (x, y, z) => new THREE.Vector3(x, y, z);
const ceramics = [0xedf0ee, 0xc9d6db, 0xf3e6d2, 0x9db6c5, 0xdce6e4];

function promenade(base, detail, at, rotation, width, index) {
  for (const side of [-1, 1]) {
    const lip = side * width * 0.0375;
    const land = side * (width * 0.038 + 2.3);
    const tint = ceramics[index % ceramics.length];

    base.add('hullPorcelain', 'box', at(lip, 0.12, 0), 0.32, 0.32, 13.85, rotation, tint);
    base.add('signalAmber', 'box', at(lip * 0.99, 0.275, 0.9), 0.13, 0.06, 2.6, rotation);
    if (index % 2 === 0) {
      base.add('urbanCeramic', 'box', at(land, 0.29, 0), 2.7, 0.56, 6.5, rotation, tint);
      base.add('foliageEmerald', 'box', at(land, 0.62, 0), 2.32, 0.22, 6.02, rotation);
      for (const dz of [-1.9, 0.1, 2.0]) {
        const mold = 0.72 + ((index + 4 + dz) % 3) * 0.12;
        detail.add('charredTimber', 'round', at(land, 1.5, dz), 0.17, 1.9, 0.17, rotation);
        base.add(index % 3 ? 'foliageSage' : 'foliageTeal', 'pebble', at(land + side * 0.16, 2.5, dz), 2.1 * mold, 2.46 * mold, 2.2 * mold, rotation, tint);
        detail.add('foliageEmerald', 'pebble', at(land - side * 0.36, 2.15, dz + 0.17), 1.36, 1.11, 1.52, rotation);
      }
    } else {
      base.add('champagneStone', 'box', at(land, 0.18, 0), 2.45, 0.23, 3.75, rotation);
      detail.add('warmTimber', 'box', at(land - side * 0.55, 0.59, 0), 0.72, 0.17, 2.85, rotation);
      detail.add('anodizedBlue', 'box', at(land - side * 0.26, 0.45, 0.95), 0.64, 0.55, 0.20, rotation);
      detail.add('anodizedBlue', 'box', at(land - side * 0.26, 0.45, -0.95), 0.64, 0.55, 0.20, rotation);
    }
    if (index % 3 === 0) {
      detail.add('anodizedBlue', 'round', at(lip + side * 0.53, 0.68, 2.6), 0.13, 1.1, 0.13, rotation);
      detail.add('windowDark', 'box', at(lip + side * 0.53, 1.35, 2.6), 0.40, 0.38, 0.68, rotation);
      detail.add('signalAmber', 'box', at(lip + side * 0.53, 1.41, 2.6), 0.22, 0.10, 0.71, rotation);
    }
  }

  if (index % 6 === 2) {
    const crossing = width * 0.085 + 2.5;
    base.add('champagneStone', 'box', at(0, 0.29, 0), crossing * 1.6, 0.64, 2.8, rotation);
    for (const z of [-1.25, 1.25]) {
      detail.beam('anodizedBlue', at(-crossing * 0.76, 1.16, z), at(crossing * 0.76, 1.16, z), 0.12);
      for (let i = 0; i < 7; i++) {
        detail.add('hullPorcelain', 'box', at((i - 3) * crossing * 0.24, 0.86, z), 0.12, 0.69, 0.12, rotation);
      }
    }
    for (const side of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        detail.add('hullPorcelain', 'box', at(side * width * (0.082 + i * 0.023), 0.072, 0), width * 0.011, 0.032, 2.55, rotation);
      }
    }
  }
}

export function buildDeckInfrastructure(scene, mats, configs, frame) {
  const surface = createPartBatch();
  const underdeck = createPartBatch();
  const districts = [];
  let structuralBays = 0;
  for (const cfg of configs) {
    const slots = 96, step = tau / slots;
    const half = cfg.width * 0.5;
    for (let sector = 0; sector < 8; sector++) {
      const detail = createPartBatch();
      const mid = frame(cfg.id, (sector * 12 + 5.5) * step, 0, 0).pos;
      for (let j = 0; j < 12; j++) {
        const n = sector * 12 + j;
        const f = frame(cfg.id, n * step, 0, 0.1);
        const at = (x, y, z) => v(x, y, z).applyQuaternion(f.quat).add(f.pos);
        const bayLength = cfg.radius * step;
        const cant = half - 0.45;
        structuralBays++;
        for (const side of [-1, 1]) {
          const edge = side * cant;
          const lower = side * half * 0.71;
          const mix = ceramics[(n * 7 + cfg.id * 3 + (side > 0 ? 3 : 0)) % ceramics.length];
          surface.add('anodizedBlue', 'box', at(edge, -1.8, 0), 1.55, 2.55, bayLength - 0.82, f.quat);
          surface.add('hullPorcelain', 'box', at(edge + side * 0.79, -1.1, 0), 0.42, 1.49, bayLength - 1.37, f.quat, mix);
          surface.add('windowDark', 'box', at(edge + side * 1.04, -1.39, 0), 0.18, 0.77, bayLength * 0.48, f.quat);
          surface.add('hullPorcelain', 'box', at(edge, 0.89, 0), 0.17, 0.16, bayLength - 0.65, f.quat);
          underdeck.add('hullPorcelain', 'box', at(lower, -9.4, 0), 4.1, 1.75, bayLength - 0.93, f.quat, mix);
          underdeck.add('anodizedBlue', 'box', at(side * half * 0.41, -11.7, 0), half * 0.40, 1.06, bayLength - 1.15, f.quat, mix);
          underdeck.beam('hullPorcelain', at(edge, -2.5, -bayLength * 0.46), at(lower, -8.9, bayLength * 0.44), 1.1, 0.75);
          underdeck.beam('anodizedBlue', at(lower, -9.8, -bayLength * 0.46), at(side * half * 0.38, -11.5, bayLength * 0.45), 0.85, 0.85);
          underdeck.beam('bronzeSeal', at(lower + side * 1.6, -10.39, -bayLength * 0.50), at(lower + side * 1.6, -10.39, bayLength * 0.50), 0.36, 0.36, 'round');
          underdeck.add(n % 5 === 0 ? 'signalAmber' : 'signalIce', 'box', at(lower, -10.36, 0), 1.9, 0.26, bayLength * 0.22, f.quat);
          if (n % 2 === 0) {
            underdeck.add('hullLouvers', 'box', at(side * half * 0.48, -12.42, 0), half * 0.23, 0.43, bayLength * 0.66, f.quat);
            underdeck.add('safetyStripe', 'box', at(side * half * 0.69, -10.33, -1.7), 2.15, 0.16, 1.39, f.quat);
          }
          for (let p = -2; p <= 2; p++) {
            detail.add('anodizedBlue', 'box', at(edge, 0.47, p * bayLength / 5), 0.17, 0.99, 0.20, f.quat);
            detail.add('hullPorcelain', 'box', at(edge + side * 1.12, -1.42, p * bayLength / 8), 0.14, 0.97, 0.19, f.quat);
          }
        }
        if (n % 3 === 0) {
          underdeck.add('anodizedBlue', 'hex', at(0, -13.0, 0), 5.8, 2.1, 4.4, f.quat);
          underdeck.add('hullPorcelain', 'hex', at(0, -14.19, 0), 4.9, 0.55, 3.35, f.quat);
          detail.add('hullLouvers', 'box', at(0, -14.56, 0), 2.45, 0.21, 1.8, f.quat);
        }
        if (n % 48 > 1 && n % 48 < 47) promenade(surface, detail, at, f.quat, cfg.width, n + cfg.id);
      }
      const close = detail.build(mats, `Deck ${cfg.id + 1} sector ${sector + 1} hardware`);
      scene.add(close);
      districts.push({ close, mid });
    }
  }
  scene.add(surface.build(mats, 'Streets, promenades, quay walls and edge rails'));
  scene.add(underdeck.build(mats, 'Ring undersides, bracing and utility galleries'));
  return {
    structuralBays,
    update(camera, tier) {
      const range = [36, 72, 119][tier];
      for (const { close, mid } of districts) {
        close.visible = mid.distanceToSquared(camera.position) < (range + 45) ** 2;
      }
    },
  };
}

export function buildCentralPortDetail(parent, mats) {
  const part = createPartBatch();
  for (const [tier, [r, y]] of [[42, 6], [54, -8], [76, -2]].entries()) {
    const bays = tier === 2 ? 36 : 28;
    for (let i = 0; i < bays; i++) {
      const a = i * tau / bays;
      const arm = (s, z, t = 0) => v(Math.cos(a) * s - Math.sin(a) * t, y + z, Math.sin(a) * s + Math.cos(a) * t);
      const orient = new THREE.Quaternion().setFromAxisAngle(yAxis, -a);
      part.add('anodizedBlue', 'box', arm(r, -1.65), 6.9, 1.85, r * tau / bays * 0.77, orient);
      part.add('hullPorcelain', 'box', arm(r, -2.86), 7.10, 0.53, r * tau / bays * 0.74, orient, ceramics[i % 5]);
      part.add('windowDark', 'box', arm(r + 3.56, -1.68), 0.49, 1.04, r * tau / bays * 0.60, orient);
      part.add(i % 4 === 0 ? 'signalAmber' : 'signalIce', 'box', arm(r + 3.84, -1.25), 0.16, 0.17, r * tau / bays * 0.54, orient);
      if (i % 4 === 0) {
        part.add('hullLouvers', 'box', arm(r, -3.22), 3.0, 0.22, 3.95, orient);
        part.beam('bronzeSeal', arm(r - 5.15, -3.03, -0.68), arm(r + 3.5, -3.30, -0.68), 0.4, 0.4, 'round');
      }
    }
  }
  for (let j = 0; j < 12; j++) {
    const a = j * tau / 12;
    const point = (r, y) => v(Math.cos(a) * r, y, Math.sin(a) * r);
    const orient = new THREE.Quaternion().setFromAxisAngle(yAxis, -a);
    part.beam('hullPorcelain', point(16.6, -39), point(25.4, -2), 0.80, 1.3);
    part.beam('hullPorcelain', point(25.4, -2), point(16.2, 41), 0.80, 1.3);
    part.add('urbanCeramic', 'box', point(26, 2.2), 4.0, 4.7, 3.5, orient);
    part.add('windowDark', 'box', point(28.2, 2.7), 0.65, 1.68, 2.7, orient);
    part.add('safetyStripe', 'box', point(26.2, -0.24), 3.6, 0.18, 1.2, orient);
  }
  parent.add(part.build(mats, 'Starport service decks, viewports, and berths'));
}
