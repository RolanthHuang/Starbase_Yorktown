// Yorktown · Snowflake Sanctuary — renderer, HDR bloom pipeline, adaptive quality, moods, UI and main loop.
import * as THREE from '../vendor/three.module.js';
import { EffectComposer } from '../vendor/addons/postprocessing/EffectComposer.js';
import { RenderPass } from '../vendor/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '../vendor/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '../vendor/addons/postprocessing/OutputPass.js';
import { ShaderPass } from '../vendor/addons/postprocessing/ShaderPass.js';

// Guards the HDR buffer against Inf/NaN (e.g. GGX highlight overflow in half-float) before bloom spreads it
const SanitizeShader = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; bool bad = any(isnan(c)) || any(isinf(c)) || !(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b); c = bad ? vec3(0.0) : clamp(c, vec3(0.0), vec3(40.0)); gl_FragColor = vec4(c, 1.0); }',
};
import { createMaterialLibrary, createCanvasEnv, captureStationEnv } from './core/materials.mjs';
import { GU } from './core/shader-lib.mjs';
import { buildYorktownSnowflakeWorld } from './atrium/yorktown-snowflake.mjs';
import { SereneCameraRig, PRESETS } from './controls/serene-rig.mjs';
import { CinematicScoreController } from './audio/cinematic-score.mjs';

const $ = (id) => document.getElementById(id);

const LIGHT_MOODS = [
  {
    id: 'snowflake', label: '雪花星光 (推薦)', elev: 0.46, azim: 0.72,
    sunHex: 0xf4faff, sunInt: 3.1, hemiSky: 0xd4f1ff, hemiGnd: 0x7a96ab, hemiInt: 0.18,
    fillHex: 0x9fe6ff, fillInt: 0.45, coreHex: 0xcfefff, coreInt: 60,
    fogHex: 0x16324d, fogDens: 0.00085, exp: 0.9, envI: 1.0, night: 0.32, glow: 1.0, haloMult: 1.0,
    domeZenith: 0x1b527d, domeHorizon: 0x8be0f5, coronaHex: 0x9beaff,
  },
  {
    id: 'dawn', label: '晨光烏托邦', elev: 0.24, azim: 0.30,
    sunHex: 0xffe2bc, sunInt: 3.2, hemiSky: 0xc2e2f7, hemiGnd: 0x877768, hemiInt: 0.16,
    fillHex: 0x9ed8f5, fillInt: 0.42, coreHex: 0xffe9cf, coreInt: 55,
    fogHex: 0x223850, fogDens: 0.00095, exp: 0.92, envI: 1.0, night: 0.2, glow: 0.95, haloMult: 0.95,
    domeZenith: 0x24496e, domeHorizon: 0xb0d9e8, coronaHex: 0xffdeb0,
  },
  {
    id: 'nocturne', label: '深空星雲夜', elev: 0.16, azim: 2.35,
    sunHex: 0xaadfff, sunInt: 0.75, hemiSky: 0x5288b5, hemiGnd: 0x273a4f, hemiInt: 0.08,
    fillHex: 0x7ccfff, fillInt: 0.22, coreHex: 0xbfe8ff, coreInt: 42,
    fogHex: 0x0b1a2e, fogDens: 0.00092, exp: 0.88, envI: 0.38, night: 1.0, glow: 1.25, haloMult: 1.4,
    domeZenith: 0x0d2644, domeHorizon: 0x4ea3cc, coronaHex: 0x76ddff,
  },
];

const QUALITY = {
  ultra:    { label: '極致', maxDpr: 2.0, msaa: 4, bloom: true, shadow: 4096, lod: 1.35 },
  balanced: { label: '平衡', maxDpr: 1.5, msaa: 4, bloom: true, shadow: 4096, lod: 1.0 },
  smooth:   { label: '流暢', maxDpr: 1.0, msaa: 2, bloom: true, shadow: 2048, lod: 0.72 },
};
const Q_ORDER = ['auto', 'ultra', 'balanced', 'smooth'];
const Q_KEY = 'yorktown-quality-v2';

