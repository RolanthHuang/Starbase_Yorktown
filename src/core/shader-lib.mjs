// Shader library: procedural facades with interior mapping, panelled cladding, boulevard deck, hull plating,
// animated water and GPU-driven traffic. All patches are injected into three.js standard materials so they keep
// PBR lighting, shadows, fog and image-based reflections.
import * as THREE from '../../vendor/three.module.js';

// Shared uniforms (same objects are wired into every patched program)
export const GU = {
  uTime: { value: 0 },
  uNight: { value: 0.35 },      // 0 = bright day mood, 1 = deep night mood
  uGlow: { value: 1.0 },        // global emissive multiplier (mood × dreamy glow)
  uSelfLum: { value: new THREE.Color(0x9ac8e0).multiplyScalar(0.06) },
  uArmQ: { value: [new THREE.Matrix3(), new THREE.Matrix3(), new THREE.Matrix3()] },
  uArmR: { value: 216 },
  uArmN: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
  uArmHW: { value: [44, 32, 27] },
  uZoneA: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
  uZoneB: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
  uStations: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
};

export const GLSL_COMMON = /* glsl */`
float yk_h11(float p){ p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float yk_h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 yk_h22(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float yk_vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = yk_h21(i), b = yk_h21(i + vec2(1.0, 0.0)), c = yk_h21(i + vec2(0.0, 1.0)), d = yk_h21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
// anti-aliased grid line: q in cell units; returns 1.0 on the cell border with half-width hw (cell units)
float yk_grid(vec2 q, vec2 hw){
  vec2 fw = max(fwidth(q), vec2(1e-5));
  vec2 d = 0.5 - abs(fract(q) - 0.5);
  vec2 l = 1.0 - smoothstep(hw, hw + fw * 1.25, d);
  float fade = 1.0 - smoothstep(0.18, 0.45, max(fw.x, fw.y));
  return max(l.x, l.y) * fade;
}
float yk_band(float x, float a, float b, float w){ return smoothstep(a - w, a + w, x) * (1.0 - smoothstep(b - w, b + w, x)); }
`;

function addKey(material, key) {
  const prev = material.customProgramCacheKey.bind(material);
  material.customProgramCacheKey = () => prev() + '|' + key;
}

function wire(shader, extra = {}) {
  for (const k of Object.keys(GU)) shader.uniforms[k] = GU[k];
  for (const k of Object.keys(extra)) shader.uniforms[k] = extra[k];
}

// =====================================================================================
// 1. FACADE — window grids, mullions, spandrels, interior-mapped rooms, roofs (all procedural, resolution free)
// =====================================================================================
const FACADE_VERT_PARS = /* glsl */`
attribute vec3 aTint;
attribute vec4 aFStyle;   // floorH, bayW, yOffset, mode + 4*style  (mode 0 planar, 1 cylindrical, 2 uv)
attribute vec4 aIStyle;   // per instance: floorMul, bayMul, seed(style.int + rnd.fract), litProb
attribute vec3 aFUp;
varying vec3 vFP; varying vec3 vFNo; varying vec3 vFUpO;
varying vec3 vFTv; varying vec3 vFBv;
varying vec3 vTint; varying vec4 vFS; varying vec4 vIS; varying vec2 vFUv;
`;
const FACADE_VERT_MAIN = /* glsl */`
{
  vec3 fScale = vec3(1.0);
  mat3 fRot = mat3(1.0);
  #ifdef USE_INSTANCING
    fScale = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
    fRot = mat3(instanceMatrix[0].xyz / fScale.x, instanceMatrix[1].xyz / fScale.y, instanceMatrix[2].xyz / fScale.z);
  #endif
  vFP = position * fScale;
  vec3 nM = normalize(normal / fScale);
  vec3 upO = normalize(aFUp);
  vec3 tO = cross(upO, nM);
  float tl = length(tO);
  tO = tl > 1e-4 ? tO / tl : vec3(1.0, 0.0, 0.0);
  mat3 mv3 = mat3(modelViewMatrix);
  vFTv = mv3 * (fRot * tO);
  vFBv = mv3 * (fRot * upO);
  vFNo = nM; vFUpO = upO;
  vTint = aTint; vFS = aFStyle; vIS = aIStyle; vFUv = uv;
  if (abs(mod(aFStyle.w + 0.001, 4.0) - 1.0) < 0.5) vFUv = uv * fScale.xz;
}
`;

