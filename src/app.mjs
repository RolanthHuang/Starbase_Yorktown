// Yorktown · Snowflake Sanctuary — Soft Futuristic Lighting, Self-Illuminated Habitable Architecture & Silky Smooth Exploration
import * as THREE from '../vendor/three.module.js';
import { createOrbitalEnvMap, createPBRLibrary } from './core/pbr-library.mjs';
import { buildYorktownSnowflakeWorld } from './atrium/yorktown-snowflake.mjs';
import { createStationFinishes } from './station/finish-materials.mjs';
import { SereneCameraRig, PRESETS } from './controls/serene-rig.mjs';
import { CinematicScoreController } from './audio/cinematic-score.mjs';

const $ = (id) => document.getElementById(id);
const qualityModes = ['auto', 'detail', 'fast'];
const qualityLabels = ['流暢', '精緻', '極致'];
const pixelBudgets = [
  { dpr: 1.0, pixels: 920000 },
  { dpr: 1.35, pixels: 2400000 },
  { dpr: 2.0, pixels: 7300000 },
];

function showError(message) {
  $('errBanner').textContent = message;
  $('errBanner').hidden = false;
  $('perfBadge').hidden = true;
}

const LIGHT_MOODS = [
  {
    id: 'snowflake',
    label: '雪花星光',
    elev: 0.46, azim: 0.72,
    sunHex: 0xf9f7f1, sunInt: 1.83,
    hemiSky: 0xc6def0, hemiGnd: 0x6b778b, hemiInt: 0.72,
    fillHex: 0x93d5f0, fillInt: 0.47,
    fogHex: 0x142a3e, fogDens: 0.00077,
    exp: 0.95,
    glassEm: 0.97, cladEm: 0.065, deckEm: 0.38, haloMult: 1.0,
    domeZenith: 0x1b527d, domeHorizon: 0x8be0f5, coronaHex: 0x9beaff, beamOpacity: 0.044,
  },
  {
    id: 'dawn',
    label: '晨光烏托邦',
    elev: 0.24, azim: 0.30,
    sunHex: 0xffe2bc, sunInt: 2.18,
    hemiSky: 0xc2e2f7, hemiGnd: 0x877768, hemiInt: 0.71,
    fillHex: 0x9ed8f5, fillInt: 0.50,
    fogHex: 0x223850, fogDens: 0.00095,
    exp: 0.98,
    glassEm: 1.02, cladEm: 0.07, deckEm: 0.52, haloMult: 1.0,
    domeZenith: 0x24496e, domeHorizon: 0xb0d9e8, coronaHex: 0xffdeb0, beamOpacity: 0.056,
  },
  {
    id: 'nocturne',
    label: '深空星雲夜',
    elev: 0.16, azim: 2.35,
    sunHex: 0xaadfff, sunInt: 1.18,
    hemiSky: 0x5288b5, hemiGnd: 0x273a4f, hemiInt: 0.59,
    fillHex: 0x7ccfff, fillInt: 0.42,
    fogHex: 0x0b1a2e, fogDens: 0.00092,
    exp: 0.92,
    glassEm: 1.62, cladEm: 0.14, deckEm: 0.92, haloMult: 1.48,
    domeZenith: 0x0d2644, domeHorizon: 0x4ea3cc, coronaHex: 0x76ddff, beamOpacity: 0.032,
  },
];

