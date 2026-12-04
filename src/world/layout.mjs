// World layout: sphere / arm geometry constants, arm surface frames, crossings, zoning and exclusion tests.
import * as THREE from '../../vendor/three.module.js';

export const SPHERE_R = 258;          // glass shell radius
export const ARM_R = 216;             // deck surface radius (all arms share one sphere so crossings are seamless)
export const DECK_THICK = 10.6;       // deck → underside hull
export const HULL_R = ARM_R + DECK_THICK;
export const CIRC = Math.PI * 2 * ARM_R;
export const BLOCK_P = 42;            // block period along the ring (arc length units)
export const STREET_W = 5;            // cross-street width

export const ARM_CONFIGS = [
  {
    id: 0, name: '赤道水岸都會主軸（Arm 0）', shortName: '赤道主軸 Arm 0', width: 88, radius: ARM_R,
    rot: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0)), railH: 5.6,
  },
  {
    id: 1, name: '子午天頂拱臂（Arm 1 · 90°）', shortName: '垂直拱臂 Arm 1', width: 64, radius: ARM_R,
    rot: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0)), railH: 7.8,
  },
  {
    id: 2, name: '斜交星港花園臂（Arm 2 · 52°）', shortName: '斜交花臂 Arm 2', width: 54, radius: ARM_R,
    rot: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.78, 0.92)), railH: 10.0,
  },
];

// Lateral zoning per arm (|u| boundaries, in world units ≈ 2 m)
export const ZONES = [
  { canal: 3.2, park: 7.0, roadIn: 7.4, roadOut: 16.6, walk: 18.6, bldIn: 18.8, bldOut: 42.2, halfW: 44 },
  { canal: 2.6, park: 5.6, roadIn: 6.0, roadOut: 13.0, walk: 14.6, bldIn: 14.8, bldOut: 30.4, halfW: 32 },
  { canal: 2.2, park: 4.8, roadIn: 5.2, roadOut: 11.4, walk: 12.8, bldIn: 13.0, bldOut: 25.4, halfW: 27 },
];

export const ARM_INV_ROT = ARM_CONFIGS.map((c) => c.rot.clone().invert());
// Plane normal of each arm ring (= arm-local +X in world space)
export const ARM_N = ARM_CONFIGS.map((c) => new THREE.Vector3(1, 0, 0).applyQuaternion(c.rot).normalize());
export const ARM_ROT_M3 = ARM_CONFIGS.map((c) => new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(c.rot)));

// lateral distance from the arm plane measured on the deck sphere
export function deckLateral(j, p) { return p.dot(ARM_N[j]) * ARM_R / Math.max(1e-3, p.length()); }