const FACADE_FRAG_PARS = /* glsl */`
uniform float uTime; uniform float uNight; uniform float uGlow; uniform vec3 uSelfLum;
varying vec3 vFP; varying vec3 vFNo; varying vec3 vFUpO;
varying vec3 vFTv; varying vec3 vFBv;
varying vec3 vTint; varying vec4 vFS; varying vec4 vIS; varying vec2 vFUv;
${GLSL_COMMON}
vec3 yk_frameColor(float h){
  if (h < 0.58) return vec3(0.86, 0.90, 0.93);        // pearl ceramic
  if (h < 0.74) return vec3(0.87, 0.81, 0.69);        // champagne
  if (h < 0.84) return vec3(0.93, 0.94, 0.95);        // snow white
  if (h < 0.91) return vec3(0.24, 0.27, 0.31);        // graphite
  if (h < 0.96) return vec3(0.50, 0.39, 0.27);        // bronze
  return vec3(0.40, 0.58, 0.60);                      // verdigris
}
vec3 yk_lightColor(float h){
  if (h < 0.52) return vec3(1.00, 0.76, 0.50);        // 2700K warm living
  if (h < 0.78) return vec3(1.00, 0.90, 0.78);        // 3500K neutral
  if (h < 0.94) return vec3(0.78, 0.89, 1.00);        // cool office
  if (h < 0.97) return vec3(0.55, 1.00, 0.92);        // aqua lounge
  return vec3(1.00, 0.62, 0.78);                      // rose accent
}
// Interior mapping: ray-cast a virtual room behind the window.
vec3 yk_room(vec2 f, vec3 rdT, vec2 cellSize, float rnd, float lit, vec3 lc){
  float depth = cellSize.x * (0.9 + rnd * 0.9);
  vec3 o = vec3(f * 2.0 - 1.0, 0.0);
  vec3 rd = vec3(rdT.x / (0.5 * cellSize.x), rdT.y / (0.5 * cellSize.y), max(rdT.z, 0.04) / depth);
  rd.x = abs(rd.x) < 1e-4 ? 1e-4 : rd.x;
  rd.y = abs(rd.y) < 1e-4 ? 1e-4 : rd.y;
  vec3 tA = (sign(rd) * vec3(1.0, 1.0, 1.0) - o) / rd;
  float tz = (1.0 - o.z) / rd.z;
  float tx = tA.x, ty = tA.y;
  // classify with strict comparisons (float equality after min() is unreliable across compilers)
  bool hitBack = tz <= min(tx, ty);
  bool hitSide = !hitBack && tx < ty;
  float t = hitBack ? tz : (hitSide ? tx : ty);
  vec3 hp = o + rd * t;
  vec3 wallC = mix(vec3(0.82, 0.78, 0.72), vec3(0.70, 0.78, 0.82), step(0.6, rnd));
  vec3 c;
  if (hitBack) {
    c = wallC;
    // furniture silhouettes + art on the back wall
    float sofa = (1.0 - smoothstep(-0.5, -0.4, hp.y)) * (1.0 - smoothstep(0.5, 0.6, abs(hp.x + (rnd - 0.5))));
    c = mix(c, vec3(0.22, 0.20, 0.19), sofa);
    float art = (1.0 - smoothstep(0.2, 0.26, abs(hp.x - (rnd - 0.5) * 0.8))) * (1.0 - smoothstep(0.15, 0.2, abs(hp.y - 0.18)));
    c = mix(c, yk_lightColor(fract(rnd * 7.3)) * 0.9, art * step(0.45, rnd));
  } else if (hitSide) {
    c = wallC * 0.72;
  } else {
    if (hp.y > 0.0) { // ceiling with a soft lamp pool
      float lamp = 1.0 - smoothstep(0.0, 0.7, length(vec2(hp.x, hp.z - 0.5)));
      c = vec3(0.92) * (0.55 + 0.9 * lamp * lit);
    } else {         // floor
      c = mix(vec3(0.38, 0.30, 0.24), vec3(0.55, 0.56, 0.58), step(0.5, fract(rnd * 5.7))) * 0.55;
    }
  }
  c *= mix(1.0, 0.45, clamp(hp.z, 0.0, 1.0));
  vec3 dayAmb = vec3(0.10, 0.13, 0.17) * (1.0 - uNight * 0.7);
  return c * (lc * lit * (0.55 + 1.6 * uNight) + dayAmb);
}
`;

