// Futuristic Soft-Glow PBR Library: Pearlescent Ceramic Cladding, Warm Habitable Self-Illumination & Dreamy Orbital Reflections
import * as THREE from '../../vendor/three.module.js';

function heightCanvasToNormalTexture(heightCanvas, strength = 1.9, maxAniso = 8) {
  const w = heightCanvas.width, h = heightCanvas.height;
  const src = heightCanvas.getContext('2d').getImageData(0, 0, w, h).data;
  const outCanvas = document.createElement('canvas');
  outCanvas.width = w; outCanvas.height = h;
  const outCtx = outCanvas.getContext('2d');
  const dstImg = outCtx.createImageData(w, h);
  const dst = dstImg.data;

  const sample = (x, y) => {
    const wx = ((x % w) + w) % w;
    const wy = ((y % h) + h) % h;
    return src[(wy * w + wx) * 4] / 255.0;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1), t = sample(x, y - 1), tr = sample(x + 1, y - 1);
      const l  = sample(x - 1, y),                           r  = sample(x + 1, y);
      const bl = sample(x - 1, y + 1), b = sample(x, y + 1), br = sample(x + 1, y + 1);
      const dx = (tr + 2 * r + br) - (tl + 2 * l + bl);
      const dy = (bl + 2 * b + br) - (tl + 2 * t + tr);
      let nx = -dx * strength;
      let ny = -dy * strength;
      let nz = 1.0;
      const inv = 1.0 / Math.hypot(nx, ny, nz);
      nx *= inv; ny *= inv; nz *= inv;
      const idx = (y * w + x) * 4;
      dst[idx]     = Math.round((nx * 0.5 + 0.5) * 255);
      dst[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      dst[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }
  outCtx.putImageData(dstImg, 0, 0);
  const tex = new THREE.CanvasTexture(outCanvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAniso;
  return tex;
}

// Soft radial glow sprite texture for zero-FPS-cost dreamy sci-fi bloom halos!
export function createSoftGlowTexture() {
  const S = 128;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0.00, 'rgba(255, 255, 255, 1.00)');
  g.addColorStop(0.18, 'rgba(225, 248, 255, 0.72)');
  g.addColorStop(0.45, 'rgba(155, 224, 255, 0.22)');
  g.addColorStop(0.75, 'rgba(110, 195, 245, 0.05)');
  g.addColorStop(1.00, 'rgba(90, 170, 235, 0.00)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createOrbitalEnvMap(renderer, preset = 'snowflake', sunElevation = 0.44, sunAzimuth = 0.68) {
  const w = 1024, h = 512;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 0, h);
  if (preset === 'nocturne') {
    g.addColorStop(0.00, '#071224');
    g.addColorStop(0.26, '#143054');
    g.addColorStop(0.46, '#2f658e');
    g.addColorStop(0.52, '#7dbad6');
    g.addColorStop(0.62, '#354f6b');
    g.addColorStop(1.00, '#0e1928');
  } else if (preset === 'dawn') {
    g.addColorStop(0.00, '#132742');
    g.addColorStop(0.24, '#36648a');
    g.addColorStop(0.44, '#9dc9df');
    g.addColorStop(0.51, '#ffebd0');
    g.addColorStop(0.60, '#c2d3de');
    g.addColorStop(1.00, '#2a3c4f');
  } else {
    // Snowflake Aurora: luminous crystalline pearl-cyan orbital sanctuary!
    g.addColorStop(0.00, '#0b1e36');
    g.addColorStop(0.22, '#21527a');
    g.addColorStop(0.42, '#7dc4e0');
    g.addColorStop(0.50, '#eef7fb');
    g.addColorStop(0.58, '#bed9e6');
    g.addColorStop(0.78, '#4e6c82');
    g.addColorStop(1.00, '#1c2f42');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Delicate luminous snowflake lattice reflections
  ctx.strokeStyle = preset === 'nocturne' ? 'rgba(150, 232, 255, 0.26)' : 'rgba(235, 250, 255, 0.30)';
  ctx.lineWidth = 2.0;
  for (let i = 0; i < 16; i++) {
    const x = (i / 16) * w;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 90, h * 0.56); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - 90, h * 0.56); ctx.stroke();
  }

  const sx = ((sunAzimuth / (Math.PI * 2)) % 1 + 1) % 1 * w;
  const sy = (0.5 - sunElevation * 0.45) * h;
  const sunGlow = ctx.createRadialGradient(sx, sy, 4, sx, sy, 185);
  if (preset === 'nocturne') {
    sunGlow.addColorStop(0.00, 'rgba(215, 245, 255, 0.92)');
    sunGlow.addColorStop(0.28, 'rgba(120, 215, 255, 0.52)');
    sunGlow.addColorStop(1.00, 'rgba(90, 175, 255, 0.0)');
  } else if (preset === 'dawn') {
    sunGlow.addColorStop(0.00, 'rgba(255, 248, 232, 1.0)');
    sunGlow.addColorStop(0.22, 'rgba(255, 222, 168, 0.85)');
    sunGlow.addColorStop(0.55, 'rgba(255, 200, 148, 0.28)');
    sunGlow.addColorStop(1.00, 'rgba(255, 190, 130, 0.0)');
  } else {
    sunGlow.addColorStop(0.00, 'rgba(255, 254, 250, 1.0)');
    sunGlow.addColorStop(0.18, 'rgba(222, 248, 255, 0.85)');
    sunGlow.addColorStop(0.52, 'rgba(162, 226, 250, 0.30)');
    sunGlow.addColorStop(1.00, 'rgba(140, 215, 250, 0.0)');
  }
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, w, h);

  // Soft opposite warm bounce so alabaster buildings always feel inviting, never harsh dark
  const cx = (sx + w * 0.5) % w;
  const bounce = ctx.createRadialGradient(cx, h * 0.45, 10, cx, h * 0.45, 210);
  bounce.addColorStop(0.0, preset === 'nocturne' ? 'rgba(255, 210, 150, 0.28)' : 'rgba(255, 236, 205, 0.34)');
  bounce.addColorStop(1.0, 'rgba(255, 230, 190, 0.0)');
  ctx.fillStyle = bounce;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromEquirectangular(tex);
  tex.dispose();
  pmrem.dispose();
  return envRT.texture;
}