export function wrapAngle(a) {
  a %= Math.PI * 2;
  if (a < 0) a += Math.PI * 2;
  return a;
}
export function wrapAngleDiff(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

// ---------- Spherical deck mapping ----------
// All decks lie on the sphere |p| = ARM_R, so arm crossings are seamless and "down" is radial (away from the core).
// Arm-local parameters: theta (angle around the arm's ring axis), u (lateral offset on the deck), h (height above deck).
export function armLocalPos(theta, u, h, out = new THREE.Vector3()) {
  const uu = Math.max(-ARM_R * 0.98, Math.min(ARM_R * 0.98, u));
  const rho = Math.sqrt(ARM_R * ARM_R - uu * uu);
  out.set(uu, -rho * Math.cos(theta), -rho * Math.sin(theta));
  return out.multiplyScalar((ARM_R - h) / ARM_R);
}

const _fx = new THREE.Vector3(), _fy = new THREE.Vector3(), _fz = new THREE.Vector3(), _fm = new THREE.Matrix4();
// Fills world position (+ optional quaternion whose basis is right=X, up=Y (toward core), back=Z)
export function armFrameInto(armId, theta, u, h, outPos, outQuat) {
  const q = ARM_CONFIGS[armId].rot;
  armLocalPos(theta, u, h, outPos);
  if (outQuat) {
    _fy.copy(outPos).normalize().negate();                    // up (local)
    _fz.set(0, -Math.sin(theta), Math.cos(theta));             // back = -fwd (local)
    _fz.addScaledVector(_fy, -_fz.dot(_fy)).normalize();
    _fx.crossVectors(_fy, _fz).normalize();
    _fx.applyQuaternion(q); _fy.applyQuaternion(q); _fz.applyQuaternion(q);
    _fm.makeBasis(_fx, _fy, _fz);
    outQuat.setFromRotationMatrix(_fm);
  }
  outPos.applyQuaternion(q);
  return outPos;
}

export function armSurfaceFrame(armId, theta, u = 0, h = 0) {
  const pos = new THREE.Vector3(), quat = new THREE.Quaternion();
  armFrameInto(armId, theta, u, h, pos, quat);
  const m = new THREE.Matrix4().makeRotationFromQuaternion(quat);
  const right = new THREE.Vector3(), up = new THREE.Vector3(), back = new THREE.Vector3();
  m.extractBasis(right, up, back);
  return { pos, up, fwd: back.clone().negate(), right, quat };
}

const _tmpLP = new THREE.Vector3();
export function findNearestArmFrame(worldPos) {
  let best = null;
  const len = Math.max(1e-3, worldPos.length());
  for (let i = 0; i < ARM_CONFIGS.length; i++) {
    const cfg = ARM_CONFIGS[i];
    _tmpLP.copy(worldPos).applyQuaternion(ARM_INV_ROT[i]);
    const theta = Math.atan2(-_tmpLP.z, -_tmpLP.y);
    const halfW = cfg.width * 0.5;
    const uOnDeck = (_tmpLP.x / len) * ARM_R;
    const clampedU = THREE.MathUtils.clamp(uOnDeck, -halfW, halfW);
    const f = armSurfaceFrame(i, theta, clampedU, 0);
    const dist = f.pos.distanceTo(worldPos);
    if (!best || dist < best.dist) {
      best = {
        armId: i, name: cfg.name, shortName: cfg.shortName, theta, lateralU: clampedU, dist,
        up: f.up, fwd: f.fwd, right: f.right, surfacePos: f.pos,
      };
    }
  }
  return best;
}

export function worldToArm(armId, p) {
  _tmpLP.copy(p).applyQuaternion(ARM_INV_ROT[armId]);
  const len = Math.max(1e-3, p.length());
  return { theta: Math.atan2(-_tmpLP.z, -_tmpLP.y), u: (_tmpLP.x / len) * ARM_R, r: len };
}

// ---------- Crossings (great-circle intersections of the three arms) ----------
export const CROSSINGS = [];
for (let i = 0; i < 3; i++) {
  for (let j = i + 1; j < 3; j++) {
    const d = new THREE.Vector3().crossVectors(ARM_N[i], ARM_N[j]).normalize();
    for (const sgn of [1, -1]) {
      const dir = d.clone().multiplyScalar(sgn);
      CROSSINGS.push({ a: i, b: j, dir, pos: dir.clone().multiplyScalar(ARM_R) });
    }
  }
}

// Transit-shaft endpoints: all crossings + single-arm stations on the cardinal axes
export const STATIONS = [
  { arm: 0, dir: new THREE.Vector3(0, 0, 1) },
  { arm: 0, dir: new THREE.Vector3(0, 0, -1) },
  { arm: 1, dir: new THREE.Vector3(1, 0, 0) },
  { arm: 1, dir: new THREE.Vector3(-1, 0, 0) },
].map((s) => ({ ...s, pos: s.dir.clone().multiplyScalar(ARM_R), radius: 17 }));

export const SHAFT_DIRS = [
  ...CROSSINGS.map((c) => c.dir.clone()),
  ...STATIONS.map((s) => s.dir.clone()),
];

// Lateral coordinate of world point p relative to arm j's plane
export function lateralTo(j, p) { return p.dot(ARM_N[j]); }

// Is world point p inside another arm's deck band (with margin)?
export function insideOtherBand(armId, p, margin = 0) {
  const k = ARM_R / Math.max(1e-3, p.length());
  for (let j = 0; j < 3; j++) {
    if (j === armId) continue;
    if (Math.abs(p.dot(ARM_N[j]) * k) < ARM_CONFIGS[j].width * 0.5 + margin) return true;
  }
  return false;
}

const _ns = new THREE.Vector3();
export function nearStation(p, extra = 0) {
  _ns.copy(p).setLength(ARM_R);
  for (const s of STATIONS) if (_ns.distanceTo(s.pos) < s.radius + extra) return true;
  return false;
}

// Generic placement test for an arm-surface footprint (theta,u centre; half extents along u and s)
const _tp = new THREE.Vector3();
export function footprintClear(armId, theta, u, halfU, halfS, margin = 2.5) {
  const pts = [[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]];
  for (const [a, b] of pts) {
    const th = theta + (b * halfS) / ARM_R;
    armFrameInto(armId, th, u + a * halfU, 0, _tp, null);
    if (insideOtherBand(armId, _tp, margin)) return false;
    if (nearStation(_tp, margin)) return false;
  }
  return true;
}

// Deterministic PRNG
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Smooth 1D value noise for skyline rhythm
export function skyline(x, seed = 0) {
  const h = (n) => { const s = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453; return s - Math.floor(s); };
  const i = Math.floor(x), f = x - i;
  const u = f * f * (3 - 2 * f);
  return h(i) * (1 - u) + h(i + 1) * u;
}