const FACADE_FRAG_MAIN = /* glsl */`
vec3 fkAlb = diffuseColor.rgb; float fkRough = 0.45; float fkMetal = 0.1; vec3 fkEmis = vec3(0.0); float fkGlass = 0.0; vec2 fkTilt = vec2(0.0);
{
  vec3 n = normalize(vFNo);
  float packed = vFS.w + 0.001;
  float mode = mod(packed, 4.0);
  float st = floor(packed / 4.0);
  float seed = vIS.z;
  if (st > 7.5) st = floor(seed);
  float rndB = (floor(fract(seed) * 997.0) + 0.5) / 997.0;  // quantised: hashing raw varyings amplifies interpolation noise
  float floorH = max(0.4, vFS.x * vIS.x);
  float bayW = max(0.3, vFS.y * vIS.y);
  float ny = dot(n, normalize(vFUpO));
  vec3 tint = vTint * diffuseColor.rgb;
  vec3 frameC = yk_frameColor(fract(rndB * 13.17));
  if (mode < 1.5 && ny > 0.72) {
    // ---- roof: membrane panels, green roofs, solar arrays, skylights
    vec2 r = vFP.xz;
    float pg = yk_h21(floor(r / 3.6) + rndB * 91.0);
    vec3 rc = mix(vec3(0.60, 0.64, 0.68), vec3(0.74, 0.77, 0.80), pg);
    float green = step(0.72, pg);
    float solar = step(pg, 0.22);
    rc = mix(rc, vec3(0.27, 0.42, 0.30) * (0.8 + 0.4 * yk_vn(r * 1.7)), green);
    rc = mix(rc, vec3(0.08, 0.13, 0.22), solar);
    float seam = yk_grid(r / (solar > 0.5 ? 0.9 : 1.8), vec2(0.03));
    rc *= 1.0 - seam * (solar > 0.5 ? 0.6 : 0.25);
    fkAlb = rc; fkRough = mix(0.82, 0.22, solar); fkMetal = mix(0.0, 0.5, solar);
    float sky = step(0.88, yk_h21(floor(r / 2.4) + 17.0 + rndB * 31.0)) * (1.0 - solar) * (1.0 - green);
    fkEmis = vec3(1.0, 0.86, 0.66) * sky * 0.35 * uNight;
  } else if (mode < 1.5 && ny < -0.72) {
    // ---- soffit / underside: luminous coffered ceiling
    vec2 r = vFP.xz;
    float g = yk_grid(r / 1.2, vec2(0.05));
    fkAlb = mix(vec3(0.85, 0.87, 0.88), vec3(0.6), g);
    float dl = 1.0 - smoothstep(0.08, 0.16, length(fract(r / 2.4) - 0.5));
    fkEmis = vec3(1.0, 0.85, 0.65) * dl * (0.8 + 1.5 * uNight);
    fkRough = 0.6;
  } else {
    // ---- vertical facade
    vec2 fuv;
    if (mode > 1.5) fuv = vFUv;
    else if (mode > 0.5) { vec2 rel = vFP.xz - vFUv; fuv = vec2(-atan(rel.y, rel.x) * length(rel), dot(vFP, normalize(vFUpO)) - vFS.z * vIS.x); }
    else { vec3 T = normalize(cross(normalize(vFUpO), n)); fuv = vec2(dot(vFP, T), dot(vFP, normalize(vFUpO)) - vFS.z * vIS.x); }
    vec2 cellSize = vec2(bayW, floorH);
    vec2 cell = fuv / cellSize;
    vec2 cid = floor(cell);
    vec2 f = fract(cell);
    vec2 fw = max(fwidth(cell), vec2(1e-5));
    float pxPerCell = 1.0 / max(fw.x, fw.y);
    float detail = smoothstep(2.5, 7.0, pxPerCell);
    // style parameters
    float mullW = 0.035, sill = 0.10, head = 0.05;
    if (st > 0.5 && st < 1.5) { mullW = 0.02; sill = 0.36; head = 0.08; }
    else if (st > 1.5 && st < 2.5) { mullW = 0.2; sill = 0.28; head = 0.17; }
    else if (st > 2.5 && st < 3.5) { mullW = 0.31; sill = 0.05; head = 0.03; }
    else if (st > 3.5 && st < 4.5) { mullW = 0.03; sill = 0.15; head = 0.03; }
    else if (st > 6.5) { mullW = 0.025; sill = 0.06; head = 0.03; }
    float wx = yk_band(f.x, mullW, 1.0 - mullW, fw.x);
    float wy = yk_band(f.y, sill, 1.0 - head, fw.y);
    float win = wx * wy;
    // style 5: diagrid lattice over the glass
    if (st > 4.5 && st < 5.5) {
      vec2 dq = fuv / vec2(bayW * 4.0, floorH * 4.0);
      float d1 = abs(fract(dq.x + dq.y) - 0.5), d2 = abs(fract(dq.x - dq.y) - 0.5);
      float dw = max(fwidth(dq.x + dq.y), 1e-4);
      float dg = 1.0 - smoothstep(0.035, 0.035 + dw * 1.5, min(d1, d2));
      win *= 1.0 - dg;
    }
    // per-pane random values
    vec2 hid = cid + vec2(rndB * 173.0, rndB * 59.0);
    float hA = yk_h21(hid), hB = yk_h21(hid + 11.7), hC = yk_h21(vec2(cid.y, rndB * 37.0));
    float litP = clamp(vIS.w * mix(0.55, 1.1, uNight), 0.0, 1.0);
    float lit = step(hA, litP);
    lit = max(lit, step(hC, 0.10 * litP));                       // fully lit office floors
    vec3 lc = yk_lightColor(fract(hB * 3.7 + floor(hA * 3.0) * 0.21));
    // ray in facade tangent space
    vec3 Nv = normalize(vNormal);
    vec3 Tv = normalize(vFTv), Bv = normalize(vFBv);
    vec3 rdV = normalize(-vViewPosition);
    vec3 rdT = vec3(dot(rdV, Tv), dot(rdV, Bv), -dot(rdV, Nv));
    vec2 wf = vec2((f.x - mullW) / max(1.0 - 2.0 * mullW, 0.05), (f.y - sill) / max(1.0 - sill - head, 0.05));
    vec2 roomSize = cellSize * vec2(1.0 - 2.0 * mullW, 1.0 - sill - head);
    vec3 roomC;
    if (st > 6.5) {
      // luminous lantern panels (self-illuminated architecture)
      float g = 0.65 + 0.35 * wf.y;
      roomC = mix(vec3(1.0, 0.93, 0.82), vec3(0.80, 0.95, 1.0), step(0.5, rndB)) * g * (0.35 + 1.0 * uNight) * (0.75 + 0.5 * hA);
    } else {
      roomC = yk_room(clamp(wf, 0.0, 1.0), rdT, roomSize, hB, lit, lc);
      // flatten interior detail when a pane spans only a few pixels (prevents interior shimmer)
      vec3 flatRoom = (lc * lit * (0.55 + 1.6 * uNight) * 0.62 + vec3(0.08, 0.10, 0.13) * (1.0 - uNight * 0.7)) * mix(vec3(0.78), vec3(0.85, 0.82, 0.78), hB);
      roomC = mix(flatRoom, roomC, smoothstep(9.0, 26.0, pxPerCell));
      // blinds / curtains on some panes
      float blind = step(0.7, hB) * step(1.0 - fract(hB * 9.1) * 0.7, wf.y);
      roomC = mix(roomC, lc * (0.25 + 0.9 * lit) * vec3(0.95, 0.9, 0.82) * (0.4 + 0.6 * uNight), blind);
    }
    // louvres (style 6)
    float louv = 0.0;
    if (st > 5.5 && st < 6.5) louv = (1.0 - smoothstep(0.35, 0.35 + fw.y * 9.0, abs(fract(f.y * 7.0) - 0.5))) * 0.65;
    // balcony glass rail band (style 4)
    float rail = (st > 3.5 && st < 4.5) ? yk_band(f.y, sill, sill + 0.24, fw.y) : 0.0;
    vec3 glassAlb = tint * 0.16;
    vec3 frameAlb = frameC;
    float glassF = win * (1.0 - louv);
    // averaged look for distant pixels (prevents shimmer / moiré)
    float avgWin = (1.0 - 2.0 * mullW) * (1.0 - sill - head);
    vec3 avgEm = (st > 6.5 ? roomC : vec3(1.0, 0.85, 0.66) * litP * (0.35 + 1.4 * uNight)) * avgWin * 0.5;
    vec3 nearAlb = mix(frameAlb, glassAlb, glassF);
    nearAlb = mix(nearAlb, vec3(0.62, 0.66, 0.68), louv * win);
    vec3 farAlb = mix(frameAlb, glassAlb, avgWin);
    fkAlb = mix(farAlb, nearAlb, detail);
    vec3 nearEm = roomC * glassF * (1.0 - rail * 0.45);
    // slab-edge cove light under each spandrel
    float cove = yk_band(f.y, sill - 0.035, sill - 0.012, fw.y) * step(0.5, fract(rndB * 5.3));
    nearEm += vec3(0.75, 0.93, 1.0) * cove * 0.9 * (0.6 + uNight);
    fkEmis = mix(avgEm, nearEm, detail);
    fkGlass = mix(avgWin, glassF, detail);
    fkRough = mix(0.36, 0.045 + hB * 0.05, fkGlass);
    fkMetal = mix(frameC.r < 0.6 ? 0.55 : 0.12, 0.6, fkGlass);
    fkTilt = (yk_h22(hid) - 0.5) * 0.07 * fkGlass * detail;
    // frame self-luminance (soft pearl glow of the architecture)
    fkEmis += uSelfLum * (1.0 - fkGlass) * 1.6;
  }
  diffuseColor.rgb = fkAlb;
}
`;

