// Navigation & beacon lights (one Points draw call: aviation reds, strobes, docking pairs, chasers) and soft halos.
import * as THREE from '../../vendor/three.module.js';

const TYPES = {
  red:    { c: [2.8, 0.35, 0.22], m: 1, s: 1.6 },
  green:  { c: [0.35, 2.6, 0.9], m: 0, s: 1.6 },
  white:  { c: [2.6, 2.7, 2.8], m: 2, s: 2.2 },
  strobe: { c: [3.2, 3.3, 3.4], m: 2, s: 5.0 },
  pulse:  { c: [1.1, 2.0, 2.6], m: 3, s: 1.8 },
  chase:  { c: [1.2, 2.3, 2.9], m: 4, s: 1.4 },
  warm:   { c: [2.6, 1.6, 0.8], m: 0, s: 1.2 },
};

export function buildBeacons(scene, list) {
  const N = list.length;
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), size = new Float32Array(N), mode = new Float32Array(N), ph = new Float32Array(N);
  list.forEach((b, i) => {
    const T = TYPES[b.t] || TYPES.white;
    pos.set(b.p, i * 3);
    col.set(T.c, i * 3);
    size[i] = b.s || T.s;
    mode[i] = T.m;
    ph[i] = b.ph !== undefined ? b.ph : Math.random();
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  g.setAttribute('aMode', new THREE.BufferAttribute(mode, 1));
  g.setAttribute('aPh', new THREE.BufferAttribute(ph, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPx: { value: 600 }, uGlow: { value: 1 } },
    vertexShader: /* glsl */`
      attribute vec3 aCol; attribute float aSize; attribute float aMode; attribute float aPh;
      uniform float uTime; uniform float uPx; uniform float uGlow; varying vec3 vC;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float t = uTime + aPh * 10.0;
        float k = 1.0;
        if (aMode < 0.5) k = 0.85 + 0.15 * sin(t * 2.0);
        else if (aMode < 1.5) { float f = fract(t / 2.4); k = smoothstep(0.0, 0.04, f) * (1.0 - smoothstep(0.14, 0.34, f)) + 0.06; }
        else if (aMode < 2.5) { float f = fract(t / 1.9); k = step(f, 0.035) + step(abs(f - 0.11), 0.025) + 0.03; }
        else if (aMode < 3.5) k = 0.3 + 0.7 * pow(max(0.5 + 0.5 * sin(t * 1.5), 0.0), 3.0);
        else { float f = fract(uTime * 0.2 - aPh); k = 0.1 + 1.6 * (1.0 - smoothstep(0.0, 0.045, f)); }
        float sz = aSize * uPx / max(1.0, -mv.z);
        vC = aCol * k * uGlow * smoothstep(0.5, 2.2, sz);
        gl_PointSize = clamp(sz, 1.5, 72.0);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vC;
      void main(){ vec2 p = gl_PointCoord - 0.5; float d = dot(p, p);
        float a = exp(-d * 34.0) + exp(-d * 7.0) * 0.25; gl_FragColor = vec4(vC * a, 1.0); }`,
  });
  const pts = new THREE.Points(g, mat);
  pts.frustumCulled = false;
  pts.renderOrder = 5;
  pts.name = 'beacons';
  scene.add(pts);
  return { points: pts, mat, count: N };
}

export function buildHalos(scene, glowTex, list) {
  const group = new THREE.Group();
  group.name = 'halos';
  for (const h of list) {
    const mat = new THREE.SpriteMaterial({ map: glowTex, color: h.c, transparent: true, opacity: h.o, blending: THREE.AdditiveBlending, depthWrite: false });
    const sp = new THREE.Sprite(mat);
    sp.position.fromArray(h.p);
    sp.scale.set(h.s, h.s, 1);
    sp.userData.baseOpacity = h.o;
    group.add(sp);
  }
  scene.add(group);
  return group;
}
