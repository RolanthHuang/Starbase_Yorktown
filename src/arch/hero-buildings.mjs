// 11 Utopian Neo-Futuristic Habitable Archetypes — Soft Architectural Self-Illumination, Warm Sky-Lounges, Glass Colonnades & Sleek Federation Silhouettes
import * as THREE from '../../vendor/three.module.js';
import { createArchetypeBuilder, createCrispSlab, createCrispEllipseSlab, createLShapeSlab } from '../core/geo-utils.mjs';

// Ultra-lightweight realistic botanical tree (low GPU cost, soft natural botanical palette)
function addLightTree(b, x, y, z, scale = 1.0, tone = 0) {
  const fMat = tone === 0 ? 'foliageEmerald' : tone === 1 ? 'foliageSage' : 'foliageTeal';
  const trunk = new THREE.CylinderGeometry(0.08 * scale, 0.14 * scale, 0.95 * scale, 5);
  b.add('warmTimber', trunk, x, y + 0.47 * scale, z);
  trunk.dispose();
  const c1 = new THREE.IcosahedronGeometry(0.58 * scale, 0);
  const c2 = new THREE.IcosahedronGeometry(0.42 * scale, 0);
  b.add(fMat, c1, x, y + 1.15 * scale, z, 0, x, 0, 1.12, 0.78, 1.05);
  b.add(fMat, c2, x + 0.28 * scale, y + 1.02 * scale, z + 0.18 * scale, 0.4, z, 0, 1.0, 0.72, 1.0);
  b.add(fMat, c2, x - 0.26 * scale, y + 1.24 * scale, z - 0.16 * scale, 0.2, x + z, 0, 0.95, 0.76, 0.95);
  c1.dispose(); c2.dispose();
}

// Warm Habitable Colonnade Lobby: inviting warm-lit double-height lounge, slender pearl columns, backlit soffit trim & landscaped terrace edge
function addHabitableColonnade(b, w, d, h = 2.8, y0 = 0.75) {
  const lobby = createCrispSlab(w - 1.1, h, d - 1.1, 0.28, 0.02);
  b.add('goldGlass', lobby, 0, y0, 0);
  lobby.dispose();

  const col = new THREE.CylinderGeometry(0.14, 0.17, h, 8);
  const nx = Math.max(3, Math.round(w / 2.4));
  const nz = Math.max(3, Math.round(d / 2.4));
  for (let i = 0; i <= nx; i++) {
    const px = -w * 0.47 + (i / nx) * w * 0.94;
    b.add('ivoryClad', col, px, y0 + h * 0.5,  d * 0.47);
    b.add('ivoryClad', col, px, y0 + h * 0.5, -d * 0.47);
  }
  for (let j = 1; j < nz; j++) {
    const pz = -d * 0.47 + (j / nz) * d * 0.94;
    b.add('ivoryClad', col,  w * 0.47, y0 + h * 0.5, pz);
    b.add('ivoryClad', col, -w * 0.47, y0 + h * 0.5, pz);
  }
  col.dispose();

  // Sleek cantilevered awning + warm continuous welcoming soffit light band all around
  const cap = createCrispSlab(w + 0.35, 0.20, d + 0.35, 0.34, 0.03);
  b.add('ivoryClad', cap, 0, y0 + h, 0);
  cap.dispose();

  const trimX = new THREE.BoxGeometry(w * 0.86, 0.07, 0.10);
  b.add('glowWarm', trimX, 0, y0 + h - 0.05,  d * 0.49);
  b.add('glowWarm', trimX, 0, y0 + h - 0.05, -d * 0.49);
  trimX.dispose();
  const trimZ = new THREE.BoxGeometry(0.10, 0.07, d * 0.86);
  b.add('glowWarm', trimZ,  w * 0.49, y0 + h - 0.05, 0);
  b.add('glowWarm', trimZ, -w * 0.49, y0 + h - 0.05, 0);
  trimZ.dispose();
}

// Futuristic Habitable Rooftop Sky-Lounge & Luminous Crown (replaces harsh grey HVAC boxes with glass terrace pavilions!)
function addRooftopSkyLounge(b, x, y, z, w = 2.6, d = 2.0, spireH = 4.6) {
  const glassRoom = createCrispSlab(w, 1.35, d, 0.24, 0.02);
  b.add('goldGlass', glassRoom, x, y, z);
  glassRoom.dispose();
  const roof = createCrispSlab(w + 0.6, 0.16, d + 0.6, 0.32, 0.025);
  b.add('ivoryClad', roof, x, y + 1.35, z);
  roof.dispose();
  const soffit = new THREE.BoxGeometry(w + 0.25, 0.06, d + 0.25);
  b.add('glowWarm', soffit, x, y + 1.30, z);
  soffit.dispose();

  if (spireH > 0) {
    const mast = new THREE.CylinderGeometry(0.03, 0.10, spireH, 8);
    b.add('titaniumFrame', mast, x + w * 0.24, y + 1.45 + spireH * 0.5, z - d * 0.18);
    mast.dispose();
    const tip = new THREE.SphereGeometry(0.14, 8, 8);
    b.add('glowCyan', tip, x + w * 0.24, y + 1.50 + spireH, z - d * 0.18);
    tip.dispose();
  }
}