export function patchFacade(material) {
  material.onBeforeCompile = (shader) => {
    wire(shader);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + FACADE_VERT_PARS)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + FACADE_VERT_MAIN);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\n' + FACADE_FRAG_PARS)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + FACADE_FRAG_MAIN)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = fkRough;')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = fkMetal;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal + fkTilt.x * normalize(vFTv) + fkTilt.y * normalize(vFBv));')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance = fkEmis * uGlow;');
  };
  addKey(material, 'yk-facade-4');
  return material;
}

// =====================================================================================
// 2. CLAD — ceramic panels, timber, brushed metal, stone; per-vertex albedo + roughness/metal
// =====================================================================================
const CLAD_VERT_PARS = /* glsl */`
attribute vec3 aTint; attribute vec4 aMat;
varying vec3 vCP; varying vec3 vCN; varying vec3 vCTint; varying vec4 vCMat;
`;
const CLAD_VERT_MAIN = /* glsl */`
{
  vec3 cs = vec3(1.0);
  #ifdef USE_INSTANCING
    cs = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  #endif
  vCP = position * cs; vCN = normalize(normal / cs); vCTint = aTint; vCMat = aMat;
}
`;
const CLAD_FRAG_PARS = /* glsl */`
uniform float uNight; uniform float uGlow; uniform vec3 uSelfLum;
varying vec3 vCP; varying vec3 vCN; varying vec3 vCTint; varying vec4 vCMat;
${GLSL_COMMON}
`;
const CLAD_FRAG_MAIN = /* glsl */`
float ckRough = vCMat.x; float ckMetal = vCMat.y; vec3 ckEm = vec3(0.0);
{
  vec3 n = normalize(vCN); vec3 an = abs(n);
  vec2 p2 = an.y > max(an.x, an.z) ? vCP.xz : (an.x > an.z ? vCP.zy : vCP.xy);
  float pat = vCMat.z; float sc = max(vCMat.w, 0.05);
  vec3 alb = vCTint * diffuseColor.rgb;
  if (pat < 0.5) {               // ceramic rainscreen panels (staggered)
    vec2 q = p2 / (vec2(1.6, 0.8) * sc);
    q.x += step(1.0, mod(floor(q.y), 2.0)) * 0.5;
    float seam = yk_grid(q, vec2(0.022, 0.044));
    float v = yk_h21(floor(q));
    alb *= (0.965 + 0.06 * v) * (1.0 - seam * 0.32);
    ckRough = mix(ckRough, 0.85, seam);
  } else if (pat < 1.5) {        // timber planks
    vec2 q = p2 / (vec2(1.4, 0.16) * sc);
    q.x += yk_h11(floor(q.y)) * 3.0;
    float v = yk_h21(floor(q));
    float grain = yk_vn(vec2(q.x * 6.0, q.y * 1.5 + v * 9.0));
    alb *= (0.82 + 0.3 * v) * (0.9 + 0.18 * grain);
    float seam = yk_grid(q, vec2(0.012, 0.06));
    alb *= 1.0 - seam * 0.45;
  } else if (pat < 2.5) {        // brushed metal with access-panel seams
    float br = yk_vn(vec2(p2.x * 0.7, p2.y * 55.0 / sc));
    alb *= 0.9 + 0.12 * br;
    float seam = yk_grid(p2 / (vec2(3.0, 1.5) * sc), vec2(0.01, 0.02));
    alb *= 1.0 - seam * 0.4;
    ckRough = mix(ckRough, 0.7, seam);
  } else if (pat < 3.5) {        // stone pavers / plinth
    vec2 q = p2 / (vec2(1.2, 0.6) * sc);
    q.x += step(1.0, mod(floor(q.y), 2.0)) * 0.5;
    float v = yk_h21(floor(q));
    alb *= 0.9 + 0.16 * v;
    alb *= 1.0 - yk_grid(q, vec2(0.03, 0.06)) * 0.35;
  } else if (pat < 4.5) {        // smooth gloss (no pattern)
  } else {                       // pattern 5: luminous edge-lit panels
    vec2 q = p2 / (vec2(2.0, 1.0) * sc);
    float seam = yk_grid(q, vec2(0.03, 0.06));
    ckEm = vec3(0.55, 0.9, 1.0) * seam * (0.8 + uNight);
    alb *= 1.0 - seam * 0.3;
  }
  diffuseColor.rgb = alb;
  ckEm += uSelfLum * vCTint * 1.2;
}
`;