function showError(msg) {
  const el = $('errBanner');
  if (!el) return;
  el.style.display = 'block';
  el.textContent = msg;
}

export async function bootSnowflakeSanctuary() {
  const loadMsg = (t) => { const el = $('loadMsg'); if (el) el.textContent = t; };
  const canvas = $('glCanvas');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
  } catch (e) {
    showError('此瀏覽器無法建立 WebGL2，請使用最新版 Chrome / Safari / Edge。');
    throw e;
  }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.info.autoReset = false;

  let qMode = 'auto';
  try { const s = localStorage.getItem(Q_KEY); if (Q_ORDER.includes(s)) qMode = s; } catch (_e) {}
  let tier = qMode === 'auto' ? 'balanced' : qMode;
  let dprScale = 1.0;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02060f);
  scene.fog = new THREE.FogExp2(0x16324d, 0.00085);
  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.5, 6000);

  loadMsg('建立材質與反射環境…');
  await new Promise((r) => setTimeout(r, 0));
  let canvasEnv = createCanvasEnv(renderer, 'snowflake', 0.46, 0.72);
  scene.environment = canvasEnv;

  const sun = new THREE.DirectionalLight(0xf4faff, 2.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(QUALITY[tier].shadow, QUALITY[tier].shadow);
  sun.shadow.camera.near = 250;
  sun.shadow.camera.far = 980;
  const sc = 285;
  Object.assign(sun.shadow.camera, { left: -sc, right: sc, top: sc, bottom: -sc });
  sun.shadow.bias = -0.0003;
  sun.shadow.normalBias = 0.35;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xd4f1ff, 0x7a96ab, 0.32);
  const fill = new THREE.DirectionalLight(0x9fe6ff, 0.55);
  const coreLight = new THREE.PointLight(0xcfefff, 95, 0, 1.0);
  scene.add(hemi, fill, coreLight);

  const mats = createMaterialLibrary(renderer);
  loadMsg('生成雪花星港：外殼、雪花臂、星港核心、三軸水岸都會…');
  await new Promise((r) => setTimeout(r, 0));
  const lodBase = { heroNear: 150, treeNear: 95, roofNear: 150, slabNear: 110 };
  const world = buildYorktownSnowflakeWorld(scene, mats, new THREE.Vector3(0.5, 0.6, 0.4).normalize(), camera, lodBase);
  console.log('[yorktown] build timings (ms):', JSON.stringify(world.timings));

  const rig = new SereneCameraRig(camera);
  const music = new CinematicScoreController($('bgmAudio'));

  // ---------------- post-processing
  const rtSize = new THREE.Vector2();
  renderer.getDrawingBufferSize(rtSize);
  const rt = new THREE.WebGLRenderTarget(Math.max(1, rtSize.x), Math.max(1, rtSize.y), { type: THREE.HalfFloatType, samples: QUALITY[tier].msaa });
  const composer = new EffectComposer(renderer, rt);
  const renderPass = new RenderPass(scene, camera);
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.42, 1.55);
  const sanitize = new ShaderPass(SanitizeShader);
  const outPass = new OutputPass();
  composer.addPass(renderPass);
  composer.addPass(sanitize);
  composer.addPass(bloom);
  composer.addPass(outPass);

  let moodIdx = 0;
  let dreamyGlow = true;
  let curDpr = 1;

  const toast = (msg) => {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2600);
  };

  const applySize = () => {
    const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
    const Qt = QUALITY[tier];
    let dpr = Math.min(window.devicePixelRatio || 1, Qt.maxDpr) * dprScale;
    const maxPx = tier === 'ultra' ? 9.0e6 : 5.2e6;
    if (w * h * dpr * dpr > maxPx) dpr = Math.sqrt(maxPx / (w * h));
    dpr = Math.max(0.5, dpr);
    curDpr = dpr;
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };

  const applyTier = (name, silent = false) => {
    tier = name;
    const Qt = QUALITY[tier];
    for (const r of [composer.renderTarget1, composer.renderTarget2]) { if (r.samples !== Qt.msaa) { r.samples = Qt.msaa; r.dispose(); } }
    bloom.enabled = Qt.bloom;
    world.lod.radiusScale = Qt.lod;
    world.lod.update(true);
    if (sun.shadow.mapSize.x !== Qt.shadow) {
      sun.shadow.mapSize.set(Qt.shadow, Qt.shadow);
      if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
      bakeShadows();
    }
    applySize();
    $('btnQuality').textContent = `畫質：${qMode === 'auto' ? '自動 · ' + Qt.label : Qt.label}`;
    if (!silent) toast(`畫質：${qMode === 'auto' ? '自動（' + Qt.label + '）' : Qt.label}`);
  };

  const bakeShadows = () => {
    world.lod.setForceFar(true);
    renderer.shadowMap.needsUpdate = true;
    renderer.setRenderTarget(composer.readBuffer);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    world.lod.setForceFar(false);
  };

  let stationEnv = null;
  const captureEnv = () => {
    const prev = stationEnv;
    scene.environment = canvasEnv;
    try {
      stationEnv = captureStationEnv(renderer, scene, new THREE.Vector3(0, 0, 0), world.envHide());
      scene.environment = stationEnv;
    } catch (e) {
      console.warn('env capture failed, using gradient env', e);
      stationEnv = null;
      scene.environment = canvasEnv;
    }
    if (prev) prev.dispose();
  };

  const applyMood = (idx, rebuildEnv = true) => {
    moodIdx = idx;
    const m = LIGHT_MOODS[idx];
    const sunDir = new THREE.Vector3(Math.cos(m.azim) * Math.cos(m.elev * Math.PI * 0.5), Math.sin(m.elev * Math.PI * 0.5), Math.sin(m.azim) * Math.cos(m.elev * Math.PI * 0.5)).normalize();
    sun.position.copy(sunDir).multiplyScalar(600);
    sun.target.position.set(0, 0, 0);
    sun.color.setHex(m.sunHex); sun.intensity = m.sunInt;
    fill.position.copy(sunDir).multiplyScalar(-500).add(new THREE.Vector3(0, -120, 0));
    fill.color.setHex(m.fillHex); fill.intensity = m.fillInt;
    hemi.color.setHex(m.hemiSky); hemi.groundColor.setHex(m.hemiGnd); hemi.intensity = m.hemiInt;
    coreLight.color.setHex(m.coreHex); coreLight.intensity = m.coreInt;
    scene.fog.color.setHex(m.fogHex);
    renderer.toneMappingExposure = m.exp;
    scene.environmentIntensity = m.envI;
    GU.uNight.value = m.night;
    const gMult = dreamyGlow ? 1.15 : 0.8;
    mats.setGlow(m.glow * gMult);
    GU.uSelfLum.value.setHex(0x9ac8e0).multiplyScalar(0.03 * gMult * (0.5 + 0.8 * m.night));
    bloom.strength = dreamyGlow ? 0.5 : 0.3;
    world.setHaloScale(m.haloMult * gMult);
    world.updateSun(sunDir, m);
    if (rebuildEnv) {
      const old = canvasEnv;
      canvasEnv = createCanvasEnv(renderer, m.id, m.elev, m.azim);
      old.dispose();
      captureEnv();
      bakeShadows();
    }
    $('btnMood').textContent = `光影：${m.label}`;
  };

  // ---------------- UI wiring
  const setActiveCamUI = (key, caption) => {
    document.querySelectorAll('.cam-btn').forEach((b) => b.classList.toggle('active', b.dataset.cam === key));
    $('captionBar').textContent = caption || '';
    $('glideTools').style.display = key === 'glide' ? 'flex' : 'none';
  };
  for (const [k, p] of Object.entries(PRESETS)) {
    const btn = $(`cam_${k}`);
    if (btn) btn.onclick = () => { music.onFirstGesture(); rig.applyPreset(k, false); setActiveCamUI(k, p.desc); };
  }
  $('cam_tour').onclick = () => { music.onFirstGesture(); rig.enterAutoTour(); setActiveCamUI('tour', '電影自動巡航：從深空雪花全景沿雪花臂滑入穹頂、掠過星港核心與水岸大道，再沿 90° 拱臂升起（拖曳可隨時接管）'); };
  $('cam_stroll').onclick = () => { music.onFirstGesture(); rig.enterStrollMode(); setActiveCamUI('stroll', '水岸林蔭漫步：WASD 散步（Shift 加速）、滑鼠拖曳仰望頭頂倒懸都會與發光天橋'); };
  $('cam_glide').onclick = () => { music.onFirstGesture(); rig.enterGlideMode(); setActiveCamUI('glide', '自由滑行：WASD 飛行、Space/C 升降（可直飛球外看雪花臂）、R 對齊最近環形臂'); };
  $('btnAlignArm').onclick = () => { music.onFirstGesture(); const near = rig.alignToNearestArm(); toast(`已校準重力：${near.name}`); };
  $('btnAutoAlign').onclick = () => {
    music.onFirstGesture();
    rig.autoGravityAlign = !rig.autoGravityAlign;
    $('btnAutoAlign').textContent = rig.autoGravityAlign ? '自動重力對齊：開' : '自動重力對齊：關';
    $('btnAutoAlign').classList.toggle('active', rig.autoGravityAlign);
  };
  $('btnMood').onclick = () => { music.onFirstGesture(); applyMood((moodIdx + 1) % LIGHT_MOODS.length); toast(`光影：${LIGHT_MOODS[moodIdx].label}`); };
  $('btnGlow').onclick = () => {
    dreamyGlow = !dreamyGlow;
    $('btnGlow').textContent = dreamyGlow ? '柔和自發光：夢幻' : '柔和自發光：清透';
    applyMood(moodIdx, false);
  };
  $('btnMusic').onclick = () => { $('btnMusic').textContent = music.cycleMode(); };
  $('btnHud').onclick = () => document.body.classList.toggle('hud-hidden');
  $('btnQuality').onclick = () => {
    qMode = Q_ORDER[(Q_ORDER.indexOf(qMode) + 1) % Q_ORDER.length];
    try { localStorage.setItem(Q_KEY, qMode); } catch (_e) {}
    dprScale = 1;
    applyTier(qMode === 'auto' ? 'balanced' : qMode);
  };

  // ---------------- input
  const keys = new Set();
  let dragging = false, isRight = false, lastX = 0, lastY = 0;
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointerdown', (e) => { music.onFirstGesture(); dragging = true; isRight = e.button === 2; lastX = e.clientX; lastY = e.clientY; });
  window.addEventListener('pointermove', (e) => { if (!dragging) return; rig.onPointerDrag(e.clientX - lastX, e.clientY - lastY, isRight); lastX = e.clientX; lastY = e.clientY; });
  window.addEventListener('pointerup', () => { dragging = false; });
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); rig.onWheel(e.deltaY); }, { passive: false });
  window.addEventListener('blur', () => keys.clear());
  document.addEventListener('visibilitychange', () => { if (document.hidden) keys.clear(); });
  window.addEventListener('keydown', (e) => {
    music.onFirstGesture();
    const map = { Digit1: 'cam_snowflake', Digit2: 'cam_atrium', Digit3: 'cam_living', Digit4: 'cam_vertical', Digit5: 'cam_tour', Digit6: 'cam_dendrite', KeyF: 'cam_glide', KeyR: 'btnAlignArm', KeyH: 'btnHud', KeyQ: 'btnQuality' };
    if (e.code === 'KeyW' && e.altKey) { $('cam_stroll').click(); return; }
    if (map[e.code] && $(map[e.code])) { $(map[e.code]).click(); return; }
    keys.add(e.code);
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('resize', applySize);

  // ---------------- first frame: size, compile, env capture, shadows
  applySize();
  rig.applyPreset('atrium', true);
  rig.update(0.016, keys, false);
  world.update(0, camera, 600, curDpr);
  world.lod.update(true);
  loadMsg('編譯著色器（首次載入較久）…');
  try {
    renderer.setRenderTarget(composer.readBuffer);
    if (renderer.compileAsync) await renderer.compileAsync(scene, camera);
    renderer.setRenderTarget(null);
  } catch (e) { console.warn('compileAsync', e); }
  loadMsg('擷取星港內部反射與陰影…');
  await new Promise((r) => setTimeout(r, 0));
  applyMood(0, true);
  applyTier(tier, true);
  setActiveCamUI('atrium', PRESETS.atrium.desc);
  $('btnMusic').textContent = music.getLabel();
  document.body.classList.add('ready');

  // debug / test hook
  window.__dbg = {
    rig, renderer, scene, camera, world, THREE,
    setPreset(k) { if (k === 'tour') rig.enterAutoTour(); else rig.applyPreset(k, true); },
    extraStats() { return { lod: world.lod.stats, dpr: curDpr, tier, buildings: world.buildingCount, heroes: world.heroCount, trees: world.treeCount, bridges: world.bridgeCount }; },
  };

  // ---------------- loop + adaptive resolution
  let prev = performance.now();
  let frames = 0, fpsT0 = prev, fps = 60, elapsed = 0;
  let slowStreak = 0, fastStreak = 0, ftAcc = 0, ftN = 0;
  const projV = new THREE.Vector3();

  function loop(now) {
    requestAnimationFrame(loop);
    if (document.hidden) { prev = now; return; }
    const rawDt = (now - prev) / 1000;
    const dt = Math.min(0.05, rawDt);
    prev = now;
    elapsed += dt;
    ftAcc += rawDt; ftN++;

    rig.update(dt, keys, dragging);
    const dC = camera.position.length();
    const outFactor = THREE.MathUtils.clamp((dC - 262) / 80, 0, 1);
    scene.fog.density = LIGHT_MOODS[moodIdx].fogDens * (1 - outFactor * 0.92);
    const near = dC > 300 ? THREE.MathUtils.clamp((dC - 300) * 0.012, 0.5, 6) : 0.5;
    if (Math.abs(camera.near - near) > 0.05) { camera.near = near; camera.updateProjectionMatrix(); }

    projV.set(0, 0, 0);
    const pxScale = renderer.domElement.height * camera.projectionMatrix.elements[5] * 0.5;
    world.update(elapsed, camera, pxScale, curDpr);

    renderer.info.reset();
    composer.render(dt);

    frames++;
    if (now - fpsT0 >= 1000) {
      fps = Math.round((frames * 1000) / (now - fpsT0));
      const avg = (ftAcc / Math.max(1, ftN)) * 1000;
      frames = 0; fpsT0 = now; ftAcc = 0; ftN = 0;
      if (qMode === 'auto') {
        if (avg > 19.5) { slowStreak++; fastStreak = 0; } else if (avg < 13.5) { fastStreak++; slowStreak = 0; } else { slowStreak = 0; fastStreak = 0; }
        if (slowStreak >= 2) {
          slowStreak = 0;
          if (dprScale > 0.62) { dprScale = Math.max(0.6, dprScale - 0.1); applySize(); }
          else if (tier === 'ultra') { dprScale = 1; applyTier('balanced'); }
          else if (tier === 'balanced') { dprScale = 0.9; applyTier('smooth'); }
        } else if (fastStreak >= 3) {
          fastStreak = 0;
          if (dprScale < 1) { dprScale = Math.min(1, dprScale + 0.05); applySize(); }
        }
      }
      const info = renderer.info.render;
      $('perfBadge').textContent = `${fps} FPS · ${QUALITY[tier].label} ${curDpr.toFixed(2)}x · ${rig.nearestArmLabel} · 建築 ${world.buildingCount} 棟 · DC ${info.calls} · ${(info.triangles / 1e6).toFixed(2)}M△`;
    }
  }
  requestAnimationFrame(loop);
}

if (typeof window !== 'undefined' && !window.__YORKTOWN_SNOWFLAKE_OFFLINE__) {
  bootSnowflakeSanctuary().catch((e) => { console.error(e); showError('載入失敗：' + (e && e.message ? e.message : e)); });
}
