// Ultra-Smooth Critically Damped Camera Rig: Exterior Snowflake View, Atrium Vistas, Star Trek Auto-Tour & Seamless Local-Gravity Glide
import * as THREE from '../../vendor/three.module.js';
import { armSurfaceFrame, findNearestArmFrame } from '../atrium/yorktown-snowflake.mjs';

export const PRESETS = {
  snowflake: {
    label: '1 球外雪花全景',
    desc: '深空軌道 · 透過晶體穹頂看見三座環城，六座泊口構成雪花輪廓',
    compute(aspect) {
      const fit = Math.max(1, 1.13 / Math.max(0.35, aspect));
      const pos = new THREE.Vector3(477, 232, 646).multiplyScalar(fit);
      return { pos, target: new THREE.Vector3(), up: new THREE.Vector3(0, 1, 0), fov: 51, driftSpeed: 0.032 };
    },
    driftSpeed: 0.032,
  },
  hull: {
    label: '6 外殼近觀',
    desc: '穹頂外側 · 陶瓷護板、桁架接頭、外掛光伏翼與散熱器',
    compute() {
      const n = new THREE.Vector3(1, 0.40, 0.77).normalize();
      const r = new THREE.Vector3(0, 1, 0).cross(n).normalize();
      const target = n.clone().multiplyScalar(253).addScaledVector(r, -5);
      const pos = target.clone().addScaledVector(n, 97).addScaledVector(r, 57);
      pos.y += 37;
      return { pos, target, up: new THREE.Vector3(0, 1, 0), fov: 38, driftSpeed: 0.034 };
    },
  },
  dockyard: {
    label: '7 軌道船塢',
    desc: '外部泊口 · 對接鎖、導引燈與服務梯架沿雪花六瓣展開',
    pos: new THREE.Vector3(81, 59, 398),
    target: new THREE.Vector3(0, 0, 268),
    up: new THREE.Vector3(0, 1, 0),
    fov: 43,
    driftSpeed: 0.039,
  },
  atrium: {
    label: '2 球內中庭全景',
    desc: '中庭全景 · 水岸街廓、中央港塔與倒懸城市',
    pos: new THREE.Vector3(3.2, -195.5, 22.0),
    target: new THREE.Vector3(0.0, -86.0, -132.0),
    up: new THREE.Vector3(0, 1, 0),
    fov: 58,
    driftSpeed: 0.0,
  },
  living: {
    label: '3 居住水岸近景',
    desc: '水岸近景 · 公寓窗光、退台花園、柱廊與步行橋',
    pos: new THREE.Vector3(8.5, -201.0, -24.0),
    target: new THREE.Vector3(-4.0, -197.5, -62.0),
    up: new THREE.Vector3(0, 1, 0),
    fov: 46,
    driftSpeed: 0.085,
  },
  vertical: {
    label: '4 90° 垂直天際線',
    desc: '垂直拱臂 · 從本地重力觀看交錯環城與底部桁架',
    compute() {
      const f = armSurfaceFrame(1, 1.02, 0, 22);
      const look = f.pos.clone().addScaledVector(f.fwd, 112).addScaledVector(f.up, 72);
      return { pos: f.pos, target: look, up: f.up, fov: 56, driftSpeed: 0.0 };
    },
  },
};

// Build Serene Star Trek Cinematic Auto-Tour Curve (Exterior Snowflake -> Docking Portal -> Starport Core -> Sunlit Waterfront -> 90° Arm -> Back to Space!)
function buildAutoTourSpline() {
  const pts = [
    new THREE.Vector3(295, 130, 390),
    new THREE.Vector3(140, 75, 295),
    new THREE.Vector3(18, 28, 178),
    new THREE.Vector3(64, 18, 86),
    new THREE.Vector3(46, -68, 52),
    new THREE.Vector3(10, -184, 34),
    new THREE.Vector3(-4, -194, -56),
    new THREE.Vector3(16, -162, -138),
    armSurfaceFrame(1, 0.96, 0, 28).pos,
    armSurfaceFrame(1, 1.52, 0, 34).pos,
    new THREE.Vector3(-85, 68, -96),
    new THREE.Vector3(-190, 118, 140),
  ];
  return new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.5);
}