export function patchClad(material) {
  material.onBeforeCompile = (shader) => {
    wire(shader);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + CLAD_VERT_PARS)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + CLAD_VERT_MAIN);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\n' + CLAD_FRAG_PARS)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + CLAD_FRAG_MAIN)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = ckRough;')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = ckMetal;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += ckEm * uGlow;');
  };
  addKey(material, 'yk-clad-2');
  return material;
}

// =====================================================================================
// 3. DECK — boulevard surface: reflecting-canal bed, parks, roads with lane marks, sidewalks, plazas, promenades
// =====================================================================================
const DECK_VERT_PARS = /* glsl */`
attribute float aArm;
varying vec2 vDuv; varying float vArm; varying vec3 vWP;
`;
const DECK_VERT_MAIN = /* glsl */`
vDuv = uv; vArm = aArm; vWP = (modelMatrix * vec4(position, 1.0)).xyz;
`;
const DECK_FRAG_PARS = /* glsl */`
uniform float uTime; uniform float uNight; uniform float uGlow;
uniform vec3 uArmN[3]; uniform float uArmHW[3]; uniform vec4 uZoneA[3]; uniform vec4 uZoneB[3]; uniform vec4 uStations[4];
uniform float uArmR;
varying vec2 vDuv; varying float vArm; varying vec3 vWP;
${GLSL_COMMON}
`;
const DECK_FRAG_MAIN = /* glsl */`
vec3 dkEm = vec3(0.0); float dkRough = 0.6; float dkMetal = 0.05;
{
  int ai = int(vArm + 0.5);
  vec4 za = uZoneA[ai]; vec4 zb = uZoneB[ai];
  float canal = za.x, park = za.y, roadIn = za.z, roadOut = za.w;
  float walk = zb.x, bldOut = zb.y, halfW = zb.z, blockP = zb.w;
  float u = vDuv.x, s = vDuv.y, au = abs(u);
  float fwU = max(fwidth(u), 1e-4), fwS = max(fwidth(s), 1e-4);
  float pxScale = max(fwU, fwS);
  vec3 col;
  // ---------- plaza detection: crossing squares and transit-station circles
  float plaza = 0.0; vec3 pc = vec3(0.0);
  for (int j = 0; j < 3; j++) {
    if (j == ai) continue;
    if (abs(dot(vWP, uArmN[j])) < uArmHW[j]) {
      plaza = 1.0;
      vec3 d = normalize(cross(uArmN[ai], uArmN[j]));
      pc = d * sign(dot(vWP, d)) * uArmR;
    }
  }
  for (int k = 0; k < 4; k++) {
    if (distance(vWP, uStations[k].xyz) < uStations[k].w) { plaza = 1.0; pc = uStations[k].xyz; }
  }
  if (plaza > 0.5) {
    // concentric granite rings, radial joints, star inlay and glowing compass rings
    vec3 rel = vWP - pc;
    vec3 nrm = normalize(pc);
    vec3 e1 = normalize(cross(nrm, abs(nrm.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 e2 = cross(nrm, e1);
    vec2 p = vec2(dot(rel, e1), dot(rel, e2));
    float r = length(p); float a = atan(p.y, p.x);
    float ring = floor(r / 2.4);
    float t = yk_h11(ring * 3.1 + floor((a + 3.1416) / 6.2832 * max(6.0, ring * 6.0)));
    col = mix(vec3(0.80, 0.81, 0.80), vec3(0.88, 0.87, 0.84), t);
    float rj = 1.0 - smoothstep(0.03, 0.03 + fwidth(r / 2.4) * 1.3, 0.5 - abs(fract(r / 2.4) - 0.5));
    float aj = 1.0 - smoothstep(0.03, 0.03 + fwidth(a * max(6.0, ring * 6.0) / 6.2832) * 1.3, 0.5 - abs(fract(a * max(6.0, ring * 6.0) / 6.2832) - 0.5));
    col *= 1.0 - max(rj, aj) * 0.28 * (1.0 - smoothstep(0.3, 1.0, pxScale));
    float star = abs(cos(a * 6.0)) * 14.0 + 6.0;
    float starM = step(r, star) * step(6.5, r);
    col = mix(col, vec3(0.95, 0.94, 0.92), starM * 0.5);
    for (int q = 0; q < 3; q++) {
      float rr = 9.0 + float(q) * 10.0;
      float gl = 1.0 - smoothstep(0.08, 0.08 + fwidth(r) * 1.5, abs(r - rr));
      dkEm += vec3(0.55, 0.92, 1.0) * gl * (1.2 + 1.3 * uNight);
    }
    dkRough = 0.42;
  } else if (au < canal + 0.6) {
    col = vec3(0.10, 0.22, 0.26);        // canal bed under water
  } else if (au < park) {
    // lawn with dappled tone + meandering gravel path
    float g = yk_vn(vec2(u * 0.9, s * 0.35)) * 0.6 + yk_vn(vec2(u * 3.7, s * 2.9)) * 0.4;
    col = mix(vec3(0.20, 0.38, 0.22), vec3(0.34, 0.52, 0.28), g);
    float mid = (canal + 0.6 + park) * 0.5;
    float pathC = mid + sin(s * 0.06 + float(ai) * 1.7) * (park - canal - 0.6) * 0.28;
    float path = 1.0 - smoothstep(0.42, 0.42 + fwU * 1.5, abs(au - pathC));
    col = mix(col, vec3(0.80, 0.76, 0.66), path);
    float flowers = step(0.93, yk_h21(floor(vec2(u, s) * 2.2))) * (1.0 - path);
    col = mix(col, mix(vec3(0.95, 0.62, 0.74), vec3(0.98, 0.92, 0.60), yk_h21(floor(vec2(u, s) * 2.2) + 3.0)), flowers * 0.8);
    float bollard = (1.0 - smoothstep(0.05, 0.12, length(vec2(au - pathC - 0.7, mod(s, 9.0) - 4.5)))) ;
    dkEm += vec3(1.0, 0.82, 0.58) * bollard * (1.5 + 2.0 * uNight);
    dkRough = 0.9; dkMetal = 0.0;
  } else if (au < roadIn) {
    col = vec3(0.86, 0.86, 0.84);         // curb strip
  } else if (au < roadOut) {
    // pearl-slate autonomous road: 4 lanes per side
    float grain = yk_vn(vec2(u * 6.0, s * 6.0));
    col = mix(vec3(0.16, 0.20, 0.25), vec3(0.20, 0.24, 0.29), grain);
    float lw = (roadOut - roadIn) / 4.0;
    float lu = (au - roadIn) / lw;
    float lanePos = fract(lu); float laneId = floor(lu);
    float edgeL = 1.0 - smoothstep(0.035, 0.035 + fwU / lw * 1.3, min(lu, 4.0 - lu));
    float centre = 1.0 - smoothstep(0.03, 0.03 + fwU / lw * 1.3, abs(lu - 2.0) - 0.06);
    float dash = (1.0 - smoothstep(0.03, 0.03 + fwU / lw * 1.3, min(lanePos, 1.0 - lanePos))) * step(fract(s / 7.0), 0.45) * step(0.5, min(lu, 4.0 - lu)) * (1.0 - step(abs(lu - 2.0), 0.3));
    float mark = max(max(edgeL, centre), dash) * (1.0 - smoothstep(0.4, 1.0, pxScale / lw * 6.0));
    col = mix(col, vec3(0.92, 0.94, 0.95), mark * 0.85);
    // underpass ramps where this road dives beneath a higher-priority arm's plaza
    float ramp = 0.0;
    for (int j = 0; j < 3; j++) {
      if (j < ai) { float lat = abs(dot(normalize(vWP), uArmN[j])) * uArmR; ramp = max(ramp, 1.0 - smoothstep(uArmHW[j] + 1.0, uArmHW[j] + 10.0, lat)); }
    }
    col *= 1.0 - ramp * 0.85;
    dkEm += vec3(1.0, 0.7, 0.3) * ramp * step(0.5, fract(s * 0.5)) * 0.4 * (1.0 - step(0.98, ramp));
    // glowing ice-cyan guide strips at the road edges
    float guide = 1.0 - smoothstep(0.08, 0.08 + fwU * 1.3, abs(au - roadIn - 0.25));
    guide = max(guide, 1.0 - smoothstep(0.08, 0.08 + fwU * 1.3, abs(au - roadOut + 0.25)));
    dkEm += vec3(0.45, 0.95, 1.05) * guide * (1.4 + 1.6 * uNight);
    // crosswalks at block streets
    float blk = mod(s + blockP * 0.5, blockP);
    float cw = step(abs(blk - blockP * 0.5), 2.0) * step(0.5, fract(u * 1.25));
    col = mix(col, vec3(0.9, 0.92, 0.93), cw * 0.75);
    dkRough = 0.55; dkMetal = 0.12;
  } else if (au < walk) {
    vec2 q = vec2(u, s) / 0.6;
    col = mix(vec3(0.78, 0.79, 0.78), vec3(0.84, 0.84, 0.82), yk_h21(floor(q)));
    col *= 1.0 - yk_grid(q, vec2(0.04)) * 0.2;
  } else if (au < bldOut) {
    // building zone: large travertine pavers, cross streets every block
    float blk = mod(s, blockP);
    float street = step(blk, 5.0);
    vec2 q = vec2(u, s) / vec2(2.0, 2.0);
    float tone = yk_h21(floor(q));
    col = mix(vec3(0.82, 0.80, 0.76), vec3(0.89, 0.87, 0.83), tone);
    col *= 1.0 - yk_grid(q, vec2(0.02)) * 0.22;
    vec3 stC = mix(vec3(0.30, 0.33, 0.36), vec3(0.36, 0.38, 0.40), yk_vn(vec2(u, s) * 4.0));
    col = mix(col, stC, street);
    float stL = street * (1.0 - smoothstep(0.06, 0.06 + fwS * 1.3, abs(blk - 2.5)));
    dkEm += vec3(1.0, 0.84, 0.62) * stL * step(0.5, fract(u * 0.25)) * (0.8 + 1.4 * uNight);
  } else {
    // outer promenade: timber boardwalk + glowing parapet line
    vec2 q = vec2(u, s) / vec2(0.18, 2.2);
    q.y += yk_h11(floor(q.x)) * 4.0;
    float v = yk_h21(floor(q));
    col = vec3(0.55, 0.40, 0.28) * (0.85 + 0.3 * v);
    col *= 1.0 - yk_grid(q, vec2(0.06, 0.01)) * 0.35;
    float edge = 1.0 - smoothstep(0.08, 0.08 + fwU * 1.3, abs(au - halfW + 0.35));
    dkEm += vec3(1.0, 0.86, 0.64) * edge * (1.3 + 1.5 * uNight);
    dkRough = 0.7;
  }
  diffuseColor.rgb = col;
}
`;

