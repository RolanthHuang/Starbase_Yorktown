// Crystalline geodesic shell: two-level lattice (instanced I-beam primaries + analytic secondary mullions in the
// glass shader), frit borders, snowflake frost decals, structural hubs, outer corona, equatorial crown ring and
// meridian rings aligned with the interior arms.
import * as THREE from '../../vendor/three.module.js';
import { SPHERE_R, ARM_N, CROSSINGS } from './layout.mjs';
import { prepGeometry, mergeIndexed, addConstAttribute, CLAD, GLOW, GLASS_TINT } from '../core/kit-builder.mjs';
import { unitIBeam, ringSweep, ringBand, rectProfile, cylBase } from '../core/geo-utils.mjs';

export const DENDRITE_AZ = [0, 1, 2, 3, 4, 5].map((k) => (Math.PI / 6) + k * (Math.PI / 3));
export const ANCHORS = [
  ...DENDRITE_AZ.map((a) => new THREE.Vector3(Math.cos(a), 0, Math.sin(a))),
  new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -1, 0),
];

function uniqueEdges(geo) {
  const pos = geo.attributes.position;
  const map = new Map(), verts = [], edges = [], seen = new Set();
  const vid = (i) => {
    const k = `${pos.getX(i).toFixed(2)},${pos.getY(i).toFixed(2)},${pos.getZ(i).toFixed(2)}`;
    if (!map.has(k)) { map.set(k, verts.length); verts.push(new THREE.Vector3().fromBufferAttribute(pos, i)); }
    return map.get(k);
  };
  for (let t = 0; t < pos.count; t += 3) {
    const a = vid(t), b = vid(t + 1), c = vid(t + 2);
    for (const [u, w] of [[a, b], [b, c], [c, a]]) {
      const k = u < w ? `${u}_${w}` : `${w}_${u}`;
      if (!seen.has(k)) { seen.add(k); edges.push([u, w]); }
    }
  }
  return { verts, edges };
}