// ------------------------------------------------------------------
// 1. 「星光翡翠雙塔」Luminous Twisted Sky-Bridge Twin Towers
// ------------------------------------------------------------------
function buildTwistedTwins() {
  const b = createArchetypeBuilder();

  const plinth = createCrispSlab(13.8, 0.80, 10.6, 0.55, 0.05);
  b.add('champagneStone', plinth, 0, 0, 0);
  plinth.dispose();
  addHabitableColonnade(b, 11.8, 8.2, 2.8, 0.78);

  const pool = new THREE.BoxGeometry(6.4, 0.12, 1.65);
  b.add('waterPool', pool, 0, 0.80, 4.35);
  pool.dispose();

  const configs = [
    { ox: -3.25, oz: -0.35, floors: 18, baseRx: 2.75, baseRz: 2.25, twist: 0.044 },
    { ox:  3.25, oz:  0.35, floors: 15, baseRx: 2.55, baseRz: 2.15, twist: -0.044 },
  ];
  for (const cfg of configs) {
    let curY = 3.80;
    const fh = 1.76;
    for (let f = 0; f < cfg.floors; f++) {
      const t = f / cfg.floors;
      const taper = 1.0 - t * 0.34;
      const rx = cfg.baseRx * taper;
      const rz = cfg.baseRz * taper;
      const yaw = f * cfg.twist;

      const core = new THREE.CylinderGeometry(rx * 0.86, rx * 0.88, fh, 20);
      b.add('emeraldGlass', core, cfg.ox, curY + fh * 0.5, cfg.oz, 0, yaw, 0, 1, 1, rz / rx);
      core.dispose();

      // Sleek pearlescent thin terrace fin
      const slab = createCrispEllipseSlab(rx * 1.06, 0.13, rz * 1.06, 0.025, 20);
      b.add('ivoryClad', slab, cfg.ox, curY + fh - 0.08, cfg.oz, 0, yaw, 0);
      slab.dispose();

      // Soft futuristic luminous light-ring every 4th floor (creates delicate sci-fi glowing silhouette!)
      if (f % 4 === 3) {
        const ring = new THREE.TorusGeometry(rx * 1.03, 0.045, 6, 22);
        b.add('glowCyan', ring, cfg.ox, curY + fh - 0.10, cfg.oz, Math.PI / 2, 0, yaw, 1, rz / rx, 1);
        ring.dispose();
      }

      if (f % 2 === 0) {
        const rail = new THREE.CylinderGeometry(rx * 1.03, rx * 1.03, 0.42, 20, 1, true);
        b.add('balconyGlass', rail, cfg.ox, curY + fh + 0.24, cfg.oz, 0, yaw, 0, 1, 1, rz / rx);
        rail.dispose();
      }
      curY += fh;
    }

    const crownHalo = new THREE.TorusGeometry(cfg.baseRx * 0.72, 0.075, 8, 24);
    b.add('glowPearl', crownHalo, cfg.ox, curY + 0.25, cfg.oz, Math.PI / 2, 0, 0);
    crownHalo.dispose();
    addRooftopSkyLounge(b, cfg.ox, curY + 0.10, cfg.oz, 1.9, 1.6, 5.8);
  }

  // Luminous Crystal Double-Deck Pedestrian Skybridge
  const brFloor = createCrispSlab(7.4, 0.20, 2.4, 0.20, 0.03);
  b.add('ivoryClad', brFloor, 0, 21.8, 0);
  b.add('ivoryClad', brFloor, 0, 24.4, 0);
  brFloor.dispose();
  const brGlass = new THREE.BoxGeometry(6.8, 2.4, 2.05);
  b.add('clearAtriumGlass', brGlass, 0, 23.1, 0);
  brGlass.dispose();
  const brGlow = new THREE.BoxGeometry(6.8, 0.09, 0.14);
  b.add('glowWarm', brGlow, 0, 21.72,  1.22);
  b.add('glowWarm', brGlow, 0, 21.72, -1.22);
  b.add('glowCyan', brGlow, 0, 24.62,  1.22);
  b.add('glowCyan', brGlow, 0, 24.62, -1.22);
  brGlow.dispose();

  addLightTree(b, -5.6, 0.78, 3.8, 0.72, 0);
  addLightTree(b,  5.6, 0.78, 3.8, 0.68, 1);
  return b.build();
}

