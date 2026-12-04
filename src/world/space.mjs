// Deep-space backdrop that travels with the camera (effectively at infinity): domain-warped nebula,
// twinkling multi-tint starfield, banded ringed gas giant with atmosphere, and the sun disc + glare.
import * as THREE from '../../vendor/three.module.js';

export function buildOuterSpace(scene, mats) {
  const sky = new THREE.Group();
  sky.name = 'sky';
  sky.renderOrder = -10;

  const nebulaMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    uniforms: { uTime: { value: 0 }, uIntensity: { value: 1 }, uSunDir: { value: new THREE.Vector3(0.5, 0.5, 0.5) } },
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */`
      varying vec3 vDir; uniform float uTime; uniform float uIntensity; uniform vec3 uSunDir;
      float h(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
      float fbm(vec3 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * n3(p); p = p * 2.03 + vec3(0.7, 1.3, -0.5); a *= 0.5; } return v; }
      void main(){
        vec3 d = normalize(vDir);
        float bx = d.y * 2.3 + d.x * 0.42 - d.z * 0.18; float band = exp(-bx * bx);
        vec3 q = d * 2.6;
        vec3 w = vec3(fbm(q + vec3(0.0, 0.0, uTime * 0.003)), fbm(q + vec3(5.2, 1.3, 2.8)), fbm(q - vec3(3.1, 7.7, uTime * 0.002)));
        float n1 = fbm(q * 1.2 + w * 1.6);
        float n2 = fbm(d * 7.0 + w * 0.8);
        float dust = smoothstep(0.52, 0.78, fbm(d * 4.6 + w * 2.2 + 3.0));
        vec3 col = vec3(0.012, 0.024, 0.052);
        col += vec3(0.10, 0.12, 0.30) * smoothstep(0.38, 0.86, n1) * (0.40 + 0.60 * band);
        col += vec3(0.05, 0.22, 0.32) * smoothstep(0.46, 0.90, n1 * n2 * 1.7) * (0.50 + 0.70 * band);
        col += vec3(0.28, 0.16, 0.34) * smoothstep(0.60, 0.95, n2) * band * 0.45;
        col += vec3(0.32, 0.50, 0.64) * smoothstep(0.66, 0.96, n2) * band * 0.24;
        col *= 1.0 - dust * 0.55 * band;
        float sunGlow = pow(max(0.0, dot(d, normalize(uSunDir))), 6.0);
        col += vec3(0.25, 0.34, 0.42) * sunGlow * 0.35;
        gl_FragColor = vec4(col * uIntensity, 1.0);
      }`,
  });
  const nebula = new THREE.Mesh(new THREE.SphereGeometry(3000, 48, 32), nebulaMat);
  nebula.renderOrder = -10;
  nebula.frustumCulled = false;
  sky.add(nebula);

  // starfield
  const N = 7000;
  const sp = new Float32Array(N * 3), sc = new Float32Array(N * 3), ss = new Float32Array(N), sph = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    const r = 2600;
    // concentrate some stars toward the galactic band
    let x = Math.sin(ph) * Math.cos(th), y = Math.cos(ph), z = Math.sin(ph) * Math.sin(th);
    if (i % 3 === 0) { y *= 0.25; const l = Math.hypot(x, y, z); x /= l; y /= l; z /= l; }
    sp[i * 3] = x * r; sp[i * 3 + 1] = y * r; sp[i * 3 + 2] = z * r;
    const t = Math.random();
    const c = t < 0.15 ? [1.0, 0.78, 0.62] : t < 0.35 ? [1.0, 0.93, 0.84] : t < 0.8 ? [0.86, 0.93, 1.0] : [0.68, 0.84, 1.0];
    const mag = Math.pow(Math.random(), 7.0);
    sc.set(c.map((v) => v * (0.5 + 2.6 * mag)), i * 3);
    ss[i] = 1.2 + mag * 4.2;
    sph[i] = Math.random() * 100;
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  sg.setAttribute('aCol', new THREE.BufferAttribute(sc, 3));
  sg.setAttribute('aSize', new THREE.BufferAttribute(ss, 1));
  sg.setAttribute('aPh', new THREE.BufferAttribute(sph, 1));
  const starMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { uTime: { value: 0 }, uPx: { value: 1 } },
    vertexShader: /* glsl */`
      attribute vec3 aCol; attribute float aSize; attribute float aPh;
      uniform float uTime; uniform float uPx; varying vec3 vC;
      void main(){
        float tw = 0.75 + 0.25 * sin(uTime * (1.3 + fract(aPh) * 2.4) + aPh);
        vC = aCol * tw;
        gl_PointSize = aSize * uPx;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vC;
      void main(){ vec2 p = gl_PointCoord - 0.5; float d = dot(p, p);
        float a = exp(-d * 28.0) + exp(-d * 6.0) * 0.12; gl_FragColor = vec4(vC * a, a); }`,
  });
  const stars = new THREE.Points(sg, starMat);
  stars.renderOrder = -9;
  stars.frustumCulled = false;
  sky.add(stars);

  // gas giant
  const planetDir = new THREE.Vector3(0.5, 0.36, -0.79).normalize();
  const planetMat = new THREE.ShaderMaterial({
    fog: false, depthWrite: true, depthTest: true,
    uniforms: { uSunDir: { value: new THREE.Vector3(0.5, 0.5, 0.5) }, uTime: { value: 0 } },
    vertexShader: /* glsl */`
      varying vec3 vN; varying vec3 vP; varying vec3 vObj;
      void main(){ vObj = normalize(position); vN = normalize(mat3(modelMatrix) * normal); vP = (modelMatrix * vec4(position,1.0)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,
    fragmentShader: /* glsl */`
      varying vec3 vN; varying vec3 vP; varying vec3 vObj; uniform vec3 uSunDir; uniform float uTime;
      float h(float n){ return fract(sin(n) * 43758.5453); }
      float n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h(i), h(i + 1.0), f); }
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h2(i), h2(i + vec2(1,0)), f.x), mix(h2(i + vec2(0,1)), h2(i + vec2(1,1)), f.x), f.y); }
      void main(){
        float lat = vObj.y; float lon = atan(vObj.z, vObj.x);
        float turb = n2(vec2(lon * 3.0 + uTime * 0.01, lat * 9.0)) * 0.5 + n2(vec2(lon * 9.0, lat * 30.0)) * 0.25;
        float b = lat * 7.5 + turb * 0.9;
        float bands = n1(b * 2.3) * 0.6 + n1(b * 6.1) * 0.4;
        vec3 c1 = vec3(0.86, 0.93, 0.98), c2 = vec3(0.36, 0.62, 0.82), c3 = vec3(0.18, 0.40, 0.62);
        vec3 col = mix(c3, c2, smoothstep(0.2, 0.6, bands));
        col = mix(col, c1, smoothstep(0.62, 0.9, bands) * (0.5 + 0.5 * (1.0 - abs(lat))));
        float storm = 1.0 - smoothstep(0.03, 0.09, length(vec2((lon - 0.8) * 0.55, (lat + 0.22) * 1.6)));
        col = mix(col, vec3(0.95, 0.96, 1.0), storm * 0.7);
        vec3 n = normalize(vN); vec3 L = normalize(uSunDir);
        float ndl = dot(n, L);
        float lit = smoothstep(-0.12, 0.35, ndl);
        vec3 V = normalize(cameraPosition - vP);
        float rim = pow(clamp(1.0 - dot(n, V), 0.0, 1.0), 2.2);
        vec3 atm = vec3(0.45, 0.78, 1.0) * rim * (0.25 + 0.9 * smoothstep(-0.25, 0.4, ndl));
        gl_FragColor = vec4(col * (0.035 + 0.95 * lit) + atm, 1.0);
      }`,
  });
  const planet = new THREE.Mesh(new THREE.SphereGeometry(900, 96, 64), planetMat);
  planet.position.copy(planetDir).multiplyScalar(3900);
  planet.rotation.set(0.32, 0.4, 0.18);
  planet.renderOrder = -8;
  planet.frustumCulled = false;
  sky.add(planet);

  const ringMat = new THREE.ShaderMaterial({
    fog: false, transparent: true, depthWrite: false, depthTest: true, side: THREE.DoubleSide,
    uniforms: { uSunDir: { value: new THREE.Vector3(0.5, 0.5, 0.5) }, uR: { value: 900 } },
    vertexShader: /* glsl */`
      varying vec2 vUv2; varying vec3 vRel;
      void main(){ vUv2 = position.xy; vec3 w = (modelMatrix * vec4(position, 1.0)).xyz; vRel = w - (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
    fragmentShader: /* glsl */`
      varying vec2 vUv2; varying vec3 vRel; uniform vec3 uSunDir; uniform float uR;
      float h(float n){ return fract(sin(n) * 43758.5453); }
      float n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h(i), h(i + 1.0), f); }
      void main(){
        float r = length(vUv2);
        float t = (r - 1100.0) / 560.0;
        float dens = n1(t * 40.0) * 0.6 + n1(t * 140.0) * 0.4;
        dens *= smoothstep(0.0, 0.06, t) * (1.0 - smoothstep(0.92, 1.0, t));
        dens *= 1.0 - 0.85 * (1.0 - smoothstep(0.38, 0.40, t)) * smoothstep(0.34, 0.36, t);
        // planet shadow on the rings
        vec3 L = normalize(uSunDir); vec3 rel = vRel;
        float along = dot(rel, -L); vec3 perp = rel + L * along;
        float sh = (along > 0.0 && length(perp) < uR) ? 0.18 : 1.0;
        vec3 col = mix(vec3(0.80, 0.86, 0.90), vec3(0.95, 0.90, 0.80), n1(t * 9.0));
        gl_FragColor = vec4(col * sh, dens * 0.62);
      }`,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(1100, 1660, 160, 1), ringMat);
  ring.position.copy(planet.position);
  ring.rotation.set(1.22, 0.32, 0.2);
  ring.renderOrder = -7;
  ring.frustumCulled = false;
  sky.add(ring);

  // sun disc + glare (HDR → bloom)
  const sunMat = new THREE.SpriteMaterial({ map: mats.glowTex, color: new THREE.Color(6, 5.6, 5.0), transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, fog: false });
  const sun = new THREE.Sprite(sunMat);
  sun.scale.set(260, 260, 1);
  sun.renderOrder = -6;
  sky.add(sun);
  const glareMat = new THREE.SpriteMaterial({ map: mats.glowTex, color: new THREE.Color(0.7, 0.85, 1.0), transparent: true, opacity: 0.5, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, fog: false });
  const glare = new THREE.Sprite(glareMat);
  glare.scale.set(1400, 1400, 1);
  glare.renderOrder = -6;
  sky.add(glare);

  scene.add(sky);
  return {
    sky, nebulaMat, starMat, planetMat, ringMat,
    setSun(dir, mood) {
      for (const m of [nebulaMat, planetMat, ringMat]) m.uniforms.uSunDir.value.copy(dir);
      sun.position.copy(dir).multiplyScalar(2700);
      glare.position.copy(sun.position);
      const c = new THREE.Color(mood ? mood.sunHex : 0xf4faff);
      sunMat.color.setRGB(c.r * 6, c.g * 6, c.b * 6);
      glareMat.color.setRGB(c.r * 0.6, c.g * 0.75, c.b * 0.9);
      nebulaMat.uniforms.uIntensity.value = mood && mood.id === 'nocturne' ? 1.35 : 0.95;
    },
    update(t, camera, dpr) {
      sky.position.copy(camera.position);
      nebulaMat.uniforms.uTime.value = t;
      starMat.uniforms.uTime.value = t;
      starMat.uniforms.uPx.value = dpr;
      planetMat.uniforms.uTime.value = t;
    },
  };
}