export class SereneCameraRig {
  constructor(camera) {
    this.camera = camera;
    this.mode = 'orbit'; // 'orbit' | 'tour' | 'stroll' | 'glide'
    this.activePreset = 'atrium';
    this.autoDrift = true;
    this.autoGravityAlign = true;
    this.nearestArmLabel = '赤道主軸 Arm 0';

    this.curPos = PRESETS.atrium.pos.clone();
    this.curTarget = PRESETS.atrium.target.clone();
    this.curUp = PRESETS.atrium.up.clone();
    this.dstPos = this.curPos.clone();
    this.dstTarget = this.curTarget.clone();
    this.dstUp = this.curUp.clone();
    this.dstFov = PRESETS.atrium.fov;

    // Smooth Velocity-Damped Orbit / Drag Inertia
    this.dragVelX = 0;
    this.dragVelY = 0;
    this.dragIsRight = false;

    // Cinematic Auto-Tour state
    this.tourCurve = buildAutoTourSpline();
    this.tourT = 0.0;

    // Waterfront Promenade Stroll state
    this.walkArm = 0;
    this.walkTheta = 0.08;
    this.walkU = 11.2;
    this.walkYaw = 0.0;
    this.walkPitch = 0.22;

    // Silky 6-DOF Local-Gravity Glide state
    this.glidePos = new THREE.Vector3(14, -172, 42);
    this.glideVel = new THREE.Vector3();
    this.glideFwd = new THREE.Vector3(0, 0.20, -1).normalize();
    this.glideUp = new THREE.Vector3(0, 1, 0);
    this.glideTargetUp = new THREE.Vector3(0, 1, 0);

    this.applyPreset('atrium', true);
  }

  applyPreset(key, instant = false) {
    const p = PRESETS[key];
    if (!p) return;
    this.mode = 'orbit';
    this.activePreset = key;
    this.autoDrift = true;
    this.dragVelX = 0; this.dragVelY = 0;
    const data = p.compute ? p.compute(this.camera.aspect) : p;
    this.dstPos.copy(data.pos);
    this.dstTarget.copy(data.target);
    this.dstUp.copy(data.up).normalize();
    this.dstFov = data.fov || 56;
    if (instant) {
      this.curPos.copy(this.dstPos);
      this.curTarget.copy(this.dstTarget);
      this.curUp.copy(this.dstUp);
      this.camera.fov = this.dstFov;
      this.camera.updateProjectionMatrix();
    }
  }

  enterAutoTour() {
    this.mode = 'tour';
    this.activePreset = 'tour';
    this.tourT = 0.02;
    this.dstFov = 54;
  }

  enterStrollMode() {
    const near = findNearestArmFrame(this.camera.position);
    this.mode = 'stroll';
    this.activePreset = 'stroll';
    this.walkArm = near.armId;
    this.walkTheta = near.theta;
    this.walkU = 11.0;
    this.walkYaw = 0;
    this.walkPitch = 0.20;
    this.dstFov = 60;
    this.nearestArmLabel = near.shortName;
  }

  enterGlideMode() {
    this.mode = 'glide';
    this.activePreset = 'glide';
    this.glidePos.copy(this.camera.position);
    this.glideVel.set(0, 0, 0);
    this.camera.getWorldDirection(this.glideFwd);
    this.glideUp.copy(this.curUp).normalize();
    this.glideTargetUp.copy(this.glideUp);
    this.dstFov = 58;
  }