// ------------------------------------------------------------------
// 2. 「森林天冠」Biophilic Luminous Sky-Garden Tower
// ------------------------------------------------------------------
function buildForestCanopy() {
  const b = createArchetypeBuilder();

  const base1 = createCrispEllipseSlab(6.5, 0.75, 6.5, 0.05, 24);
  b.add('champagneStone', base1, 0, 0, 0);
  base1.dispose();
  const base2 = createCrispEllipseSlab(5.2, 2.3, 5.2, 0.04, 24);
  b.add('goldGlass', base2, 0, 0.72, 0);
  base2.dispose();
  const baseCap = createCrispEllipseSlab(5.9, 0.18, 5.9, 0.03, 24);
  b.add('ivoryClad', baseCap, 0, 2.98, 0);
  baseCap.dispose();
  const baseGlow = new THREE.TorusGeometry(5.85, 0.06, 6, 28);
  b.add('glowWarm', baseGlow, 0, 2.96, 0, Math.PI / 2, 0, 0);
  baseGlow.dispose();

  const pts = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const r = 3.15 - Math.sin(t * Math.PI * 0.82) * 1.16 + t * 0.34;
    pts.push(new THREE.Vector2(r, 3.0 + t * 23.0));
  }
  const trunkGlass = new THREE.LatheGeometry(pts, 24);
  b.add('curtainGlass', trunkGlass, 0, 0, 0);
  trunkGlass.dispose();

  for (let k = 0; k < 10; k++) {
    const ang = (k / 10) * Math.PI * 2;
    const curvePts = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const r = (3.24 - Math.sin(t * Math.PI * 0.82) * 1.16 + t * 0.34);
      curvePts.push(new THREE.Vector3(Math.cos(ang) * r, 3.0 + t * 23.0, Math.sin(ang) * r));
    }
    const rib = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePts), 16, 0.13, 6, false);
    b.add('ivoryClad', rib, 0, 0, 0);
    rib.dispose();
  }

  const addSkyBowl = (cx, cy, cz, rad) => {
    const bowlPts = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(rad * 0.36, 0.18),
      new THREE.Vector2(rad * 0.78, 0.92),
      new THREE.Vector2(rad * 1.02, 2.05),
      new THREE.Vector2(rad * 0.96, 2.28),
      new THREE.Vector2(rad * 0.88, 1.98),
    ];
    const bowl = new THREE.LatheGeometry(bowlPts, 24);
    b.add('ivoryClad', bowl, cx, cy, cz);
    bowl.dispose();

    const rail = new THREE.CylinderGeometry(rad * 0.98, rad * 0.98, 0.48, 22, 1, true);
    b.add('balconyGlass', rail, cx, cy + 2.45, cz);
    rail.dispose();

    // Dual soft luminous halos (warm lounge under-glow + ice-cyan upper rim!)
    const halo = new THREE.TorusGeometry(rad * 0.88, 0.08, 6, 24);
    b.add('glowWarm', halo, cx, cy + 1.55, cz, Math.PI / 2, 0, 0);
    halo.dispose();
    const rim = new THREE.TorusGeometry(rad * 1.01, 0.055, 6, 24);
    b.add('glowCyan', rim, cx, cy + 2.26, cz, Math.PI / 2, 0, 0);
    rim.dispose();

    const pav = new THREE.CylinderGeometry(rad * 0.42, rad * 0.46, 2.1, 16);
    b.add('goldGlass', pav, cx, cy + 2.95, cz);
    pav.dispose();
    const pavRoof = createCrispEllipseSlab(rad * 0.56, 0.16, rad * 0.56, 0.03, 18);
    b.add('ivoryClad', pavRoof, cx, cy + 3.98, cz);
    pavRoof.dispose();

    for (let t = 0; t < 4; t++) {
      const a = (t / 4) * Math.PI * 2 + 0.35;
      addLightTree(b, cx + Math.cos(a) * rad * 0.62, cy + 1.95, cz + Math.sin(a) * rad * 0.62, 0.78 + (t % 2) * 0.16, t % 3);
    }
  };

  for (const side of [-1, 1]) {
    const armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 1.3, 18.2, 0),
      new THREE.Vector3(side * 4.3, 21.8, 0),
      new THREE.Vector3(side * 6.3, 24.4, 0),
    ]);
    const arm = new THREE.TubeGeometry(armCurve, 12, 0.50, 8, false);
    b.add('ivoryClad', arm, 0, 0, 0);
    arm.dispose();
    addSkyBowl(side * 6.5, 24.2, 0, 4.0);
  }
  addSkyBowl(0, 27.0, 0, 5.1);

  for (let k = 0; k < 4; k++) {
    const a = k * (Math.PI / 2) + 0.7;
    addLightTree(b, Math.cos(a) * 5.3, 0.72, Math.sin(a) * 5.3, 0.74, k % 3);
  }
  return b.build();
}