// Warm-Habitable + Futuristic Sci-Fi 22-Floor Curtain Wall Atlas
// Combines cozy illuminated residences (warm cream/amber/honey), translucent curtains, indoor garden greens,
// and delicate soft cyan Federation light-piping along mechanical/sky-terrace bands!
function makeHabitableCurtainWall(maxAniso) {
  const S = 1024;
  const diffC = document.createElement('canvas'); diffC.width = diffC.height = S;
  const dctx = diffC.getContext('2d');
  const roughC = document.createElement('canvas'); roughC.width = roughC.height = S;
  const rctx = roughC.getContext('2d');
  const hgtC = document.createElement('canvas'); hgtC.width = hgtC.height = S;
  const hctx = hgtC.getContext('2d');
  const emC = document.createElement('canvas'); emC.width = emC.height = S;
  const ectx = emC.getContext('2d');

  // Sleek pearlescent silver-white architectural frame
  dctx.fillStyle = '#c4d2dc'; dctx.fillRect(0, 0, S, S);
  rctx.fillStyle = '#525252'; rctx.fillRect(0, 0, S, S);
  hctx.fillStyle = '#efefef'; hctx.fillRect(0, 0, S, S);
  ectx.fillStyle = '#040910'; ectx.fillRect(0, 0, S, S);

  const floors = 22, bays = 16;
  const fh = S / floors, bw = S / bays;

  for (let f = 0; f < floors; f++) {
    const y = f * fh;
    const isSkyLounge = (f === 0 || f === 11); // Luminous sky-terrace & soft sci-fi light band every 11 floors!

    if (isSkyLounge) {
      // Sleek Federation panoramic sky-lounge floor with soft continuous cyan-pearl light strip
      const lg = dctx.createLinearGradient(0, y, 0, y + fh);
      lg.addColorStop(0.0, '#dce8f0');
      lg.addColorStop(0.24, '#477694');
      lg.addColorStop(0.76, '#2f5873');
      lg.addColorStop(1.0, '#c8d8e3');
      dctx.fillStyle = lg;
      dctx.fillRect(0, y, S, fh);
      rctx.fillStyle = '#202020';
      rctx.fillRect(0, y, S, fh);
      hctx.fillStyle = '#484848';
      hctx.fillRect(0, y, S, fh);

      // Soft futuristic luminous cove line across the floor ceiling
      const eg = ectx.createLinearGradient(0, y + 3, 0, y + fh * 0.55);
      eg.addColorStop(0.0, '#9cf4ff');
      eg.addColorStop(0.35, '#469eb8');
      eg.addColorStop(1.0, '#102432');
      ectx.fillStyle = eg;
      ectx.fillRect(0, y + 4, S, fh * 0.45);
      continue;
    }

    // Soft pearl-ivory spandrel slab with subtle warm indirect under-slab cove glow!
    const spG = dctx.createLinearGradient(0, y, 0, y + fh * 0.25);
    spG.addColorStop(0.0, '#eef3f7');
    spG.addColorStop(0.55, '#c2cfd9');
    spG.addColorStop(1.0, '#72899c');
    dctx.fillStyle = spG;
    dctx.fillRect(0, y, S, fh * 0.25);
    rctx.fillStyle = '#5c5c5c';
    rctx.fillRect(0, y, S, fh * 0.25);
    hctx.fillStyle = '#ffffff';
    hctx.fillRect(0, y, S, fh * 0.22);

    // Subtle soft ambient soffit light strip under spandrel (gives luxurious futuristic glow!)
    ectx.fillStyle = '#2d4759';
    ectx.fillRect(0, y + fh * 0.22, S, 2.5);

    for (let b = 0; b < bays; b++) {
      const x = b * bw;
      const wx = x + 3, wy = y + fh * 0.25, ww = bw - 6, wh = fh * 0.72;
      const h = ((f * 101 + b * 59) ^ (f * 23 + b * 11)) & 63;

      hctx.fillStyle = '#323232';
      hctx.fillRect(wx, wy, ww, wh);
      rctx.fillStyle = '#121212'; // Silky reflective glass
      rctx.fillRect(wx, wy, ww, wh);

      const wg = dctx.createLinearGradient(wx, wy, wx, wy + wh);
      if (h < 22) {
        // Cozy inhabited warm living room / residential suite (soft cream-gold indirect lighting!)
        const warmTint = h < 8 ? '#ffe7bd' : h < 15 ? '#f7d8a8' : '#edd5b4';
        wg.addColorStop(0.00, '#79a4bd');
        wg.addColorStop(0.18, warmTint);
        wg.addColorStop(0.68, '#b8a993');
        wg.addColorStop(1.00, '#4d5c69');
        dctx.fillStyle = wg;
        dctx.fillRect(wx, wy, ww, wh);

        // Soft glowing interior room light on emissive map (graduated, never harsh neon blocks!)
        const eg = ectx.createLinearGradient(wx, wy, wx, wy + wh);
        eg.addColorStop(0.00, h < 10 ? '#ffebca' : '#d6b482');
        eg.addColorStop(0.55, h < 10 ? '#b88f5c' : '#786246');
        eg.addColorStop(1.00, '#29221a');
        ectx.fillStyle = eg;
        ectx.fillRect(wx + 2, wy + 2, ww - 4, wh - 4);

        // Delicate translucent living room curtain on one side
        if (h % 3 === 0) {
          dctx.fillStyle = 'rgba(255, 250, 242, 0.34)';
          dctx.fillRect(wx, wy, ww * 0.30, wh);
        }
      } else if (h < 30) {
        // Indoor conservatory / soft biophilic atrium room!
        wg.addColorStop(0.00, '#85bfd1');
        wg.addColorStop(0.35, '#8ec7ba');
        wg.addColorStop(0.75, '#4c7a6c');
        wg.addColorStop(1.00, '#2a4648');
        dctx.fillStyle = wg;
        dctx.fillRect(wx, wy, ww, wh);

        const eg = ectx.createLinearGradient(wx, wy, wx, wy + wh);
        eg.addColorStop(0.00, '#a8f2f5');
        eg.addColorStop(0.55, '#468a91');
        eg.addColorStop(1.00, '#132830');
        ectx.fillStyle = eg;
        ectx.fillRect(wx + 2, wy + 2, ww - 4, wh - 4);
      } else {
        // Luminous cool pearl-sky reflective glass (soft futuristic cerulean-silver, NOT gloomy dark!)
        wg.addColorStop(0.00, '#8bbbd6');
        wg.addColorStop(0.45, '#4c7d9e');
        wg.addColorStop(0.85, '#2b526e');
        wg.addColorStop(1.00, '#1f3b52');
        dctx.fillStyle = wg;
        dctx.fillRect(wx, wy, ww, wh);

        // Faint soft futuristic blue-pearl interior ambiance even in unlit rooms
        ectx.fillStyle = h > 52 ? '#346680' : '#162b3b';
        ectx.fillRect(wx + 3, wy + 3, ww - 6, wh * 0.45);
      }

      // Sleek hairline mullion
      dctx.fillStyle = '#8fa4b5';
      dctx.fillRect(wx + ww * 0.5 - 0.8, wy, 1.6, wh);
      hctx.fillStyle = '#a8a8a8';
      hctx.fillRect(wx + ww * 0.5 - 0.8, wy, 1.6, wh);
    }
  }

  // Slender pearlescent vertical fins every 4th bay
  for (let b = 0; b <= bays; b += 4) {
    const x = b * bw;
    dctx.fillStyle = '#e6eef4';
    dctx.fillRect(x - 2, 0, 4, S);
    hctx.fillStyle = '#ffffff';
    hctx.fillRect(x - 2, 0, 4, S);
  }

  const wrap = (cv, isColor) => {
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (isColor) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    return t;
  };
  return {
    map: wrap(diffC, true),
    roughnessMap: wrap(roughC, false),
    normalMap: heightCanvasToNormalTexture(hgtC, 2.0, maxAniso),
    emissiveMap: wrap(emC, true),
  };
}