  alignToNearestArm() {
    const refPos = this.mode === 'glide' ? this.glidePos : this.curPos;
    const near = findNearestArmFrame(refPos);
    this.nearestArmLabel = near.shortName;

    if (this.mode === 'glide') {
      this.glideTargetUp.copy(near.up);
      if (Math.abs(this.glideFwd.dot(this.glideTargetUp)) > 0.92) {
        this.glideFwd.copy(near.fwd);
      }
    } else if (this.mode === 'orbit') {
      this.dstUp.copy(near.up);
    } else if (this.mode === 'stroll') {
      this.walkArm = near.armId;
      this.walkTheta = near.theta;
    }
    return near;
  }

  onPointerDrag(dx, dy, isRight) {
    if (this.mode === 'tour') {
      // Gently let user take over into silky orbit if they drag during tour
      this.mode = 'orbit';
      this.activePreset = 'custom';
      this.dstPos.copy(this.curPos);
      this.dstTarget.copy(this.curTarget);
      this.dstUp.copy(this.curUp);
    }
    this.autoDrift = false;
    this.dragIsRight = isRight;
    this.dragVelX = THREE.MathUtils.lerp(this.dragVelX, dx, 0.55);
    this.dragVelY = THREE.MathUtils.lerp(this.dragVelY, dy, 0.55);
    this._applyRotationDelta(dx, dy, isRight);
  }

  _applyRotationDelta(dx, dy, isRight) {
    if (this.mode === 'stroll') {
      this.walkYaw -= dx * 0.0038;
      this.walkPitch = THREE.MathUtils.clamp(this.walkPitch - dy * 0.0035, -0.62, 1.32);
      return;
    }
    if (this.mode === 'glide') {
      const qYaw = new THREE.Quaternion().setFromAxisAngle(this.glideUp, -dx * 0.0038);
      this.glideFwd.applyQuaternion(qYaw).normalize();
      const right = new THREE.Vector3().crossVectors(this.glideFwd, this.glideUp).normalize();
      if (right.lengthSq() > 0.001) {
        const nextFwd = this.glideFwd.clone().applyQuaternion(new THREE.Quaternion().setFromAxisAngle(right, -dy * 0.0035)).normalize();
        if (Math.abs(nextFwd.dot(this.glideUp)) < 0.94) {
          this.glideFwd.copy(nextFwd);
        }
      }
      return;
    }

    if (!isRight) {
      const offset = this.dstPos.clone().sub(this.dstTarget);
      const qYaw = new THREE.Quaternion().setFromAxisAngle(this.dstUp, -dx * 0.0042);
      offset.applyQuaternion(qYaw);
      const right = new THREE.Vector3().crossVectors(offset, this.dstUp).normalize();
      if (right.lengthSq() > 0.001) {
        offset.applyQuaternion(new THREE.Quaternion().setFromAxisAngle(right, dy * 0.0038));
      }
      this.dstPos.copy(this.dstTarget).add(offset);
    } else {
      const fwd = this.dstTarget.clone().sub(this.dstPos).normalize();
      const right = new THREE.Vector3().crossVectors(fwd, this.dstUp).normalize();
      const scale = Math.max(0.05, this.dstPos.distanceTo(this.dstTarget) * 0.0014);
      const move = right.multiplyScalar(-dx * scale).addScaledVector(this.dstUp, dy * scale);
      this.dstPos.add(move);
      this.dstTarget.add(move);
    }
  }

  onWheel(deltaY) {
    if (this.mode !== 'orbit') return;
    const offset = this.dstPos.clone().sub(this.dstTarget);
    const nextDist = THREE.MathUtils.clamp(offset.length() * (1 + Math.sign(deltaY) * 0.11), 10, 780);
    offset.setLength(nextDist);
    this.dstPos.copy(this.dstTarget).add(offset);
  }