// ------------------------------------------------------------------
// 3. 「琉璃螺旋尖塔」Luminous Helical Crystal Spire (Snowflake Signature Tower!)
// ------------------------------------------------------------------
function buildHelicalSpire() {
  const b = createArchetypeBuilder();

  const p1 = createCrispEllipseSlab(6.8, 0.80, 6.8, 0.05, 26);
  b.add('champagneStone', p1, 0, 0, 0);
  p1.dispose();
  const p2 = createCrispEllipseSlab(5.4, 3.0, 5.4, 0.04, 24);
  b.add('goldGlass', p2, 0, 0.78, 0);
  p2.dispose();
  const canopy = createCrispSlab(5.4, 0.15, 3.8, 0.4, 0.03);
  b.add('ivoryClad', canopy, 0, 3.68, 4.8, -0.06, 0, 0);
  canopy.dispose();
  const canopyGlow = new THREE.BoxGeometry(5.0, 0.07, 0.10);
  b.add('glowCyan', canopyGlow, 0, 3.60, 6.65);
  canopyGlow.dispose();

  const H = 37.5;
  const pts = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const bulge = Math.sin(t * Math.PI) * 1.15;
    const r = Math.max(0.35, (4.30 + bulge) * (1 - t * 0.74));
    pts.push(new THREE.Vector2(r, 3.6 + t * H));
  }
  const core = new THREE.LatheGeometry(pts, 26);
  b.add('curtainGlass', core, 0, 0, 0);
  core.dispose();

  // Luminous Pearl-White Helical Diagrid Exoskeleton
  for (const dir of [-1, 1]) {
    for (let k = 0; k < 8; k++) {
      const baseAng = (k / 8) * Math.PI * 2;
      const curvePts = [];
      for (let i = 0; i <= 22; i++) {
        const t = i / 22;
        const bulge = Math.sin(t * Math.PI) * 1.15;
        const r = Math.max(0.45, (4.38 + bulge) * (1 - t * 0.74));
        const a = baseAng + dir * t * Math.PI * 1.35;
        curvePts.push(new THREE.Vector3(Math.cos(a) * r, 3.6 + t * H, Math.sin(a) * r));
      }
      const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePts), 26, 0.09, 5, false);
      b.add('ivoryClad', tube, 0, 0, 0);
      tube.dispose();
    }
  }

  for (const ty of [12.5, 22.5, 32.5]) {
    const t = (ty - 3.6) / H;
    const r = (4.48 + Math.sin(t * Math.PI) * 1.15) * (1 - t * 0.74);
    const ring = new THREE.TorusGeometry(r, 0.14, 8, 30);
    b.add('titaniumFrame', ring, 0, ty, 0, Math.PI / 2, 0, 0);
    ring.dispose();
    const glow = new THREE.TorusGeometry(r + 0.12, 0.06, 6, 30);
    b.add('glowCyan', glow, 0, ty, 0, Math.PI / 2, 0, 0);
    glow.dispose();
  }

  const dome = new THREE.SphereGeometry(1.55, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55);
  b.add('clearAtriumGlass', dome, 0, 40.6, 0);
  dome.dispose();
  const mast = new THREE.CylinderGeometry(0.04, 0.17, 8.6, 8);
  b.add('titaniumFrame', mast, 0, 45.2, 0);
  mast.dispose();
  const beacon = new THREE.SphereGeometry(0.22, 10, 10);
  b.add('glowPearl', beacon, 0, 49.6, 0);
  beacon.dispose();
  return b.build();
}

// ------------------------------------------------------------------
// 4. 「星灣水岸市集」Sweeping Sail-Shell Waterfront Gallery
// ------------------------------------------------------------------
function buildSailMall() {
  const b = createArchetypeBuilder();

  const deck = createCrispSlab(15.2, 0.90, 11.4, 0.65, 0.05);
  b.add('champagneStone', deck, 0, 0, 0);
  deck.dispose();
  addHabitableColonnade(b, 13.0, 8.6, 2.4, 0.88);
  const pool = new THREE.BoxGeometry(11.6, 0.12, 1.75);
  b.add('waterPool', pool, 0, 0.90, 4.55);
  pool.dispose();

  const sails = [
    { x: -4.2, z: -0.4, sx: 1.05, sy: 1.00, ry: -0.18 },
    { x: -1.1, z: -0.9, sx: 1.38, sy: 1.38, ry: -0.05 },
    { x:  2.2, z: -0.7, sx: 1.25, sy: 1.20, ry:  0.10 },
    { x:  5.0, z: -0.2, sx: 0.92, sy: 0.88, ry:  0.22 },
  ];
  const shellShape = new THREE.Shape();
  shellShape.moveTo(-2.4, 0);
  shellShape.quadraticCurveTo(-2.0, 6.2, 0.4, 8.8);
  shellShape.quadraticCurveTo(2.4, 5.4, 2.2, 0);
  shellShape.lineTo(1.88, 0);
  shellShape.quadraticCurveTo(1.96, 4.9, 0.36, 7.95);
  shellShape.quadraticCurveTo(-1.58, 5.5, -1.96, 0);
  shellShape.closePath();

  const shellGeo = new THREE.ExtrudeGeometry(shellShape, {
    depth: 5.4, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 1, curveSegments: 16,
  });
  shellGeo.translate(0, 0, -2.7);

  for (const s of sails) {
    b.add('ivoryClad', shellGeo, s.x, 3.25, s.z, 0.14, s.ry, 0, s.sx, s.sy, 1.0);
    const gl = new THREE.CylinderGeometry(1.75 * s.sx, 1.98 * s.sx, 5.4 * s.sy, 14, 1, false, -Math.PI * 0.5, Math.PI);
    b.add('goldGlass', gl, s.x, 3.25 + 2.5 * s.sy, s.z + 0.55, 0, s.ry, 0);
    gl.dispose();
    const trim = new THREE.BoxGeometry(0.10, 0.10, 5.5);
    b.add('glowWarm', trim, s.x, 3.35, s.z, 0, s.ry, 0);
    trim.dispose();
  }
  shellGeo.dispose();

  for (const tx of [-6.4, -2.6, 2.6, 6.4]) addLightTree(b, tx, 0.88, 4.7, 0.68, tx < 0 ? 0 : 1);
  return b.build();
}