// Smooth Pearlescent Federation Ceramic-Alabaster Cladding (silky futuristic finish, zero plastic noise)
function makePearlescentCladding(maxAniso) {
  const S = 512;
  const c = document.createElement('canvas'); c.width = c.height = S;
  const ctx = c.getContext('2d');
  const h = document.createElement('canvas'); h.width = h.height = S;
  const hctx = h.getContext('2d');
  const r = document.createElement('canvas'); r.width = r.height = S;
  const rctx = r.getContext('2d');

  ctx.fillStyle = '#f2f5f7'; ctx.fillRect(0, 0, S, S);
  hctx.fillStyle = '#dcdcdc'; hctx.fillRect(0, 0, S, S);
  rctx.fillStyle = '#686868'; rctx.fillRect(0, 0, S, S);

  const rows = 10, cols = 5;
  const rh = S / rows, cw = S / cols;
  for (let ry = 0; ry < rows; ry++) {
    for (let cx = 0; cx < cols; cx++) {
      const seed = (ry * 29 + cx * 17) ^ (ry * 7);
      const v = 238 + (seed & 11);
      ctx.fillStyle = `rgb(${v - 2}, ${v}, ${v + 3})`;
      ctx.fillRect(cx * cw + 1, ry * rh + 1, cw - 2, rh - 2);
      const rv = 86 + (seed & 23);
      rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rctx.fillRect(cx * cw + 1, ry * rh + 1, cw - 2, rh - 2);
    }
    ctx.fillStyle = '#cbd6de'; ctx.fillRect(0, ry * rh, S, 1.2);
    hctx.fillStyle = '#707070'; hctx.fillRect(0, ry * rh, S, 1.5);
  }
  for (let cx = 0; cx < cols; cx++) {
    ctx.fillStyle = '#d4dee6'; ctx.fillRect(cx * cw, 0, 1.2, S);
    hctx.fillStyle = '#848484'; hctx.fillRect(cx * cw, 0, 1.5, S);
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping; map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = maxAniso;
  const roughMap = new THREE.CanvasTexture(r);
  roughMap.wrapS = roughMap.wrapT = THREE.RepeatWrapping; roughMap.anisotropy = maxAniso;
  const normalMap = heightCanvasToNormalTexture(h, 1.35, maxAniso);
  return { map, roughnessMap: roughMap, normalMap };
}

function makeTimberAtlas(maxAniso) {
  const S = 512;
  const c = document.createElement('canvas'); c.width = c.height = S;
  const ctx = c.getContext('2d');
  const h = document.createElement('canvas'); h.width = h.height = S;
  const hctx = h.getContext('2d');
  ctx.fillStyle = '#9e7452'; ctx.fillRect(0, 0, S, S);
  hctx.fillStyle = '#c8c8c8'; hctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 64; i++) {
    ctx.fillStyle = i % 3 === 0 ? '#8a6244' : i % 3 === 1 ? '#b08460' : '#997050';
    ctx.fillRect(0, i * 8, S, 6.8);
    ctx.fillStyle = '#5e402c';
    ctx.fillRect(0, i * 8 + 6.8, S, 1.2);
    hctx.fillStyle = '#585858';
    hctx.fillRect(0, i * 8 + 6.8, S, 1.2);
  }
  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping; map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = maxAniso;
  return { map, normalMap: heightCanvasToNormalTexture(h, 1.4, maxAniso) };
}