export function bootSnowflakeSanctuary() {
  const canvas = $('glCanvas');
  const params = new URLSearchParams(window.location.search);
  const qualitySelect = $('quality');
  const selected = params.get('quality');
  const state = {
    mode: qualityModes.includes(selected) ? selected : 'auto',
    tier: 1,
    scale: 1,
    goodWindows: 0,
    badWindows: 0,
  };
  if (state.mode === 'detail') state.tier = 2;
  if (state.mode === 'fast') state.tier = 0;
  qualitySelect.value = state.mode;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050e1a);
  scene.fog = new THREE.FogExp2(0x16324d, 0.00085);

  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.35, 3400);

  const environments = new Map();

  const sun = new THREE.DirectionalLight(0xf4faff, 2.35);
  sun.position.set(160, 145, 115);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 560;
  const sc = 110;
  sun.shadow.camera.left = -sc; sun.shadow.camera.right = sc;
  sun.shadow.camera.top = sc; sun.shadow.camera.bottom = -sc;
  sun.shadow.bias = -0.0005;
  sun.target.position.set(0, -200, -25);
  scene.add(sun, sun.target);

  const hemi = new THREE.HemisphereLight(0xd4f1ff, 0x7a96ab, 1.08);
  scene.add(hemi);

  const fill = new THREE.DirectionalLight(0x9fe6ff, 0.85);
  fill.position.set(-180, -40, -140);
  scene.add(fill);

  // Soft warm core point-bounce radiating gently inside the atrium heart
  const coreLight = new THREE.PointLight(0xd9f5ff, 1.8, 360, 1.2);
  coreLight.position.set(0, 0, 0);
  scene.add(coreLight);

  const mats = { ...createPBRLibrary(renderer), ...createStationFinishes(renderer) };
  const world = buildYorktownSnowflakeWorld(scene, mats, sun.position.clone().normalize());
  renderer.shadowMap.needsUpdate = true;

  const rig = new SereneCameraRig(camera);
  const music = new CinematicScoreController($('bgmAudio'));

  let moodIdx = 0;
  let dreamyGlow = true;
  let forceDetail = true;
  let contextLost = false;

  const toast = (msg) => {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 3000);
  };

  const applyDPR = () => {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const budget = pixelBudgets[state.tier];
    const limit = Math.min(window.devicePixelRatio || 1, budget.dpr, Math.sqrt(budget.pixels / (w * h)));
    const dpr = Math.max(0.43, limit * state.scale);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    const aspect = w / h;
    if (camera.aspect !== aspect) {
      camera.aspect = aspect;
      if (rig.mode === 'orbit' && rig.autoDrift && rig.activePreset === 'snowflake') rig.applyPreset('snowflake');
    }
    camera.updateProjectionMatrix();
    forceDetail = true;
  };
  applyDPR();

  qualitySelect.addEventListener('change', () => {
    state.mode = qualitySelect.value;
    state.tier = state.mode === 'fast' ? 0 : state.mode === 'detail' ? 2 : 1;
    state.scale = 1;
    state.goodWindows = state.badWindows = 0;
    applyDPR();
  });

  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    contextLost = true;
    showError('3D 畫面暫停。瀏覽器恢復圖形裝置後會接著播放。');
  });
  canvas.addEventListener('webglcontextrestored', () => {
    contextLost = false;
    $('errBanner').hidden = true;
    $('perfBadge').hidden = false;
    renderer.shadowMap.needsUpdate = true;
    forceDetail = true;
  });

  const applyMood = (idx) => {
    moodIdx = idx;
    const m = LIGHT_MOODS[idx];
    const r = 240;
    const sy = Math.sin(m.elev * Math.PI * 0.5) * r;
    const rh = Math.cos(m.elev * Math.PI * 0.5) * r;
    sun.position.set(Math.cos(m.azim) * rh, sy, Math.sin(m.azim) * rh);
    sun.color.setHex(m.sunHex);
    sun.intensity = m.sunInt;
    hemi.color.setHex(m.hemiSky);
    hemi.groundColor.setHex(m.hemiGnd);
    hemi.intensity = m.hemiInt;
    fill.color.setHex(m.fillHex);
    fill.intensity = m.fillInt;
    scene.fog.color.setHex(m.fogHex);
    scene.fog.density = m.fogDens;
    renderer.toneMappingExposure = m.exp;

    const gMult = dreamyGlow ? 0.96 : 0.64;
    mats.curtainGlass.emissiveIntensity = m.glassEm * gMult;
    mats.goldGlass.emissiveIntensity = (m.glassEm + 0.12) * gMult;
    mats.emeraldGlass.emissiveIntensity = (m.glassEm * 0.88) * gMult;
    mats.ivoryClad.emissiveIntensity = m.cladEm * gMult * 0.72;
    mats.urbanGlass.emissiveIntensity = (0.85 + m.glassEm * 0.38) * gMult;
    mats.boulevardDeck.emissiveIntensity = m.deckEm * gMult;
    world.setHaloScale(m.haloMult * gMult);

    if (!environments.has(m.id)) environments.set(m.id, createOrbitalEnvMap(renderer, m.id, m.elev, m.azim));
    scene.environment = environments.get(m.id);

    world.updateSun(sun.position.clone().normalize(), m);
    renderer.shadowMap.needsUpdate = true;
    $('btnMood').textContent = `光影：${m.label}`;
  };
  applyMood(0);

  const setActiveCamUI = (key, caption) => {
    document.querySelectorAll('.cam-btn').forEach((b) => {
      const isActive = b.dataset.cam === key;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-pressed', String(isActive));
    });
    document.body.dataset.view = key;
    $('captionBar').textContent = caption || '';
    $('glideTools').style.display = key === 'glide' ? 'flex' : 'none';
  };

  for (const [k, p] of Object.entries(PRESETS)) {
    const btn = $(`cam_${k}`);
    if (btn) {
      btn.onclick = () => {
        music.onFirstGesture();
        rig.applyPreset(k, false);
        forceDetail = true;
        setActiveCamUI(k, p.desc);
      };
    }
  }
  $('cam_tour').onclick = () => {
    music.onFirstGesture();
    rig.enterAutoTour();
    setActiveCamUI('tour', '電影自動巡航：從球外「深空雪花」平滑滑入星港核心、沿水岸林蔭大道與 90° 垂直都會悠然巡航（拖曳滑鼠可隨時接管）');
  };
  $('cam_stroll').onclick = () => {
    music.onFirstGesture();
    rig.enterStrollMode();
    setActiveCamUI('stroll', '水岸林蔭漫步（自動貼合最近環形臂）：WASD 悠閒散步、滑鼠拖曳仰望頭頂發光天橋與倒懸都會');
  };
  $('cam_glide').onclick = () => {
    music.onFirstGesture();
    rig.enterGlideMode();
    setActiveCamUI('glide', '優雅自由滑行：WASD 滑順飛行、Space/C 升降（可直飛球外看雪花全景！）、按 R 鍵立刻對齊最近環形臂');
  };

  $('btnAlignArm').onclick = () => {
    music.onFirstGesture();
    const near = rig.alignToNearestArm();
    toast(`已優雅校準重力：${near.name}`);
  };
  $('btnAutoAlign').onclick = () => {
    music.onFirstGesture();
    rig.autoGravityAlign = !rig.autoGravityAlign;
    $('btnAutoAlign').textContent = rig.autoGravityAlign ? '自動重力對齊：開' : '自動重力對齊：關';
    $('btnAutoAlign').classList.toggle('active', rig.autoGravityAlign);
  };

  $('btnMood').onclick = () => { music.onFirstGesture(); applyMood((moodIdx + 1) % LIGHT_MOODS.length); };
  $('btnGlow').onclick = () => {
    dreamyGlow = !dreamyGlow;
    $('btnGlow').textContent = dreamyGlow ? '自發光：柔霧' : '自發光：清透';
    applyMood(moodIdx);
  };
  $('btnMusic').onclick = () => { $('btnMusic').textContent = music.cycleMode(); };
  $('btnHud').onclick = () => document.body.classList.toggle('hud-hidden');

  // Start inside the luminous Atrium, with 1-click access to Exterior Snowflake & Cinematic Auto-Tour!
  const requestedView = params.get('view');
  const firstView = Object.hasOwn(PRESETS, requestedView) ? requestedView : 'snowflake';
  rig.applyPreset(firstView, true);
  setActiveCamUI(firstView, PRESETS[firstView].desc);
  $('btnMusic').textContent = music.getLabel();

  const keys = new Set();
  let dragging = false, isRight = false, lastX = 0, lastY = 0;

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointerdown', (e) => {
    music.onFirstGesture();
    dragging = true;
    isRight = e.button === 2;
    lastX = e.clientX; lastY = e.clientY;
  });
  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    rig.onPointerDrag(e.clientX - lastX, e.clientY - lastY, isRight);
    lastX = e.clientX; lastY = e.clientY;
  });
  window.addEventListener('pointerup', () => { dragging = false; });
  window.addEventListener('pointercancel', () => { dragging = false; });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    rig.onWheel(e.deltaY);
  }, { passive: false });

  window.addEventListener('blur', () => keys.clear());
  document.addEventListener('visibilitychange', () => { if (document.hidden) keys.clear(); });
  window.addEventListener('keydown', (e) => {
    if (e.altKey && e.code !== 'KeyW' || e.metaKey || e.ctrlKey ||
        /INPUT|SELECT|TEXTAREA/.test(e.target.tagName || '')) return;
    music.onFirstGesture();
    if (e.code === 'Digit1') { $('cam_snowflake').click(); return; }
    if (e.code === 'Digit2') { $('cam_atrium').click(); return; }
    if (e.code === 'Digit3') { $('cam_living').click(); return; }
    if (e.code === 'Digit4') { $('cam_vertical').click(); return; }
    if (e.code === 'Digit5') { $('cam_tour').click(); return; }
    if (e.code === 'Digit6') { $('cam_hull').click(); return; }
    if (e.code === 'Digit7') { $('cam_dockyard').click(); return; }
    if (e.code === 'KeyW' && e.altKey) { $('cam_stroll').click(); return; }
    if (e.code === 'KeyF')   { $('cam_glide').click(); return; }
    if (e.code === 'KeyR')   { $('btnAlignArm').click(); return; }
    if (e.code === 'KeyH')   { $('btnHud').click(); return; }
    keys.add(e.code);
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('resize', applyDPR);

  const badge = $('perfBadge');
  Object.assign(badge.dataset, world.counts);
  let prev;
  let targetFPS = 60;
  let frames = 0, slowFrames = 0, fpsT0 = 0, elapsed = 0;

  function adapt(fps, slowFraction) {
    if (state.mode !== 'auto') return;
    const slow = fps < targetFPS - 5 || slowFraction > 0.30;
    const healthy = fps >= targetFPS - 2 && slowFraction < 0.10;
    state.goodWindows = healthy ? state.goodWindows + 1 : 0;
    state.badWindows = slow ? state.badWindows + 1 : 0;
    if (state.badWindows >= 2) {
      if (state.scale > 0.74) {
        state.scale = Math.max(0.71, state.scale * 0.88);
      } else if (state.tier > 0) {
        state.tier--;
        state.scale = 0.83;
      } else if (state.scale > 0.55) {
        state.scale = Math.max(0.55, state.scale * 0.87);
      } else {
        return;
      }
    } else if (state.goodWindows >= 7) {
      if (state.scale < 0.98) state.scale = Math.min(1, state.scale + 0.07);
      else if (state.tier < 2) {
        state.tier++;
        state.scale = 0.89;
      } else return;
    } else {
      return;
    }
    state.goodWindows = state.badWindows = 0;
    applyDPR();
  }

  function loop(now) {
    requestAnimationFrame(loop);
    if (document.hidden || contextLost) {
      prev = undefined;
      return;
    }
    if (prev === undefined) {
      prev = now - 1000 / 60;
      fpsT0 = now;
      frames = slowFrames = 0;
    }
    const frameMs = now - prev;
    const dt = Math.min(0.05, frameMs / 1000);
    prev = now;
    elapsed += dt;

    rig.update(dt, keys, dragging);
    const outFactor = THREE.MathUtils.clamp((camera.position.length() - 260) / 80, 0, 1);
    scene.fog.density = LIGHT_MOODS[moodIdx].fogDens * (1 - outFactor * 0.92);

    world.update(elapsed);
    world.updateDetail(camera, state.tier, now, window.innerHeight, forceDetail);
    forceDetail = false;
    renderer.render(scene, camera);
    if (!badge.dataset.ready) {
      badge.dataset.ready = 'true';
      badge.textContent = `${world.counts.buildings} 棟 · ${qualityLabels[state.tier]}`;
    }

    frames++;
    if (frameMs > Math.max(22, 1260 / targetFPS)) slowFrames++;
    if (now - fpsT0 >= 1050) {
      const fps = Math.round(frames * 1000 / (now - fpsT0));
      const info = renderer.info.render;
      Object.assign(badge.dataset, {
        fps, tier: state.tier, calls: info.calls, triangles: info.triangles,
        visibleBuildings: world.detailStats.visible, detailedBuildings: world.detailStats.detailed,
        pixelRatio: renderer.getPixelRatio().toFixed(2),
      });
      badge.textContent = `${world.counts.buildings} 棟 · ${fps} FPS · ${qualityLabels[state.tier]}`;
      if (elapsed > 2.4) adapt(fps, slowFrames / frames);
      frames = slowFrames = 0;
      fpsT0 = now;
    }
  }

  // Calibrate against the browser's available animation cadence before drawing the world.
  const idleFrames = [];
  let lastIdle;
  function calibrate(now) {
    if (lastIdle !== undefined) idleFrames.push(now - lastIdle);
    lastIdle = now;
    if (idleFrames.length < 18) {
      requestAnimationFrame(calibrate);
      return;
    }
    idleFrames.sort((a, b) => a - b);
    const fast = idleFrames[4], typical = idleFrames[9], slow = idleFrames[13];
    const measured = Math.round(1000 / typical);
    if (measured >= 30 && measured < 60 && slow - fast < 2.6) targetFPS = measured;
    badge.dataset.browserHz = String(measured);
    badge.dataset.targetFps = String(targetFPS);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(calibrate);
}

if (typeof window !== 'undefined' && !window.__YORKTOWN_SNOWFLAKE_OFFLINE__) {
  try {
    bootSnowflakeSanctuary();
  } catch (error) {
    console.error(error);
    showError('無法啟動 Yorktown。請用支援 WebGL 2 的瀏覽器，並確認已開啟硬體加速。');
  }
}