// ------------------------------------------------------------------
// 5. 「浮光學研立方」Monumental Luminous Atrium Cube
// ------------------------------------------------------------------
function buildAtriumCube() {
  const b = createArchetypeBuilder();

  const base = createCrispSlab(13.6, 1.0, 13.6, 0.35, 0.05);
  b.add('champagneStone', base, 0, 0, 0);
  base.dispose();

  const H = 22.8, off = 4.65;
  const pier = createCrispSlab(2.50, H, 2.50, 0.22, 0.04);
  for (const sx of [-off, off]) {
    for (const sz of [-off, off]) {
      b.add('ivoryClad', pier, sx, 0.98, sz);
      // Soft glowing cyan vertical corner accent lines
      const inlay = new THREE.BoxGeometry(0.14, H - 0.6, 0.14);
      b.add('glowCyan', inlay, sx * 1.15, 0.98 + H * 0.5, sz * 1.15);
      inlay.dispose();
    }
  }
  pier.dispose();

  for (const gy of [5.4, 11.0, 16.6, 22.6]) {
    const beamX = createCrispSlab(12.2, 0.78, 2.0, 0.18, 0.035);
    b.add('ivoryClad', beamX, 0, gy,  off);
    b.add('ivoryClad', beamX, 0, gy, -off);
    beamX.dispose();
    const beamZ = createCrispSlab(2.0, 0.78, 12.2, 0.18, 0.035);
    b.add('ivoryClad', beamZ,  off, gy, 0);
    b.add('ivoryClad', beamZ, -off, gy, 0);
    beamZ.dispose();
    if (gy < 21) {
      const glX = new THREE.BoxGeometry(8.8, 3.6, 1.0);
      b.add('goldGlass', glX, 0, gy + 2.6,  off);
      b.add('goldGlass', glX, 0, gy + 2.6, -off);
      glX.dispose();
      const glZ = new THREE.BoxGeometry(1.0, 3.6, 8.8);
      b.add('goldGlass', glZ,  off, gy + 2.6, 0);
      b.add('goldGlass', glZ, -off, gy + 2.6, 0);
      glZ.dispose();
    }
  }

  const topCap = createCrispSlab(12.6, 0.20, 12.6, 0.24, 0.03);
  b.add('titaniumFrame', topCap, 0, 23.42, 0);
  topCap.dispose();

  // Floating Soft-Glowing Crystal Sphere inside open atrium courtyard
  const coreOct = new THREE.OctahedronGeometry(3.1, 2);
  b.add('clearAtriumGlass', coreOct, 0, 12.4, 0);
  coreOct.dispose();
  const coreInner = new THREE.SphereGeometry(1.4, 16, 12);
  b.add('glowPearl', coreInner, 0, 12.4, 0);
  coreInner.dispose();
  const coreRing = new THREE.TorusGeometry(4.1, 0.11, 8, 28);
  b.add('glowWarm', coreRing, 0, 12.4, 0, Math.PI / 2, 0, 0);
  b.add('glowCyan', coreRing, 0, 12.4, 0, 0.55, 0.4, 0);
  coreRing.dispose();

  const br = createCrispSlab(10.0, 0.22, 1.35, 0.1, 0.02);
  b.add('titaniumFrame', br, 0, 11.4, 0);
  b.add('titaniumFrame', br, 0, 17.0, 0, 0, Math.PI / 2, 0);
  br.dispose();

  const pool = new THREE.BoxGeometry(7.0, 0.14, 7.0);
  b.add('waterPool', pool, 0, 1.0, 0);
  pool.dispose();
  addLightTree(b, -2.5, 1.0,  2.5, 0.78, 0);
  addLightTree(b,  2.5, 1.0, -2.5, 0.78, 1);
  return b.build();
}