export function buildShell(scene, mats, sunDir, beacons) {
  const group = new THREE.Group();
  group.name = 'shell';
  const R = SPHERE_R;

  // ---------------- glass panels (fine geodesic, freq 12) with barycentric mullions
  const fine = new THREE.IcosahedronGeometry(R, 11);
  const fp = fine.attributes.position;
  const n = fp.count;
  const bary = new Float32Array(n * 3), panel = new Float32Array(n * 4);
  for (let t = 0; t < n; t += 3) {
    bary.set([1, 0, 0, 0, 1, 0, 0, 0, 1], t * 3);
    const rnd = Math.random();
    for (let k = 0; k < 3; k++) panel.set([0, rnd, (t * 0.618) % 1, 0], (t + k) * 4);
  }
  const glassGeo = new THREE.BufferGeometry();
  glassGeo.setAttribute('position', fp.clone());
  glassGeo.setAttribute('aBary', new THREE.BufferAttribute(bary, 3));
  glassGeo.setAttribute('aPanel', new THREE.BufferAttribute(panel, 4));
  fine.dispose();

  const anchorT = ANCHORS.map((a) => {
    const ref = Math.abs(a.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    return new THREE.Vector3().crossVectors(ref, a).normalize();
  });
  const domeMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: {
      uSunDir: { value: sunDir.clone().normalize() },
      uZenith: { value: new THREE.Color(0x1f5985) }, uHorizon: { value: new THREE.Color(0x88dcf2) },
      uSunCol: { value: new THREE.Color(0xfff1d2) }, uRimBoost: { value: 1 }, uTime: { value: 0 },
      uAnchors: { value: ANCHORS }, uAnchorT: { value: anchorT }, uR: { value: R },
    },
    vertexShader: /* glsl */`
      attribute vec3 aBary; attribute vec4 aPanel;
      varying vec3 vWP; varying vec3 vBary; varying vec4 vPanel;
      void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vWP = wp.xyz; vBary = aBary; vPanel = aPanel;
        gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: /* glsl */`
      uniform vec3 uSunDir; uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSunCol; uniform float uRimBoost; uniform float uTime;
      uniform vec3 uAnchors[8]; uniform vec3 uAnchorT[8]; uniform float uR;
      varying vec3 vWP; varying vec3 vBary; varying vec4 vPanel;
      float sdSeg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
      float flake(vec2 p){
        float r = length(p); float a = atan(p.y, p.x);
        float sec = 1.0471976;
        a = mod(a + sec * 0.5, sec) - sec * 0.5;
        vec2 q = vec2(cos(a), abs(sin(a))) * r;
        float d = sdSeg(q, vec2(0.0), vec2(112.0, 0.0)) - 3.0;
        vec2 dir = vec2(0.5, 0.8660254);
        for (int k = 0; k < 4; k++) {
          float b = 30.0 + float(k) * 21.0; float L = 40.0 - float(k) * 9.0;
          d = min(d, sdSeg(q, vec2(b, 0.0), vec2(b, 0.0) + dir * L) - 2.0);
          d = min(d, sdSeg(q, vec2(b + L * 0.25, L * 0.433), vec2(b + L * 0.25, L * 0.433) + vec2(1.0, 0.0) * L * 0.35) - 1.2);
        }
        d = min(d, abs(r - 17.0) - 1.4);
        d = min(d, abs(r - 62.0) - 0.7);
        return d;
      }
      void main(){
        vec3 n = normalize(vWP);
        vec3 V = normalize(cameraPosition - vWP);
        bool outside = length(cameraPosition) > 262.0;
        float facing = clamp(abs(dot(V, n)), 0.0, 1.0);
        float fres = pow(max(1.0 - facing, 0.0), 2.4);
        float sd = max(0.0, dot(n, normalize(uSunDir)));
        float halo = pow(sd, 5.5) * 0.5 + pow(sd, 48.0) * 0.9;
        // secondary mullions (barycentric distance, analytic AA, fades when sub-pixel)
        float e = min(min(vBary.x, vBary.y), vBary.z);
        float fw = fwidth(e);
        float line = (1.0 - smoothstep(0.011, 0.011 + fw * 1.5, e)) * (1.0 - smoothstep(0.01, 0.05, fw));
        float frit = (1.0 - smoothstep(0.025, 0.075, e)) * step(0.5, fract((vBary.x - vBary.y) * 70.0 + vBary.z * 13.0)) * (1.0 - smoothstep(0.004, 0.02, fw));
        // snowflake frost decal around the nearest anchor
        float frost = 0.0;
        for (int i = 0; i < 8; i++) {
          float c = dot(n, uAnchors[i]);
          if (c > 0.86) {
            vec3 t1 = uAnchorT[i]; vec3 t2 = cross(uAnchors[i], t1);
            vec2 p = vec2(dot(n, t1), dot(n, t2)) * uR;
            float d = flake(p);
            float w = fwidth(d) * 1.2 + 0.001;
            frost = max(frost, 1.0 - smoothstep(-w, w, d));
          }
        }
        vec3 col = mix(uZenith, uHorizon, 0.35 + 0.5 * fres);
        col += vec3(0.76, 0.95, 1.0) * fres * 0.7 * uRimBoost + uSunCol * halo;
        col = mix(col, vec3(0.88, 0.96, 1.0), frost * 0.8);
        col = mix(col, vec3(0.80, 0.88, 0.94), max(line, frit * 0.5));
        col += vec3(0.5, 0.9, 1.0) * frost * (outside ? 1.0 : 0.25) * (0.35 + 0.15 * sin(uTime * 0.6 + vPanel.y * 6.0));
        float a = outside ? (0.045 + fres * 0.5 + frost * 0.5 + frit * 0.08 + vPanel.y * 0.02) : (0.04 + fres * 0.16 + halo * 0.22 + frost * 0.07 + frit * 0.035);
        a = max(a, line * (outside ? 0.7 : 0.38));
        gl_FragColor = vec4(col, clamp(a, 0.03, 0.9));
      }`,
  });
  const glass = new THREE.Mesh(glassGeo, domeMat);
  glass.renderOrder = 2;
  glass.name = 'shell-glass';
  group.add(glass);

  // ---------------- primary lattice: instanced I-beams with outer glow strips (freq 4)
  const prim = new THREE.IcosahedronGeometry(R, 3);
  const { verts, edges } = uniqueEdges(prim);
  prim.dispose();
  const beamGeo = prepGeometry('clad', unitIBeam(1.3, 2.0, 0.26), null, { preset: CLAD.PEARL });
  const glowGeo = prepGeometry('glow', new THREE.BoxGeometry(0.22, 1, 0.22).translate(0, 0.5, 1.08), null, { color: GLOW.ICE, k: 0.9 });
  const beams = new THREE.InstancedMesh(beamGeo, mats.clad, edges.length);
  const strips = new THREE.InstancedMesh(glowGeo, mats.glow, edges.length);
  const m4 = new THREE.Matrix4(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), S = new THREE.Vector3();
  edges.forEach(([a, b], i) => {
    const pa = verts[a], pb = verts[b];
    Y.subVectors(pb, pa); const len = Y.length(); Y.normalize();
    Z.addVectors(pa, pb).normalize();
    X.crossVectors(Y, Z).normalize(); Z.crossVectors(X, Y).normalize();
    m4.makeBasis(X, Y, Z).setPosition(pa);
    m4.scale(S.set(1, len, 1));
    beams.setMatrixAt(i, m4);
    strips.setMatrixAt(i, m4);
  });
  beams.receiveShadow = true;
  beams.name = 'shell-beams';
  group.add(beams, strips);

  // ---------------- hubs at the primary nodes
  const hubParts = [
    prepGeometry('clad', cylBase(2.9, 3.3, 2.4, 12).translate(0, -1.2, 0), null, { preset: CLAD.PEARL }),
    prepGeometry('clad', new THREE.TorusGeometry(3.4, 0.35, 6, 18).rotateX(Math.PI / 2), null, { preset: CLAD.TITANIUM }),
    prepGeometry('clad', cylBase(1.1, 1.6, 1.6, 8).translate(0, 1.2, 0), null, { preset: CLAD.SNOW }),
  ];
  const hubGeo = mergeIndexed(hubParts);
  const hubGlowGeo = prepGeometry('glow', new THREE.TorusGeometry(2.35, 0.18, 5, 18).rotateX(Math.PI / 2).translate(0, 1.25, 0), null, { color: GLOW.PEARL, k: 0.9 });
  const hubs = new THREE.InstancedMesh(hubGeo, mats.clad, verts.length);
  const hubGlows = new THREE.InstancedMesh(hubGlowGeo, mats.glow, verts.length);
  const q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  verts.forEach((v, i) => {
    q.setFromUnitVectors(up, v.clone().normalize());
    m4.compose(v, q, S.set(1, 1, 1));
    hubs.setMatrixAt(i, m4);
    hubGlows.setMatrixAt(i, m4);
    beacons.push({ p: v.clone().multiplyScalar(1.012).toArray(), t: 'pulse', s: 2.4 });
  });
  group.add(hubs, hubGlows);

  // ---------------- outer corona: soft radial glow sprite seen from deep space (fades out inside)
  const coronaMat = new THREE.SpriteMaterial({ map: mats.glowTex, color: new THREE.Color(0x9be8ff), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const corona = new THREE.Sprite(coronaMat);
  corona.scale.set(R * 3.6, R * 3.6, 1);
  corona.renderOrder = 3;
  group.add(corona);

  // ---------------- equatorial crown ring (habitable, windows on the outer face) + meridian rings
  const ringKit = { clad: [], facade: [], glow: [] };
  const addRing = (axisQ, rIn, rOut, w, windows = true) => {
    const mid = (rIn + rOut) / 2;
    const xf = new THREE.Matrix4().makeRotationFromQuaternion(axisQ);
    ringKit.clad.push(prepGeometry('clad', ringSweep(mid, rectProfile(rIn - mid, rOut - mid, w), 360), xf, { preset: CLAD.HULL }));
    if (windows) {
      const band = ringBand(rOut + 0.05, -w * 0.36, w * 0.36, 360);
      const g = prepGeometry('facade', band, xf, { tint: GLASS_TINT.ICE, floorH: 1.8, bayW: 1.3, yOff: 0, mode: 2, style: 1 });
      // rotate the facade up-vectors with the ring
      const up3 = g.attributes.aFUp; const v = new THREE.Vector3();
      for (let i = 0; i < up3.count; i++) { v.fromBufferAttribute(up3, i).applyQuaternion(axisQ); up3.setXYZ(i, v.x, v.y, v.z); }
      ringKit.facade.push(g);
    }
    for (const s of [-1, 1]) {
      const t = new THREE.TorusGeometry(rOut + 0.12, 0.16, 5, 360).rotateX(Math.PI / 2).translate(0, s * w * 0.47, 0);
      ringKit.glow.push(prepGeometry('glow', t, xf, { color: GLOW.ICE, k: 0.9 }));
    }
  };
  addRing(new THREE.Quaternion(), R + 1.8, R + 10.5, 12.5, true);
  for (let i = 0; i < 3; i++) {
    const qa = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), ARM_N[i]);
    addRing(qa, R + 1.6, R + 6.4, 6.5, true);
  }
  const crownClad = new THREE.Mesh(mergeIndexed(ringKit.clad), mats.clad);
  const crownFacade = new THREE.Mesh(mergeIndexed(ringKit.facade), mats.facade);
  addConstAttribute(crownFacade.geometry, 'aIStyle', [1, 1, 1.37, 0.62]);
  const crownGlow = new THREE.Mesh(mergeIndexed(ringKit.glow), mats.glow);
  crownClad.receiveShadow = true;
  group.add(crownClad, crownFacade, crownGlow);

  // ---------------- junction hubs where the outer rings cross (docking rosettes)
  const hubDirs = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -1, 0)];
  for (const c of CROSSINGS) if (c.a === 2 || c.b === 2) hubDirs.push(c.dir.clone());
  // arm 2 × equator
  const d2c = new THREE.Vector3().crossVectors(ARM_N[2], new THREE.Vector3(0, 1, 0)).normalize();
  hubDirs.push(d2c.clone(), d2c.clone().negate());
  const jk = { clad: [], glow: [], facade: [] };
  const jParts = () => {
    const c = [], g = [], f = [];
    c.push(prepGeometry('clad', cylBase(10.5, 12.5, 6, 6).translate(0, R + 2, 0), null, { preset: CLAD.HULL }));
    c.push(prepGeometry('clad', cylBase(6.5, 9.5, 4, 6).translate(0, R + 8, 0), null, { preset: CLAD.PEARL }));
    f.push(prepGeometry('facade', cylBase(9.6, 10.6, 3.2, 6).translate(0, R + 3.4, 0), null, { tint: GLASS_TINT.GOLD, floorH: 1.6, bayW: 1.2, yOff: R + 3.4, mode: 0, style: 0 }));
    g.push(prepGeometry('glow', new THREE.TorusGeometry(7.2, 0.3, 6, 6).rotateX(Math.PI / 2).translate(0, R + 12.1, 0), null, { color: GLOW.CYAN }));
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
      c.push(prepGeometry('clad', new THREE.BoxGeometry(2.2, 2.2, 9), [Math.cos(a) * 14, R + 4.5, Math.sin(a) * 14, 0, -a + Math.PI / 2, 0], { preset: CLAD.TITANIUM }));
      g.push(prepGeometry('glow', new THREE.BoxGeometry(0.5, 0.5, 2.2), [Math.cos(a) * 18.4, R + 4.5, Math.sin(a) * 18.4, 0, -a + Math.PI / 2, 0], { color: k % 2 ? GLOW.GREEN : GLOW.RED }));
    }
    return { c, g, f };
  };
  const base = jParts();
  for (const d of hubDirs) {
    const qq = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    const M = new THREE.Matrix4().makeRotationFromQuaternion(qq);
    for (const g of base.c) jk.clad.push(g.clone().applyMatrix4(M));
    for (const g of base.g) jk.glow.push(g.clone().applyMatrix4(M));
    for (const g of base.f) {
      const gg = g.clone().applyMatrix4(M);
      const up3 = gg.attributes.aFUp; const v = new THREE.Vector3();
      for (let i = 0; i < up3.count; i++) { v.fromBufferAttribute(up3, i).applyQuaternion(qq); up3.setXYZ(i, v.x, v.y, v.z); }
      jk.facade.push(gg);
    }
    beacons.push({ p: d.clone().multiplyScalar(R + 13).toArray(), t: 'white', s: 4 });
  }
  const jClad = new THREE.Mesh(mergeIndexed(jk.clad), mats.clad);
  const jGlow = new THREE.Mesh(mergeIndexed(jk.glow), mats.glow);
  const jFac = new THREE.Mesh(mergeIndexed(jk.facade), mats.facade);
  addConstAttribute(jFac.geometry, 'aIStyle', [1, 1, 0.41, 0.7]);
  group.add(jClad, jGlow, jFac);

  scene.add(group);
  return {
    group, domeMat, coronaMat, glass,
    updateSun(dir, mood) {
      domeMat.uniforms.uSunDir.value.copy(dir).normalize();
      if (mood) {
        domeMat.uniforms.uZenith.value.setHex(mood.domeZenith);
        domeMat.uniforms.uHorizon.value.setHex(mood.domeHorizon);
        domeMat.uniforms.uSunCol.value.setHex(mood.sunHex);
        coronaMat.color.setHex(mood.coronaHex);
      }
    },
    update(t, cam) {
      domeMat.uniforms.uTime.value = t;
      if (cam) coronaMat.opacity = 0.34 * THREE.MathUtils.smoothstep(cam.position.length(), 280, 460);
    },
  };
}
