import * as THREE from '../../vendor/three.module.js';

function surface(size, paint, aniso) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  paint(ctx);
  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = aniso;
  return map;
}

function windowAtlas(aniso) {
  const size = 512;
  const cell = 64;
  const emit = (ctx) => {
    ctx.fillStyle = '#050b13';
    ctx.fillRect(0, 0, size, size);
    for (let floor = 0; floor < 8; floor++) {
      for (let bay = 0; bay < 8; bay++) {
        const unit = (floor * 37 + bay * 13 + floor * bay * 7) % 29;
        const x = bay * cell, y = floor * cell;
        const lit = unit < 18 && bay !== (floor * 3) % 8;
        if (!lit) continue;
        const glow = ctx.createLinearGradient(x, y + 7, x, y + 52);
        glow.addColorStop(0, unit % 4 === 0 ? '#8bbac2' : '#e5b371');
        glow.addColorStop(0.55, unit % 4 === 0 ? '#7299a6' : '#b87441');
        glow.addColorStop(1, '#393740');
        ctx.fillStyle = glow;
        ctx.fillRect(x + 6, y + 7, 50, 45);
        ctx.fillStyle = '#17202a';
        ctx.fillRect(x + 25, y + 32 + unit % 10, 19, 20 - unit % 10);
        ctx.fillRect(x + 43, y + 42, 10, 10);
        ctx.fillRect(x + 29, y + 7, 3, 45);
        ctx.fillStyle = unit % 4 === 0 ? '#b5e2e8' : '#ffe2a6';
        ctx.fillRect(x + 9, y + 9, 12 + unit % 14, 2);
      }
    }
  };
  const emissiveMap = surface(size, emit, aniso);
  const map = surface(size, (ctx) => {
    ctx.fillStyle = '#8ea0aa';
    ctx.fillRect(0, 0, size, size);
    for (let floor = 0; floor < 8; floor++) {
      for (let bay = 0; bay < 8; bay++) {
        const x = bay * cell, y = floor * cell;
        ctx.fillStyle = '#394d60';
        ctx.fillRect(x + 4, y + 5, 54, 49);
        ctx.fillStyle = '#58778a';
        ctx.fillRect(x + 7, y + 7, 49, 34);
        ctx.fillStyle = '#294759';
        ctx.fillRect(x + 7, y + 36, 49, 16);
        ctx.fillStyle = '#b3c0c4';
        ctx.fillRect(x + 28, y + 5, 3, 49);
        ctx.fillRect(x + 1, y + 57, cell - 2, 4);
        ctx.fillStyle = '#526879';
        ctx.fillRect(x + 2, y + 61, cell - 2, 2);
      }
    }
  }, aniso);
  return { map, emissiveMap };
}