// ------------------------------------------------------------------
// 6. 「溫木共居塔」Organic Warm-Timber & Glass Eco-Residence
// ------------------------------------------------------------------
function buildMegaTimber() {
  const b = createArchetypeBuilder();

  const plinth = createCrispEllipseSlab(6.1, 0.85, 6.1, 0.05, 22);
  b.add('champagneStone', plinth, 0, 0, 0);
  plinth.dispose();

  const pts = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const r = 4.15 * (1 - t * 0.46) + Math.sin(t * Math.PI * 2) * 0.30;
    pts.push(new THREE.Vector2(r, 0.85 + t * 28.0));
  }
  const core = new THREE.LatheGeometry(pts, 20);
  b.add('warmTimber', core, 0, 0, 0);
  core.dispose();

  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    const cPts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const r = 4.45 * (1 - t * 0.46) + Math.sin(t * Math.PI * 2) * 0.34;
      cPts.push(new THREE.Vector3(Math.cos(a + t * 0.5) * r, 0.85 + t * 28.2, Math.sin(a + t * 0.5) * r));
    }
    const rib = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cPts), 18, 0.14, 6, false);
    b.add('ivoryClad', rib, 0, 0, 0);
    rib.dispose();
  }

  for (let f = 0; f < 11; f++) {
    const t = f / 11;
    const y = 2.8 + f * 2.35;
    const r = 4.55 * (1 - t * 0.44);
    const terrace = createCrispEllipseSlab(r + 0.45, 0.16, r + 0.45, 0.03, 20);
    b.add('warmTimber', terrace, 0, y, 0);
    terrace.dispose();
    const gl = new THREE.CylinderGeometry(r * 0.94, r * 0.96, 1.85, 18);
    b.add('goldGlass', gl, 0, y + 1.1, 0);
    gl.dispose();
    if (f % 3 === 1) {
      const halo = new THREE.TorusGeometry(r + 0.42, 0.045, 6, 22);
      b.add('glowWarm', halo, 0, y + 0.04, 0, Math.PI / 2, 0, 0);
      halo.dispose();
    }
    if (f % 3 === 0) {
      const ang = f * 1.2;
      addLightTree(b, Math.cos(ang) * (r + 0.05), y + 0.18, Math.sin(ang) * (r + 0.05), 0.65, f % 3);
    }
  }

  const dome = new THREE.SphereGeometry(2.35, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
  b.add('clearAtriumGlass', dome, 0, 29.0, 0);
  dome.dispose();
  const topGlow = new THREE.TorusGeometry(2.35, 0.07, 6, 22);
  b.add('glowWarm', topGlow, 0, 29.02, 0, Math.PI / 2, 0, 0);
  topGlow.dispose();
  addLightTree(b, 0, 28.9, 0, 0.95, 0);
  return b.build();
}

// ------------------------------------------------------------------
// 7. 「星帆旅宿塔」Curved Sail Landmark Sanctuary Hotel
// ------------------------------------------------------------------
function buildStarSailHotel() {
  const b = createArchetypeBuilder();

  const plinth = createCrispSlab(13.4, 1.0, 11.0, 0.65, 0.05);
  b.add('champagneStone', plinth, 0, 0, 0);
  plinth.dispose();
  addHabitableColonnade(b, 10.6, 8.2, 2.6, 0.98);

  const sail = new THREE.Shape();
  sail.moveTo(-4.2, 0);
  sail.quadraticCurveTo(-5.8, 16.5, -0.75, 35.0);
  sail.lineTo(1.55, 35.0);
  sail.quadraticCurveTo(3.2, 18.0, 2.8, 0);
  sail.closePath();

  const body = new THREE.ExtrudeGeometry(sail, {
    depth: 5.8, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.08, bevelSegments: 2, curveSegments: 22,
  });
  body.translate(0, 3.4, -2.9);
  b.add('ivoryClad', body, 0, 0, 0);
  body.dispose();

  const glassSail = new THREE.Shape();
  glassSail.moveTo(-3.9, 0.8);
  glassSail.quadraticCurveTo(-5.65, 16.5, -0.68, 33.8);
  glassSail.lineTo(0.45, 33.8);
  glassSail.quadraticCurveTo(-3.1, 16.5, -2.15, 0.8);
  glassSail.closePath();
  const glGeo = new THREE.ExtrudeGeometry(glassSail, { depth: 4.8, bevelEnabled: false, curveSegments: 20 });
  glGeo.translate(-0.18, 3.4, -2.4);
  b.add('curtainGlass', glGeo, 0, 0, 0);
  glGeo.dispose();

  for (let k = 0; k < 9; k++) {
    const y = 6.2 + k * 3.6;
    const t = k / 9;
    const xOff = -4.5 + t * 2.5 - Math.sin(t * Math.PI) * 0.82;
    const rib = new THREE.BoxGeometry(0.18, 0.18, 6.1);
    b.add('titaniumFrame', rib, xOff, y, 0);
    rib.dispose();
    if (k % 2 === 0) {
      const strip = new THREE.BoxGeometry(0.08, 0.08, 6.15);
      b.add('glowCyan', strip, xOff - 0.08, y, 0);
      strip.dispose();
    }
  }

  // Cantilevered Sky-Observatory Terrace Deck
  const heliArm = new THREE.BoxGeometry(3.8, 0.28, 1.5);
  b.add('titaniumFrame', heliArm, -2.6, 33.0, 0);
  heliArm.dispose();
  const heliPad = new THREE.CylinderGeometry(2.25, 1.90, 0.26, 24);
  b.add('ivoryClad', heliPad, -4.4, 33.2, 0);
  heliPad.dispose();
  const heliRing = new THREE.TorusGeometry(2.10, 0.075, 6, 26);
  b.add('glowCyan', heliRing, -4.4, 33.34, 0, Math.PI / 2, 0, 0);
  heliRing.dispose();

  const mast = new THREE.CylinderGeometry(0.05, 0.20, 9.2, 10);
  b.add('titaniumFrame', mast, 0.6, 42.4, 0);
  mast.dispose();
  const beacon = new THREE.SphereGeometry(0.20, 8, 8);
  b.add('glowPearl', beacon, 0.6, 47.1, 0);
  beacon.dispose();
  const light = new THREE.CylinderGeometry(0.10, 0.10, 32.0, 8);
  b.add('glowCyan', light, 2.86, 19.8, 0);
  light.dispose();
  return b.build();
}