export function patchDeck(material) {
  material.onBeforeCompile = (shader) => {
    wire(shader);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + DECK_VERT_PARS)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + DECK_VERT_MAIN);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\n' + DECK_FRAG_PARS)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + DECK_FRAG_MAIN)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = dkRough;')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = dkMetal;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance = dkEm * uGlow;');
  };
  addKey(material, 'yk-deck-2');
  return material;
}

// =====================================================================================
// 4. HULL — underside plating with porthole rows, service lights and access panels (uv = lateral, arc length)
// =====================================================================================
const HULL_FRAG_PARS = /* glsl */`
uniform float uNight; uniform float uGlow;
varying vec2 vHuv;
${GLSL_COMMON}
`;
const HULL_FRAG_MAIN = /* glsl */`
vec3 hkEm = vec3(0.0); float hkRough = 0.38; float hkMetal = 0.55;
{
  vec2 p = vHuv;
  vec2 q = p / vec2(5.5, 2.75);
  vec2 id = floor(q);
  float v = yk_h21(id);
  vec3 col = mix(vec3(0.70, 0.75, 0.80), vec3(0.86, 0.89, 0.92), v);
  col = mix(col, vec3(0.42, 0.48, 0.55), step(0.93, v));
  float seam = yk_grid(q, vec2(0.012, 0.024));
  col *= 1.0 - seam * 0.4;
  float sub = yk_grid(p / vec2(1.375, 0.6875), vec2(0.01)) * step(0.75, v);
  col *= 1.0 - sub * 0.18;
  // porthole rows (lower-level habitats inside the deck)
  float band = step(abs(abs(p.x) - 12.0), 3.6);
  vec2 ph = vec2(abs(p.x) - 12.0, p.y);
  vec2 pq = fract(ph / vec2(2.4, 1.6)) - 0.5;
  float port = 1.0 - smoothstep(0.18, 0.26, length(pq * vec2(1.0, 1.3)));
  float litW = step(0.35, yk_h21(floor(ph / vec2(2.4, 1.6)) + 7.0));
  hkEm += vec3(1.0, 0.82, 0.58) * port * band * litW * (0.8 + 1.6 * uNight);
  // running lights along the keel
  float keel = 1.0 - smoothstep(0.18, 0.3, abs(p.x));
  hkEm += vec3(0.5, 0.95, 1.05) * keel * step(0.5, fract(p.y / 12.0)) * 1.4;
  diffuseColor.rgb = col * mix(1.0, 0.85, band * (1.0 - port));
  hkRough = mix(0.32, 0.6, seam);
}
`;
export function patchHull(material) {
  material.onBeforeCompile = (shader) => {
    wire(shader);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vHuv;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvHuv = uv;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\n' + HULL_FRAG_PARS)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + HULL_FRAG_MAIN)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = hkRough;')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = hkMetal;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance = hkEm * uGlow;');
  };
  addKey(material, 'yk-hull-1');
  return material;
}