  update(dt, keys, isDragging = false) {
    const sprint = (keys.has('ShiftLeft') || keys.has('ShiftRight')) ? 2.2 : 1.0;

    // Silky inertia glide-out after releasing mouse drag!
    if (!isDragging && (Math.abs(this.dragVelX) > 0.04 || Math.abs(this.dragVelY) > 0.04)) {
      this._applyRotationDelta(this.dragVelX * 0.45, this.dragVelY * 0.45, this.dragIsRight);
      const decay = Math.exp(-dt * 8.5);
      this.dragVelX *= decay;
      this.dragVelY *= decay;
    }

    if (keys.has('ArrowLeft'))  this._applyRotationDelta(-220 * dt, 0, false);
    if (keys.has('ArrowRight')) this._applyRotationDelta( 220 * dt, 0, false);
    if (keys.has('ArrowUp'))    this._applyRotationDelta(0, -180 * dt, false);
    if (keys.has('ArrowDown'))  this._applyRotationDelta(0,  180 * dt, false);

    if (this.mode === 'tour') {
      // Serene Star Trek Opening-Style Continuous Spline Cruise!
      this.tourT = (this.tourT + dt * 0.0155) % 1.0;
      const pNow = this.tourCurve.getPointAt(this.tourT);
      const pAhead = this.tourCurve.getPointAt((this.tourT + 0.032) % 1.0);
      const distCenter = pNow.length();

      let desiredUp = new THREE.Vector3(0, 1, 0);
      if (distCenter < 245) {
        const near = findNearestArmFrame(pNow);
        this.nearestArmLabel = near.shortName;
        if (near.dist < 90) desiredUp.copy(near.up);
      } else {
        this.nearestArmLabel = '深空軌道 · 球外全景';
      }

      // Gently focus on the luminous Yorktown sphere when outside, and along the scenic path when inside!
      const lookDst = distCenter > 268
        ? new THREE.Vector3(0, 0, 0).lerp(pAhead, 0.25)
        : pAhead.clone().lerp(new THREE.Vector3(0, -12, 0), 0.18);

      const smooth = 1 - Math.exp(-dt * 2.6);
      this.curPos.lerp(pNow, smooth);
      this.curTarget.lerp(lookDst, smooth);
      this.curUp.lerp(desiredUp, 1 - Math.exp(-dt * 2.2)).normalize();
    } else if (this.mode === 'stroll') {
      const spd = 14 * sprint * dt;
      let fwd = 0, str = 0;
      if (keys.has('KeyW')) fwd += 1;
      if (keys.has('KeyS')) fwd -= 1;
      if (keys.has('KeyD')) str += 1;
      if (keys.has('KeyA')) str -= 1;

      const dF = (Math.cos(this.walkYaw) * fwd - Math.sin(this.walkYaw) * str) * spd;
      const dR = (Math.sin(this.walkYaw) * fwd + Math.cos(this.walkYaw) * str) * spd;
      this.walkTheta += dF / 216.0;
      this.walkU = THREE.MathUtils.clamp(this.walkU + dR, -16.0, 16.0);

      const f = armSurfaceFrame(this.walkArm, this.walkTheta, this.walkU, 2.5);
      const horiz = f.fwd.clone().multiplyScalar(Math.cos(this.walkYaw)).addScaledVector(f.right, Math.sin(this.walkYaw)).normalize();
      const lookDir = horiz.multiplyScalar(Math.cos(this.walkPitch)).addScaledVector(f.up, Math.sin(this.walkPitch)).normalize();

      const k = 1 - Math.exp(-dt * 9.0);
      this.curPos.lerp(f.pos, k);
      this.curUp.lerp(f.up, 1 - Math.exp(-dt * 7.0)).normalize();
      this.curTarget.copy(this.curPos).addScaledVector(lookDir, 45);
    } else if (this.mode === 'glide') {
      const distCenter = this.glidePos.length();
      if (distCenter < 252) {
        const near = findNearestArmFrame(this.glidePos);
        this.nearestArmLabel = `${near.shortName} (${Math.round(near.dist)}m)`;
        if (this.autoGravityAlign && near.dist < 88) {
          this.glideTargetUp.copy(near.up);
        }
      } else {
        this.nearestArmLabel = '深空軌道 · 球外滑行';
        if (this.autoGravityAlign) this.glideTargetUp.set(0, 1, 0);
      }

      const prevUp = this.glideUp.clone();
      const dotUp = THREE.MathUtils.clamp(prevUp.dot(this.glideTargetUp), -1, 1);
      if (dotUp < 0.99996) {
        const alignQ = new THREE.Quaternion().setFromUnitVectors(prevUp, this.glideTargetUp);
        const stepQ = new THREE.Quaternion().slerpQuaternions(new THREE.Quaternion(), alignQ, 1 - Math.exp(-dt * 3.4));
        this.glideUp.applyQuaternion(stepQ).normalize();
        this.glideFwd.applyQuaternion(stepQ).normalize();
      }

      const targetSpd = 46 * sprint;
      const right = new THREE.Vector3().crossVectors(this.glideFwd, this.glideUp).normalize();
      const wish = new THREE.Vector3();
      if (keys.has('KeyW')) wish.addScaledVector(this.glideFwd, targetSpd);
      if (keys.has('KeyS')) wish.addScaledVector(this.glideFwd, -targetSpd);
      if (keys.has('KeyD')) wish.addScaledVector(right, targetSpd);
      if (keys.has('KeyA')) wish.addScaledVector(right, -targetSpd);
      if (keys.has('Space')) wish.addScaledVector(this.glideUp, targetSpd * 0.78);
      if (keys.has('KeyC'))  wish.addScaledVector(this.glideUp, -targetSpd * 0.78);

      // Silky inertial velocity smoothing!
      this.glideVel.lerp(wish, 1 - Math.exp(-dt * 4.8));
      this.glidePos.addScaledVector(this.glideVel, dt);
      if (this.glidePos.length() > 780) this.glidePos.setLength(780);

      this.curPos.lerp(this.glidePos, 1 - Math.exp(-dt * 10.0));
      this.curUp.copy(this.glideUp);
      this.curTarget.copy(this.curPos).addScaledVector(this.glideFwd, 54);
    } else {
      let fwd = 0, str = 0;
      if (keys.has('KeyW')) fwd += 1;
      if (keys.has('KeyS')) fwd -= 1;
      if (keys.has('KeyD')) str += 1;
      if (keys.has('KeyA')) str -= 1;
      if (fwd || str) {
        this.autoDrift = false;
        const viewFwd = this.dstTarget.clone().sub(this.dstPos).normalize();
        const right = new THREE.Vector3().crossVectors(viewFwd, this.dstUp).normalize();
        const move = viewFwd.multiplyScalar(fwd * 44 * sprint * dt).addScaledVector(right, str * 44 * sprint * dt);
        this.dstPos.add(move);
        this.dstTarget.add(move);
      } else if (this.autoDrift) {
        const p = PRESETS[this.activePreset];
        if (p && p.driftSpeed) {
          const offset = this.dstPos.clone().sub(this.dstTarget);
          offset.applyQuaternion(new THREE.Quaternion().setFromAxisAngle(this.dstUp, dt * p.driftSpeed));
          this.dstPos.copy(this.dstTarget).add(offset);
        }
      }

      // Silky exponential damping (silky smooth at 60/120/144Hz!)
      const k = 1 - Math.exp(-dt * 3.8);
      this.curPos.lerp(this.dstPos, k);
      this.curTarget.lerp(this.dstTarget, k);
      this.curUp.lerp(this.dstUp, k).normalize();

      if (this.curPos.length() > 265) {
        this.nearestArmLabel = '深空軌道 · 球外雪花全景';
      } else {
        const near = findNearestArmFrame(this.curPos);
        this.nearestArmLabel = near.shortName;
      }
    }

    if (Math.abs(this.camera.fov - this.dstFov) > 0.04) {
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, this.dstFov, 1 - Math.exp(-dt * 4.0));
      this.camera.updateProjectionMatrix();
    }

    this.camera.position.copy(this.curPos);
    this.camera.up.copy(this.curUp);
    this.camera.lookAt(this.curTarget);
  }
}