// ------------------------------------------------------------------
// 8. 「星艦港灣工坊」Luminous Orbital Drydock Pavilion
// ------------------------------------------------------------------
function buildStarshipDrydock() {
  const b = createArchetypeBuilder();

  const slab = createCrispSlab(15.6, 0.85, 12.6, 0.35, 0.04);
  b.add('champagneStone', slab, 0, 0, 0);
  slab.dispose();

  for (let k = -2; k <= 2; k++) {
    const z = k * 2.65;
    const col = new THREE.BoxGeometry(0.54, 11.2, 0.54);
    b.add('ivoryClad', col, -6.3, 6.4, z);
    b.add('ivoryClad', col,  6.3, 6.4, z);
    col.dispose();
    const beam = new THREE.BoxGeometry(13.2, 0.58, 0.54);
    b.add('titaniumFrame', beam, 0, 12.0, z);
    beam.dispose();
    const strip = new THREE.BoxGeometry(12.2, 0.09, 0.12);
    b.add('glowCyan', strip, 0, 11.68, z);
    strip.dispose();
  }
  const roof = new THREE.BoxGeometry(12.2, 0.12, 11.2);
  b.add('clearAtriumGlass', roof, 0, 12.35, 0);
  roof.dispose();

  // Federation Explorer Ship in Luminous Drydock Cradle
  const saucer = new THREE.CylinderGeometry(3.4, 3.6, 0.78, 24);
  b.add('starshipHull', saucer, 0, 5.2, 2.0);
  saucer.dispose();
  const bridge = new THREE.CylinderGeometry(1.05, 1.75, 0.50, 16);
  b.add('ivoryClad', bridge, 0, 5.8, 2.0);
  bridge.dispose();
  const engHull = new THREE.CylinderGeometry(0.92, 1.12, 4.6, 14);
  b.add('starshipHull', engHull, 0, 4.1, -1.8, Math.PI / 2, 0, 0);
  engHull.dispose();
  for (const s of [-1, 1]) {
    const nac = new THREE.CylinderGeometry(0.34, 0.34, 5.4, 10);
    b.add('starshipHull', nac, s * 2.3, 6.0, -2.0, Math.PI / 2, 0, 0);
    nac.dispose();
    const bussard = new THREE.SphereGeometry(0.35, 10, 8);
    b.add('glowWarm', bussard, s * 2.3, 6.0, 0.7);
    bussard.dispose();
    const strip = new THREE.BoxGeometry(0.11, 0.15, 4.2);
    b.add('glowCyan', strip, s * 2.6, 6.0, -2.2);
    strip.dispose();
  }
  return b.build();
}

// ------------------------------------------------------------------
// 9A & 9B. 「水岸柔光階梯公寓 A / B」Livable Terraced Sky-Residences
// ------------------------------------------------------------------
function buildLuxuryMidriseA() {
  const b = createArchetypeBuilder();

  const p = createCrispSlab(10.8, 0.70, 9.6, 0.35, 0.04);
  b.add('champagneStone', p, 0, 0, 0);
  p.dispose();
  addHabitableColonnade(b, 9.8, 8.6, 2.4, 0.68);

  const tiers = [
    { floors: 6, w: 9.5, d: 8.3, cutW: 3.4, cutD: 3.2, y0: 3.30 },
    { floors: 5, w: 6.4, d: 7.4, cutW: 1.6, cutD: 2.2, y0: 12.60, ox: -1.45, oz: -0.35 },
  ];
  for (const tier of tiers) {
    const fh = 1.55;
    const ox = tier.ox || 0, oz = tier.oz || 0;
    for (let f = 0; f < tier.floors; f++) {
      const y = tier.y0 + f * fh;
      const core = createLShapeSlab(tier.w - 0.55, fh, tier.d - 0.55, tier.cutW, tier.cutD, 0.02);
      b.add('curtainGlass', core, ox, y, oz);
      core.dispose();
      const bal = createLShapeSlab(tier.w + 0.32, 0.14, tier.d + 0.32, Math.max(0.35, tier.cutW - 0.32), Math.max(0.35, tier.cutD - 0.32), 0.02);
      b.add('ivoryClad', bal, ox, y + fh - 0.08, oz);
      bal.dispose();
    }
  }

  // Mid-level Infinity Terrace Pool + Warm Illuminated Rooftop Garden Lounge!
  const pool = new THREE.BoxGeometry(2.8, 0.14, 3.8);
  b.add('waterPool', pool, 2.8, 12.72, -1.1);
  pool.dispose();
  const topTrim = createLShapeSlab(6.5, 0.16, 7.5, 1.5, 2.1, 0.02);
  b.add('glowCyan', topTrim, -1.45, 20.36, -0.35);
  topTrim.dispose();

  addRooftopSkyLounge(b, -1.7, 20.52, -1.5, 2.3, 1.8, 3.4);
  addLightTree(b, 2.8, 12.68, 2.2, 0.62, 1);
  addLightTree(b, -2.3, 20.55, 1.8, 0.58, 0);
  addLightTree(b, 3.8, 0.70, 3.4, 0.68, 0);
  return b.build();
}

