// Material library — a deliberately small set of programs (to keep shader compiles and draw-call state changes low).
// Detail comes from procedural shaders (shader-lib.mjs), not from texture atlases.
import * as THREE from '../../vendor/three.module.js';
import { patchFacade, patchClad, patchDeck, patchHull, patchWater, patchTraffic, GU } from './shader-lib.mjs';

export function createSoftGlowTexture() {
  const S = 128;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0.00, 'rgba(255,255,255,1)');
  g.addColorStop(0.16, 'rgba(225,248,255,0.70)');
  g.addColorStop(0.42, 'rgba(155,224,255,0.20)');
  g.addColorStop(0.72, 'rgba(110,195,245,0.05)');
  g.addColorStop(1.00, 'rgba(90,170,235,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Equirectangular gradient environment (used until the in-station cube capture is ready, and as fallback)
export function createCanvasEnv(renderer, preset = 'snowflake', sunElevation = 0.44, sunAzimuth = 0.68) {
  const w = 1024, h = 512;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, h);
  const stops = preset === 'nocturne'
    ? ['#071224', '#143054', '#2f658e', '#7dbad6', '#354f6b', '#0e1928']
    : preset === 'dawn'
      ? ['#132742', '#36648a', '#9dc9df', '#ffebd0', '#c2d3de', '#2a3c4f']
      : ['#0b1e36', '#21527a', '#7dc4e0', '#eef7fb', '#bed9e6', '#1c2f42'];
  [0, 0.24, 0.44, 0.51, 0.6, 1].forEach((t, i) => g.addColorStop(t, stops[i]));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const sx = (((sunAzimuth / (Math.PI * 2)) % 1) + 1) % 1 * w;
  const sy = (0.5 - sunElevation * 0.45) * h;
  const sg = ctx.createRadialGradient(sx, sy, 4, sx, sy, 190);
  sg.addColorStop(0, 'rgba(255,252,244,1)');
  sg.addColorStop(0.25, 'rgba(220,244,255,0.7)');
  sg.addColorStop(1, 'rgba(140,215,250,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, w, h);
  // city-light band (the station's own glow seen from inside)
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * w, y = h * (0.42 + Math.random() * 0.2);
    ctx.fillStyle = Math.random() < 0.6 ? 'rgba(255,214,160,0.55)' : 'rgba(170,236,255,0.5)';
    ctx.fillRect(x, y, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromEquirectangular(tex);
  tex.dispose();
  pmrem.dispose();
  return rt.texture;
}

// Real reflections: capture the station interior from near the centre into an HDR cube → PMREM.
export function captureStationEnv(renderer, scene, pos, hide = []) {
  const cubeRT = new THREE.WebGLCubeRenderTarget(192, { type: THREE.HalfFloatType, generateMipmaps: false });
  const cubeCam = new THREE.CubeCamera(2, 5000, cubeRT);
  cubeCam.position.copy(pos);
  const vis = hide.map((o) => o.visible);
  hide.forEach((o) => { o.visible = false; });
  const prevAuto = renderer.shadowMap.autoUpdate;
  renderer.shadowMap.autoUpdate = false;
  cubeCam.update(renderer, scene);
  renderer.shadowMap.autoUpdate = prevAuto;
  hide.forEach((o, i) => { o.visible = vis[i]; });
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromCubemap(cubeRT.texture).texture;
  pmrem.dispose();
  cubeRT.dispose();
  return env;
}

export function createMaterialLibrary(renderer) {
  const maxAniso = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;
  void maxAniso;
  const glowTex = createSoftGlowTexture();

  const facade = patchFacade(new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.3, metalness: 0.3, envMapIntensity: 1.0,
  }));
  const clad = patchClad(new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.4, metalness: 0.15, envMapIntensity: 0.62,
  }));
  const glow = new THREE.MeshBasicMaterial({ vertexColors: true, color: 0xffffff });
  const glass = new THREE.MeshStandardMaterial({
    color: 0xffffff, vertexColors: true, roughness: 0.04, metalness: 0.1, envMapIntensity: 1.7,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.DoubleSide,
    emissive: new THREE.Color(0x5fc4e6), emissiveIntensity: 0.08,
  });
  const foliage = new THREE.MeshStandardMaterial({
    color: 0xffffff, vertexColors: true, roughness: 0.82, metalness: 0.0, envMapIntensity: 0.55,
    emissive: new THREE.Color(0x0c2418), emissiveIntensity: 0.35,
  });
  const water = patchWater(new THREE.MeshStandardMaterial({
    color: 0x12505f, roughness: 0.05, metalness: 0.05, envMapIntensity: 1.8,
  }));
  const deck = patchDeck(new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.6, metalness: 0.05, envMapIntensity: 0.55,
  }));
  const hull = patchHull(new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.38, metalness: 0.55, envMapIntensity: 1.2,
  }));
  const lattice = new THREE.MeshStandardMaterial({
    color: 0xe4eef5, roughness: 0.26, metalness: 0.62, envMapIntensity: 1.35,
    emissive: new THREE.Color(0x6fb6d8), emissiveIntensity: 0.10,
  });
  // GPU traffic
  const tBodyArm = patchTraffic(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.22, metalness: 0.45, envMapIntensity: 1.4 }), 'arm');
  const tGlowArm = patchTraffic(new THREE.MeshBasicMaterial({ vertexColors: true }), 'arm');
  const tBodyOrbit = patchTraffic(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, metalness: 0.5, envMapIntensity: 1.4 }), 'orbit');
  const tGlowOrbit = patchTraffic(new THREE.MeshBasicMaterial({ vertexColors: true }), 'orbit');
  const tBodyBoat = patchTraffic(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.3, envMapIntensity: 1.3 }), 'boat');
  const tGlowBoat = patchTraffic(new THREE.MeshBasicMaterial({ vertexColors: true }), 'boat');

  const lib = {
    glowTex, facade, clad, glow, glass, foliage, water, deck, hull, lattice,
    tBodyArm, tGlowArm, tBodyOrbit, tGlowOrbit, tBodyBoat, tGlowBoat,
    glowMaterials: [glow, tGlowArm, tGlowOrbit, tGlowBoat],
    setGlow(mult) {
      GU.uGlow.value = mult;
      for (const m of lib.glowMaterials) m.color.setScalar(mult);
    },
  };
  return lib;
}