// =====================================================================================
// 5. WATER — animated reflecting canals & fountains (uv in world units)
// =====================================================================================
const WATER_FRAG_PARS = /* glsl */`
uniform float uTime; uniform float uNight; uniform float uGlow;
varying vec2 vWuv; varying vec3 vWT; varying vec3 vWB;
${GLSL_COMMON}
`;
export function patchWater(material) {
  material.onBeforeCompile = (shader) => {
    wire(shader);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aTanU; varying vec2 vWuv; varying vec3 vWT; varying vec3 vWB;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWuv = uv; vWT = normalize(mat3(modelViewMatrix) * aTanU); vWB = normalize(mat3(modelViewMatrix) * cross(normal, aTanU));');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\n' + WATER_FRAG_PARS)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      {
        vec2 p = vWuv;
        float t = uTime;
        float h1 = sin(p.x * 1.9 + t * 1.3 + sin(p.y * 0.23 + t * 0.4) * 2.0);
        float h2 = sin(p.y * 1.1 - t * 1.7 + p.x * 0.6);
        float h3 = yk_vn(p * vec2(2.2, 0.9) + vec2(t * 0.3, -t * 0.6)) * 2.0 - 1.0;
        vec2 g = vec2(h1 * 0.5 + h3 * 0.6, h2 * 0.5 + h3 * 0.4) * 0.075;
        normal = normalize(normal + g.x * normalize(vWT) + g.y * normalize(vWB));
      }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      {
        vec2 p = vWuv * vec2(1.4, 0.7);
        float c = yk_vn(p + vec2(uTime * 0.25, uTime * 0.4)) * yk_vn(p * 1.7 - vec2(uTime * 0.3, -uTime * 0.2));
        totalEmissiveRadiance = (vec3(0.10, 0.55, 0.70) * (0.25 + 0.35 * uNight) + vec3(0.6, 1.0, 1.0) * smoothstep(0.35, 0.6, c) * 0.35) * uGlow;
      }`);
  };
  addKey(material, 'yk-water-1');
  return material;
}

// =====================================================================================
// 6. GPU TRAFFIC — vehicles, trains, pedestrians, boats and flyers animated entirely in the vertex shader
// kind: 'arm'  aA = (arm, u, h, theta0)  aB = (omega, scale, bobAmp, bobFreq)
//       'orbit' aA = quaternion tilt      aB = (radius, omega, phase, scale)
//       'boat'  aA = (arm, u, h, thetaMid) aB = (halfSpan, omega, phase, scale)
// =====================================================================================
const TRAFFIC_VERT_PARS = /* glsl */`
uniform float uTime; uniform mat3 uArmQ[3]; uniform float uArmR; uniform vec3 uArmN[3]; uniform float uArmHW[3];
attribute vec4 aA; attribute vec4 aB;
vec3 yk_qrot(vec4 q, vec3 v){ return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
`;
function trafficBasis(kind) {
  if (kind === 'arm') return /* glsl */`
    int ai = int(aA.x + 0.5);
    float th = aA.w + aB.x * uTime;
    float c = cos(th), s = sin(th);
    float bob = aB.z * abs(sin(uTime * aB.w + aA.w * 37.0));
    float uu = aA.y;
    float rho = sqrt(uArmR * uArmR - uu * uu);
    vec3 dir = vec3(uu, -rho * c, -rho * s) / uArmR;
    // vehicles of lower-priority arms dive into underpasses beneath crossing plazas
    float dip = 0.0;
    if (aB.z < 0.0005) {
      vec3 wd = uArmQ[ai] * dir;
      for (int j = 0; j < 3; j++) {
        if (j < ai) { float lat = abs(dot(wd, uArmN[j])) * uArmR; dip = max(dip, 1.0 - smoothstep(uArmHW[j] + 1.0, uArmHW[j] + 10.0, lat)); }
      }
    }
    vec3 lp = dir * (uArmR - aA.z - bob + dip * 4.0);
    vec3 up = -dir;
    vec3 bk = vec3(0.0, -s, c); bk = normalize(bk - up * dot(bk, up));
    vec3 fw = -bk * sign(aB.x);
    vec3 rt = cross(up, fw);
    mat3 trB = uArmQ[ai] * mat3(rt, up, fw);
    vec3 trO = uArmQ[ai] * lp;
    float trS = aB.y;
    float yk_far = aB.z > 0.0005 ? 190.0 : 480.0;
    trS *= 1.0 - step(yk_far, distance(trO, cameraPosition));`;
  if (kind === 'boat') return /* glsl */`
    int ai = int(aA.x + 0.5);
    float ph = aB.z + aB.y * uTime;
    float th = aA.w + aB.x * sin(ph);
    float dirS = sign(cos(ph) + 1e-4) * sign(aB.y) * sign(aB.x);
    float c = cos(th), s = sin(th);
    float uu = aA.y;
    float rho = sqrt(uArmR * uArmR - uu * uu);
    vec3 dir = vec3(uu, -rho * c, -rho * s) / uArmR;
    vec3 lp = dir * (uArmR - aA.z);
    vec3 up = -dir;
    vec3 bk = vec3(0.0, -s, c); bk = normalize(bk - up * dot(bk, up));
    vec3 fw = -bk * dirS;
    vec3 rt = cross(up, fw);
    mat3 trB = uArmQ[ai] * mat3(rt, up, fw);
    vec3 trO = uArmQ[ai] * lp;
    float trS = aB.w;`;
  return /* glsl */`
    float a = aB.z + aB.y * uTime;
    vec3 lp = vec3(cos(a) * aB.x, sin(a * 3.0 + aB.z) * 2.5, sin(a) * aB.x);
    vec3 fw = vec3(-sin(a), 0.0, cos(a)) * sign(aB.y);
    vec3 up = vec3(0.0, 1.0, 0.0);
    vec3 rt = cross(up, fw);
    mat3 trB = mat3(yk_qrot(aA, rt), yk_qrot(aA, up), yk_qrot(aA, fw));
    vec3 trO = yk_qrot(aA, lp);
    float trS = aB.w;`;
}
export function patchTraffic(material, kind) {
  const basis = trafficBasis(kind);
  material.onBeforeCompile = (shader) => {
    wire(shader);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + TRAFFIC_VERT_PARS)
      .replace('#include <beginnormal_vertex>', `#define YK_TR_BASIS\n${basis}\nvec3 objectNormal = trB * normal;\n#ifdef USE_TANGENT\nvec3 objectTangent = vec3( tangent.xyz );\n#endif`)
      .replace('#include <begin_vertex>', `#ifndef YK_TR_BASIS\n${basis}\n#endif\nvec3 transformed = trO + trB * (position * trS);`);
  };
  addKey(material, 'yk-traffic-' + kind);
  return material;
}