function buildLuxuryMidriseB() {
  const b = createArchetypeBuilder();

  const p = createCrispSlab(10.8, 0.72, 9.8, 0.38, 0.04);
  b.add('champagneStone', p, 0, 0, 0);
  p.dispose();
  addHabitableColonnade(b, 9.8, 8.4, 2.35, 0.70);

  for (let f = 0; f < 10; f++) {
    const y = 3.2 + f * 1.58;
    const shrink = f >= 6 ? 0.76 : 1.0;
    const w = 9.4 * shrink, d = 7.8 * shrink;
    const gl = createCrispSlab(w - 0.45, 1.54, d - 0.45, 0.28, 0.02);
    b.add('emeraldGlass', gl, 0, y, 0);
    gl.dispose();
    const slab = createCrispSlab(w + 0.38, 0.14, d + 0.38, 0.34, 0.02);
    b.add('ivoryClad', slab, 0, y + 1.48, 0);
    slab.dispose();

    // Soft warm backlit timber architectural louvers on lower residential balconies
    if (f < 6) {
      const fin = new THREE.BoxGeometry(0.09, 1.54, 0.36);
      for (const fx of [-3.6, -2.4, -1.2, 1.2, 2.4, 3.6]) {
        b.add('warmTimber', fin, fx, y + 0.77, d * 0.5 + 0.04);
        b.add('warmTimber', fin, fx, y + 0.77, -d * 0.5 - 0.04);
      }
      fin.dispose();
    }
    if (f === 5 || f === 9) {
      const edgeGlow = new THREE.BoxGeometry(w + 0.40, 0.06, 0.08);
      b.add('glowWarm', edgeGlow, 0, y + 1.46,  d * 0.5 + 0.20);
      b.add('glowWarm', edgeGlow, 0, y + 1.46, -d * 0.5 - 0.20);
      edgeGlow.dispose();
    }
  }

  addRooftopSkyLounge(b, 1.1, 19.05, 0.9, 2.2, 1.6, 2.8);
  addLightTree(b, -2.2, 19.05, -1.2, 0.62, 0);
  return b.build();
}

// ------------------------------------------------------------------
// 10. 「星光生態穹頂」Botanical Conservatory & Warm Lantern Fountain Plaza
// ------------------------------------------------------------------
function buildBioDomePlaza() {
  const b = createArchetypeBuilder();

  const plaza = createCrispSlab(13.8, 0.65, 11.4, 0.85, 0.04);
  b.add('champagneStone', plaza, 0, 0, 0);
  plaza.dispose();
  const pool = new THREE.CylinderGeometry(4.6, 4.75, 0.18, 28);
  b.add('waterPool', pool, 0, 0.64, 0);
  pool.dispose();

  const dome = new THREE.SphereGeometry(3.85, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52);
  b.add('clearAtriumGlass', dome, 0, 0.72, 0);
  dome.dispose();
  for (let k = 0; k < 6; k++) {
    const arch = new THREE.TorusGeometry(3.88, 0.06, 6, 22, Math.PI);
    b.add('ivoryClad', arch, 0, 0.72, 0, 0, (k / 6) * Math.PI, 0);
    arch.dispose();
  }
  const ring = new THREE.TorusGeometry(3.9, 0.10, 8, 28);
  b.add('glowCyan', ring, 0, 0.78, 0, Math.PI / 2, 0, 0);
  ring.dispose();
  const innerLantern = new THREE.SphereGeometry(0.65, 12, 10);
  b.add('glowWarm', innerLantern, 0, 2.8, 0);
  innerLantern.dispose();

  addLightTree(b, 0, 0.72, 0, 1.2, 0);
  for (const [tx, tz, tone] of [[-5.2, -3.8, 0], [5.2, -3.8, 1], [-5.2, 3.8, 2], [5.2, 3.8, 0], [-5.6, 0, 1], [5.6, 0, 2]]) {
    addLightTree(b, tx, 0.64, tz, 0.88, tone);
  }
  return b.build();
}

export function buildAllHeroArchetypes() {
  return {
    twistedTwins:    buildTwistedTwins(),
    forestCanopy:    buildForestCanopy(),
    helicalSpire:    buildHelicalSpire(),
    sailMall:        buildSailMall(),
    atriumCube:      buildAtriumCube(),
    megaTimber:      buildMegaTimber(),
    starSailHotel:   buildStarSailHotel(),
    starshipDrydock: buildStarshipDrydock(),
    luxuryMidriseA:  buildLuxuryMidriseA(),
    luxuryMidriseB:  buildLuxuryMidriseB(),
    bioDomePlaza:    buildBioDomePlaza(),
  };
}