function makeHullAtlas(maxAniso) {
  const S = 512;
  const c = document.createElement('canvas'); c.width = c.height = S;
  const ctx = c.getContext('2d');
  const h = document.createElement('canvas'); h.width = h.height = S;
  const hctx = h.getContext('2d');
  ctx.fillStyle = '#dde6ee'; ctx.fillRect(0, 0, S, S);
  hctx.fillStyle = '#dadada'; hctx.fillRect(0, 0, S, S);
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const v = 212 + ((x * 13 + y * 29) % 24);
      ctx.fillStyle = `rgb(${v},${v + 4},${v + 8})`;
      ctx.fillRect(x * 64 + 1.5, y * 64 + 1.5, 61, 61);
    }
  }
  ctx.strokeStyle = '#9eb3c2'; ctx.lineWidth = 1.5;
  hctx.strokeStyle = '#606060'; hctx.lineWidth = 1.5;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
    hctx.beginPath(); hctx.moveTo(i, 0); hctx.lineTo(i, 512); hctx.stroke();
    hctx.beginPath(); hctx.moveTo(0, i); hctx.lineTo(512, i); hctx.stroke();
  }
  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping; map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = maxAniso;
  return { map, normalMap: heightCanvasToNormalTexture(h, 1.5, maxAniso) };
}