function utilityTextures(aniso) {
  const solar = surface(256, (ctx) => {
    ctx.fillStyle = '#294c70';
    ctx.fillRect(0, 0, 256, 256);
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 4; col++) {
        const x = col * 64, y = row * 32;
        ctx.fillStyle = ['#193757', '#224268', '#23365a'][(row * 3 + col * 7 + row * col) % 3];
        ctx.fillRect(x + 1, y + 1, 62, 30);
        ctx.fillStyle = '#496687';
        for (let i = 3; i < 62; i += 5) ctx.fillRect(x + i, y + 2, 1, 28);
        ctx.fillStyle = '#ac8e66';
        ctx.fillRect(x + 31, y + 1, 1, 30);
      }
    }
  }, aniso);
  const vent = surface(128, (ctx) => {
    ctx.fillStyle = '#192735';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 128; i += 16) {
      ctx.fillStyle = '#7d98ae';
      ctx.fillRect(3, i, 122, 3);
      ctx.fillStyle = '#3f5267';
      ctx.fillRect(3, i + 3, 122, 5);
    }
    ctx.fillStyle = '#c0b3a0';
    ctx.fillRect(0, 0, 2, 128);
    ctx.fillRect(126, 0, 2, 128);
  }, aniso);
  const caution = surface(128, (ctx) => {
    ctx.fillStyle = '#273847';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#e7b770';
    for (let x = -128; x < 128; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 28, 0);
      ctx.lineTo(x + 156, 128);
      ctx.lineTo(x + 128, 128);
      ctx.fill();
    }
  }, aniso);
  const enamel = surface(512, (ctx) => {
    ctx.fillStyle = '#8496a7';
    ctx.fillRect(0, 0, 512, 512);
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 2; col++) {
        const x = col * 256, y = row * 256;
        const tone = ['#c1ced6', '#d5dce1', '#c9d4dc', '#bbc9d3'][row * 2 + col];
        ctx.fillStyle = tone;
        ctx.fillRect(x + 4, y + 4, 248, 247);
        ctx.strokeStyle = 'rgba(241,247,249,0.72)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 5, y + 5, 245, 243);
        ctx.strokeStyle = 'rgba(53,72,91,0.27)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 9, y + 9, 237, 235);
        for (const [u, v] of [[15, 15], [240, 15], [15, 238], [240, 238]]) {
          ctx.beginPath();
          ctx.arc(x + u, y + v, 2.6, 0, Math.PI * 2);
          ctx.fillStyle = '#6b8095';
          ctx.fill();
          ctx.fillStyle = '#eff7f6';
          ctx.fillRect(x + u - 1, y + v - 1.8, 2.7, 1);
        }
        ctx.fillStyle = 'rgba(48,72,88,0.17)';
        ctx.fillRect(x + 18, y + 223, 27, 2);
        ctx.fillRect(x + 18, y + 230, 15, 1.4);
      }
    }
    for (let p = 0; p < 6800; p++) {
      const x = (p * 157 + Math.floor(p / 13) * 83) % 512;
      const y = (p * 79 + Math.floor(p / 7) * 37) % 512;
      ctx.fillStyle = p % 2 ? 'rgba(40,57,68,0.043)' : 'rgba(255,255,255,0.075)';
      ctx.fillRect(x, y, 1 + (p % 4 === 0 ? 1 : 0), 1);
    }
  }, aniso);
  const radiator = surface(256, (ctx) => {
    ctx.fillStyle = '#778e9e';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 8; i++) {
      const x = i * 32 + 2;
      ctx.fillStyle = i % 2 ? '#c0cbd1' : '#b9c7d1';
      ctx.fillRect(x, 3, 28, 250);
      ctx.fillStyle = '#879eae';
      ctx.fillRect(x + 3, 5, 1, 246);
      ctx.fillRect(x + 23, 5, 2, 246);
      ctx.fillStyle = '#dce6ea';
      ctx.fillRect(x + 5, 5, 1.2, 246);
    }
    ctx.fillStyle = '#7890a3';
    for (let j = 0; j < 5; j++) ctx.fillRect(3, 4 + j * 61, 250, 3);
  }, aniso);
  return { solar, vent, caution, enamel, radiator };
}

export function createStationFinishes(renderer) {
  const aniso = Math.max(1, Math.min(8, renderer.capabilities.getMaxAnisotropy() || 1));
  const windows = windowAtlas(aniso);
  const textures = utilityTextures(aniso);
  return {
    urbanGlass: new THREE.MeshStandardMaterial({
      ...windows, color: 0xd1e0df, emissive: 0xffdeaa, emissiveIntensity: 0.73, roughness: 0.48,
      metalness: 0.22, envMapIntensity: 0.8,
    }),
    urbanCeramic: new THREE.MeshStandardMaterial({
      color: 0xc4d3d9, roughness: 0.64, metalness: 0.18, envMapIntensity: 0.78,
    }),
    hullPorcelain: new THREE.MeshStandardMaterial({
      map: textures.enamel, color: 0xd7e0e4, roughness: 0.56, metalness: 0.30, envMapIntensity: 0.98,
    }),
    anodizedBlue: new THREE.MeshStandardMaterial({
      color: 0x647d96, roughness: 0.42, metalness: 0.68, envMapIntensity: 1.03,
    }),
    radiatorSkin: new THREE.MeshStandardMaterial({
      map: textures.radiator, color: 0xc0ced9, roughness: 0.46, metalness: 0.55, envMapIntensity: 1.03,
    }),
    bronzeSeal: new THREE.MeshStandardMaterial({
      color: 0xb99b70, roughness: 0.42, metalness: 0.63, envMapIntensity: 1,
    }),
    hullLouvers: new THREE.MeshStandardMaterial({
      map: textures.vent, color: 0x8ea6b7, roughness: 0.65, metalness: 0.34,
    }),
    solarCell: new THREE.MeshStandardMaterial({
      map: textures.solar, color: 0xabc5eb, emissive: 0x1b3054, emissiveIntensity: 0.26,
      roughness: 0.37, metalness: 0.49,
    }),
    safetyStripe: new THREE.MeshStandardMaterial({
      map: textures.caution, color: 0xf1dbb8, roughness: 0.6, metalness: 0.2,
    }),
    windowDark: new THREE.MeshStandardMaterial({
      color: 0x203a50, roughness: 0.28, metalness: 0.36, envMapIntensity: 0.82,
      emissive: 0x1d4353, emissiveIntensity: 0.24,
    }),
    signalAmber: new THREE.MeshBasicMaterial({ color: 0xffc17e }),
    signalIce: new THREE.MeshBasicMaterial({ color: 0xb4f3fa }),
  };
}