// Utopian Livable Waterfront Boulevard Deck (Diffuse + Soft Self-Illumination Map for Warm Walkways & Luminous Canals!)
function makeUtopianBoulevardTextures(maxAniso) {
  const W = 1024, H = 1024;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const em = document.createElement('canvas'); em.width = W; em.height = H;
  const ectx = em.getContext('2d');

  // Bright warm-ivory travertine pedestrian plazas with delicate architectural stone grid
  ctx.fillStyle = '#e3e8e6'; ctx.fillRect(0, 0, W, H);
  ectx.fillStyle = '#04080e'; ectx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(130, 148, 160, 0.24)'; ctx.lineWidth = 1.2;
  for (let i = 0; i < W; i += 24) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, H); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(W, i); ctx.stroke();
  }

  // Outer cliffside timber boardwalks & landscaped garden edges (livable human warmth!)
  for (const bx of [22, W - 74]) {
    ctx.fillStyle = '#b89472'; ctx.fillRect(bx, 0, 52, H);
    ctx.fillStyle = '#4e7d62'; ctx.fillRect(bx < 500 ? bx + 54 : bx - 30, 0, 28, H);
    // Warm soft walkway guide light strips along cliffside promenade
    ectx.fillStyle = '#ffdba3';
    ectx.fillRect(bx + 24, 0, 4, H);
  }

  // Sleek pearlescent-slate autonomous transit avenues (softer & more futuristic than dark asphalt)
  for (const rx of [386, 575]) {
    ctx.fillStyle = '#3a4c5e'; ctx.fillRect(rx, 0, 63, H);
    ctx.fillStyle = '#eef4f7';
    ctx.fillRect(rx - 6, 0, 6, H);
    ctx.fillRect(rx + 63, 0, 6, H);

    // Subtle soft glowing ice-cyan autonomous lane ribbons
    ctx.fillStyle = 'rgba(165, 240, 255, 0.78)';
    ctx.fillRect(rx + 14, 0, 3, H);
    ctx.fillRect(rx + 53, 0, 3, H);
    ectx.fillStyle = '#5cd6ed';
    ectx.fillRect(rx + 14, 0, 3, H);
    ectx.fillRect(rx + 53, 0, 3, H);

    // Dashed lane dividers + warm-lit pedestrian crosswalk bridges
    ctx.fillStyle = 'rgba(240, 248, 255, 0.65)';
    for (let y = 0; y < H; y += 48) {
      ctx.fillRect(rx + 31, y, 4, 22);
    }
    ctx.fillStyle = 'rgba(255, 246, 228, 0.85)';
    ectx.fillStyle = '#6e644c';
    for (let cx = rx + 18; cx < rx + 55; cx += 16) {
      ctx.fillRect(cx, 240, 8, 32);
      ctx.fillRect(cx, 752, 8, 32);
      ectx.fillRect(cx, 240, 8, 32);
      ectx.fillRect(cx, 752, 8, 32);
    }
  }

  // Central Lush Park Median + Shimmering Luminous Reflecting Canal
  ctx.fillStyle = '#487d63'; ctx.fillRect(454, 0, 116, H);
  const wg = ctx.createLinearGradient(474, 0, 550, 0);
  wg.addColorStop(0.0, '#236676');
  wg.addColorStop(0.5, '#49a4b1');
  wg.addColorStop(1.0, '#236676');
  ctx.fillStyle = wg; ctx.fillRect(474, 0, 76, H);
  for (let i = 0; i < 138; i++) {
    const y = (i * 127 + (i % 9) * 11) % H;
    const x = 479 + ((i * 83) % 54);
    const length = 9 + (i * 17) % 33;
    ctx.strokeStyle = i % 4 === 0 ? 'rgba(219,244,242,0.20)' : 'rgba(21,88,108,0.21)';
    ctx.lineWidth = i % 3 === 0 ? 1.0 : 0.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + length * 0.35, y + (i % 7) - 3, Math.min(548, x + length), y + 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#f2f7f9';
  ctx.fillRect(470, 0, 4, H); ctx.fillRect(550, 0, 4, H);

  // Soft underwater canal illumination + warm boardwalk edge lamps
  const weg = ectx.createLinearGradient(474, 0, 550, 0);
  weg.addColorStop(0.0, '#267285');
  weg.addColorStop(0.5, '#4895a8');
  weg.addColorStop(1.0, '#267285');
  ectx.fillStyle = weg; ectx.fillRect(476, 0, 72, H);
  ectx.fillStyle = '#ffdfab';
  for (let y = 32; y < H; y += 128) {
    ectx.fillRect(458, y, 6, 12);
    ectx.fillRect(560, y, 6, 12);
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping; map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = maxAniso;
  const emMap = new THREE.CanvasTexture(em);
  emMap.wrapS = emMap.wrapT = THREE.RepeatWrapping; emMap.colorSpace = THREE.SRGBColorSpace; emMap.anisotropy = maxAniso;
  return { map, emissiveMap: emMap };
}

export function createPBRLibrary(renderer) {
  const maxAniso = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;
  const glass = makeHabitableCurtainWall(maxAniso);
  const clad = makePearlescentCladding(maxAniso);
  const timber = makeTimberAtlas(maxAniso);
  const hull = makeHullAtlas(maxAniso);
  const boulevard = makeUtopianBoulevardTextures(maxAniso);
  const glowTex = createSoftGlowTexture();

  return {
    glowTex,
    // Pearlescent Federation Ceramic-Alabaster with faint soft self-radiance so buildings feel ethereal & futuristic!
    ivoryClad: new THREE.MeshPhysicalMaterial({
      map: clad.map, roughnessMap: clad.roughnessMap, normalMap: clad.normalMap, normalScale: new THREE.Vector2(0.55, 0.55),
      color: 0xf7fafc, emissive: new THREE.Color(0x9ac8e0), emissiveIntensity: 0.08,
      roughness: 0.64, metalness: 0.105, clearcoat: 0.20, clearcoatRoughness: 0.42, envMapIntensity: 0.90,
    }),
    champagneStone: new THREE.MeshStandardMaterial({
      map: clad.map, roughnessMap: clad.roughnessMap, normalMap: clad.normalMap, normalScale: new THREE.Vector2(0.55, 0.55),
      color: 0xebe2d2, emissive: new THREE.Color(0x6e5f4b), emissiveIntensity: 0.05,
      roughness: 0.52, metalness: 0.10, envMapIntensity: 0.92,
    }),
    // Soft luminous sky-pearl architectural glazing with warm lived-in apartment emissive glow!
    curtainGlass: new THREE.MeshPhysicalMaterial({
      map: glass.map, roughnessMap: glass.roughnessMap, normalMap: glass.normalMap, normalScale: new THREE.Vector2(0.75, 0.75),
      emissiveMap: glass.emissiveMap, emissive: new THREE.Color(0xfff1dc), emissiveIntensity: 0.95,
      color: 0xd6eefc, roughness: 0.10, metalness: 0.52, clearcoat: 0.43, clearcoatRoughness: 0.18,
      envMapIntensity: 1.65,
    }),
    goldGlass: new THREE.MeshPhysicalMaterial({
      map: glass.map, roughnessMap: glass.roughnessMap, normalMap: glass.normalMap, normalScale: new THREE.Vector2(0.75, 0.75),
      emissiveMap: glass.emissiveMap, emissive: new THREE.Color(0xffe1b0), emissiveIntensity: 1.05,
      color: 0xf5e2c2, roughness: 0.12, metalness: 0.56, clearcoat: 0.37, clearcoatRoughness: 0.20,
      envMapIntensity: 1.55,
    }),
    emeraldGlass: new THREE.MeshPhysicalMaterial({
      map: glass.map, roughnessMap: glass.roughnessMap, normalMap: glass.normalMap, normalScale: new THREE.Vector2(0.75, 0.75),
      emissiveMap: glass.emissiveMap, emissive: new THREE.Color(0xdcfcf2), emissiveIntensity: 0.85,
      color: 0xb2e8de, roughness: 0.11, metalness: 0.48, clearcoat: 0.40, clearcoatRoughness: 0.18,
      envMapIntensity: 1.55,
    }),
    balconyGlass: new THREE.MeshPhysicalMaterial({
      color: 0x9cd8f0, emissive: new THREE.Color(0x4cb8d6), emissiveIntensity: 0.18,
      roughness: 0.08, metalness: 0.22, transparent: true, opacity: 0.42, depthWrite: false, forceSinglePass: true,
      clearcoat: 1.0, envMapIntensity: 1.6, side: THREE.DoubleSide,
    }),
    clearAtriumGlass: new THREE.MeshPhysicalMaterial({
      color: 0xd8f4ff, emissive: new THREE.Color(0x7cd8f5), emissiveIntensity: 0.22,
      roughness: 0.06, metalness: 0.15, transparent: true, opacity: 0.36, depthWrite: false, forceSinglePass: true,
      clearcoat: 1.0, envMapIntensity: 1.7, side: THREE.DoubleSide,
    }),
    titaniumFrame: new THREE.MeshPhysicalMaterial({
      map: hull.map, normalMap: hull.normalMap, normalScale: new THREE.Vector2(0.6, 0.6),
      color: 0xd5e4ee, emissive: new THREE.Color(0x6da6c4), emissiveIntensity: 0.10,
      roughness: 0.44, metalness: 0.57, clearcoat: 0.28, envMapIntensity: 1.12,
    }),
    darkSteel: new THREE.MeshStandardMaterial({
      color: 0x4b6175, roughness: 0.36, metalness: 0.72, envMapIntensity: 1.18,
    }),
    brushedGold: new THREE.MeshStandardMaterial({
      color: 0xe3c388, emissive: new THREE.Color(0x6b5126), emissiveIntensity: 0.16,
      roughness: 0.24, metalness: 0.78, envMapIntensity: 1.42,
    }),
    terracottaAccent: new THREE.MeshStandardMaterial({
      color: 0xd68963, roughness: 0.48, metalness: 0.16, envMapIntensity: 0.90,
    }),
    warmTimber: new THREE.MeshStandardMaterial({
      map: timber.map, normalMap: timber.normalMap, normalScale: new THREE.Vector2(0.6, 0.6),
      color: 0xc99c72, emissive: new THREE.Color(0x3b2615), emissiveIntensity: 0.08,
      roughness: 0.64, metalness: 0.04, envMapIntensity: 0.78,
    }),
    charredTimber: new THREE.MeshStandardMaterial({
      map: timber.map, normalMap: timber.normalMap, normalScale: new THREE.Vector2(0.6, 0.6),
      color: 0x695040, roughness: 0.68, metalness: 0.06, envMapIntensity: 0.72,
    }),
    // Soft sun-kissed botanical greens (lush park feel without plastic neon!)
    foliageEmerald: new THREE.MeshStandardMaterial({ color: 0x3b7858, roughness: 0.80, metalness: 0.02, envMapIntensity: 0.65 }),
    foliageSage:    new THREE.MeshStandardMaterial({ color: 0x5c8c64, roughness: 0.82, metalness: 0.02, envMapIntensity: 0.65 }),
    foliageTeal:    new THREE.MeshStandardMaterial({ color: 0x32695b, roughness: 0.78, metalness: 0.03, envMapIntensity: 0.65 }),
    waterPool: new THREE.MeshPhysicalMaterial({
      color: 0x4cc4db, emissive: new THREE.Color(0x288ca3), emissiveIntensity: 0.34,
      roughness: 0.05, metalness: 0.12, clearcoat: 1.0, clearcoatRoughness: 0.03, envMapIntensity: 1.85,
    }),
    // Soft ethereal Federation Ice-Cyan & Warm Residential Lounge Self-Illumination
    glowCyan: new THREE.MeshStandardMaterial({
      color: 0xdcfbff, emissive: new THREE.Color(0x7beeff), emissiveIntensity: 1.45, roughness: 0.15, metalness: 0.05,
    }),
    glowWarm: new THREE.MeshStandardMaterial({
      color: 0xfff5db, emissive: new THREE.Color(0xffca7a), emissiveIntensity: 1.38, roughness: 0.18, metalness: 0.05,
    }),
    glowPearl: new THREE.MeshStandardMaterial({
      color: 0xffffff, emissive: new THREE.Color(0xc2edff), emissiveIntensity: 1.15, roughness: 0.15, metalness: 0.05,
    }),
    beaconRed: new THREE.MeshStandardMaterial({
      color: 0xffc4b0, emissive: new THREE.Color(0xff9270), emissiveIntensity: 1.35, roughness: 0.2, metalness: 0.1,
    }),
    starshipHull: new THREE.MeshPhysicalMaterial({
      map: hull.map, normalMap: hull.normalMap, normalScale: new THREE.Vector2(0.7, 0.7),
      color: 0xf0f5fa, emissive: new THREE.Color(0x6a9eb8), emissiveIntensity: 0.10,
      roughness: 0.24, metalness: 0.56, clearcoat: 0.65, envMapIntensity: 1.45,
    }),
    boulevardDeck: new THREE.MeshStandardMaterial({
      map: boulevard.map, emissiveMap: boulevard.emissiveMap, emissive: new THREE.Color(0xeef9ff), emissiveIntensity: 0.45,
      roughness: 0.48, metalness: 0.16, envMapIntensity: 0.98, side: THREE.DoubleSide,
    }),
    hullRibs: new THREE.MeshPhysicalMaterial({
      color: 0xcce2f0, emissive: new THREE.Color(0x74c6e8), emissiveIntensity: 0.28,
      roughness: 0.48, metalness: 0.60, clearcoat: 0.26, envMapIntensity: 1.16,
    }),
  };
}
