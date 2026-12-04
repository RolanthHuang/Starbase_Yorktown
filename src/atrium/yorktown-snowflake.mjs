// Starbase Yorktown — "Snowflake Floating in Space" Crystalline Dome, Soft Futuristic Self-Illumination, Widened Habitable Three-Axis City & Gentle Living Transit
import * as THREE from '../../vendor/three.module.js';
import { createArchetypeBuilder, createCrispSlab, createCrispEllipseSlab, mergeGeometries } from '../core/geo-utils.mjs';
import { buildAllHeroArchetypes } from '../arch/hero-buildings.mjs';
import { buildInfillKits, placeInfill } from '../arch/urban-infill.mjs';
import { makeLandmarkKits } from '../arch/landmark-detail.mjs';
import { buildingBounds, renderBuildingPopulation } from '../arch/building-population.mjs';
import { buildExteriorEnvelope } from '../station/exterior.mjs';
import { buildCentralPortDetail, buildDeckInfrastructure } from '../station/deck-infrastructure.mjs';

export const SPHERE_R = 258;
export const ARM_R = 216;

export const ARM_CONFIGS = [
  {
    id: 0,
    name: '赤道水岸都會主軸（Arm 0）',
    shortName: '赤道主軸 Arm 0',
    width: 88,
    radius: ARM_R,
    rot: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0)),
  },
  {
    id: 1,
    name: '子午天頂拱臂（Arm 1 · 90°）',
    shortName: '垂直拱臂 Arm 1',
    width: 64,
    radius: ARM_R - 2,
    rot: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0)),
  },
  {
    id: 2,
    name: '斜交星港花園臂（Arm 2 · 52°）',
    shortName: '斜交花臂 Arm 2',
    width: 54,
    radius: ARM_R - 4,
    rot: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.78, 0.92)),
  },
];

const ARM_INV_ROT = ARM_CONFIGS.map((c) => c.rot.clone().invert());

function wrapAngleDiff(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export function armSurfaceFrame(armId, theta, u = 0, h = 0) {
  const cfg = ARM_CONFIGS[armId];
  const r = cfg.radius - h;
  const localPos = new THREE.Vector3(u, -r * Math.cos(theta), -r * Math.sin(theta));
  const localUp  = new THREE.Vector3(0,  Math.cos(theta),  Math.sin(theta));
  const localFwd = new THREE.Vector3(0,  Math.sin(theta), -Math.cos(theta));
  const localRight = new THREE.Vector3(1, 0, 0);

  localPos.applyQuaternion(cfg.rot);
  localUp.applyQuaternion(cfg.rot).normalize();
  localFwd.applyQuaternion(cfg.rot).normalize();
  localRight.applyQuaternion(cfg.rot).normalize();

  const mat = new THREE.Matrix4().makeBasis(localRight, localUp, localFwd.clone().negate());
  const quat = new THREE.Quaternion().setFromRotationMatrix(mat);
  return { pos: localPos, up: localUp, fwd: localFwd, right: localRight, quat };
}

const _tmpLP = new THREE.Vector3();
const _tmpSurf = new THREE.Vector3();

export function findNearestArmFrame(worldPos) {
  let best = null;
  for (let i = 0; i < ARM_CONFIGS.length; i++) {
    const cfg = ARM_CONFIGS[i];
    _tmpLP.copy(worldPos).applyQuaternion(ARM_INV_ROT[i]);
    const theta = Math.atan2(-_tmpLP.z, -_tmpLP.y);
    const halfW = cfg.width * 0.5;
    const clampedU = THREE.MathUtils.clamp(_tmpLP.x, -halfW, halfW);
    _tmpSurf.set(clampedU, -cfg.radius * Math.cos(theta), -cfg.radius * Math.sin(theta));
    const dist = _tmpLP.distanceTo(_tmpSurf);

    if (!best || dist < best.dist) {
      const f = armSurfaceFrame(i, theta, clampedU, 0);
      best = {
        armId: i,
        name: cfg.name,
        shortName: cfg.shortName,
        theta,
        lateralU: clampedU,
        dist,
        up: f.up,
        fwd: f.fwd,
        right: f.right,
        surfacePos: f.pos,
      };
    }
  }
  return best;
}

// Helper: Soft Additive Glow Halo Sprite (gives dreamy sci-fi soft bloom with near-zero GPU cost!)
function addHalo(group, tex, pos, size, colorHex, opacity = 0.55) {
  const mat = new THREE.SpriteMaterial({
    map: tex,
    color: colorHex,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const sp = new THREE.Sprite(mat);
  sp.position.copy(pos);
  sp.scale.set(size, size, 1);
  sp.userData.baseOpacity = opacity;
  group.add(sp);
  return sp;
}

// ------------------------------------------------------------------
// 1. Deep Space Soft Nebula Backdrop + Starfield + Sunlit Ringed Planet
// ------------------------------------------------------------------
function buildOuterSpace(scene) {
  const space = new THREE.Group();

  const nebulaMat = new THREE.MeshBasicMaterial({
    color: 0x071123, side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
  });
  new THREE.TextureLoader().load(new URL('../../assets/nebula.jpg', import.meta.url).href, (texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;
    nebulaMat.map = texture;
    nebulaMat.color.setHex(0xffffff);
    nebulaMat.needsUpdate = true;
  });
  space.add(new THREE.Mesh(new THREE.SphereGeometry(1650, 64, 40), nebulaMat));

  // Crisp & Soft Multi-Tint Starfield
  const starCount = 3200;
  const sPos = new Float32Array(starCount * 3);
  const sCol = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    const r = 980 + Math.random() * 520;
    sPos[i * 3]     = r * Math.sin(ph) * Math.cos(th);
    sPos[i * 3 + 1] = r * Math.cos(ph);
    sPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    const tint = Math.random();
    sCol[i * 3]     = tint > 0.72 ? 1.00 : 0.78;
    sCol[i * 3 + 1] = tint > 0.35 ? 0.96 : 0.90;
    sCol[i * 3 + 2] = tint < 0.62 ? 1.00 : 0.86;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
  space.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 2.9, vertexColors: true, fog: false, transparent: true, opacity: 0.92 })));

  // Distant Serene Ringed Planet in Deep Space
  const pc = document.createElement('canvas'); pc.width = 1024; pc.height = 512;
  const pctx = pc.getContext('2d');
  const pg = pctx.createLinearGradient(0, 0, 0, 512);
  pg.addColorStop(0.0, '#e2f1fc'); pg.addColorStop(0.24, '#6aa8d6');
  pg.addColorStop(0.50, '#2e6a9c'); pg.addColorStop(0.76, '#508ebb'); pg.addColorStop(1.0, '#e6f3fc');
  pctx.fillStyle = pg; pctx.fillRect(0, 0, 1024, 512);
  pctx.fillStyle = 'rgba(255, 253, 248, 0.38)';
  for (let i = 0; i < 65; i++) {
    pctx.beginPath();
    pctx.ellipse((i * 83) % 1024, 48 + (i * 41) % 416, 75 + (i % 5) * 28, 12 + (i % 4) * 6, 0.08, 0, Math.PI * 2);
    pctx.fill();
  }
  const pTex = new THREE.CanvasTexture(pc);
  pTex.colorSpace = THREE.SRGBColorSpace;
  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(300, 48, 36),
    new THREE.MeshStandardMaterial({ map: pTex, roughness: 0.78, metalness: 0.05, fog: false })
  );
  planet.position.set(480, 330, -760);
  space.add(planet);

  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(314, 40, 28),
    new THREE.MeshBasicMaterial({ color: 0x9ce4ff, transparent: true, opacity: 0.24, side: THREE.BackSide, fog: false })
  );
  halo.position.copy(planet.position);
  space.add(halo);

  const pRing = new THREE.Mesh(
    new THREE.RingGeometry(360, 485, 72),
    new THREE.MeshBasicMaterial({ color: 0xeee4cf, transparent: true, opacity: 0.22, side: THREE.DoubleSide, fog: false })
  );
  pRing.position.copy(planet.position);
  pRing.rotation.set(1.22, 0.32, 0.2);
  space.add(pRing);

  scene.add(space);
  return { space, nebulaMat };
}

// ------------------------------------------------------------------
// 2. "Snowflake Floating in Space" Crystalline Geodesic Dome + 6-Fold External Snowflake Petals + Soft Volumetric Beams
// ------------------------------------------------------------------
function buildSnowflakeDome(scene, mats, sunDir, haloGroup) {
  const group = new THREE.Group();
  group.name = 'Geodesic pressure shell';

  // Delicate Geodesic Crystal Lattice
  const ico = new THREE.IcosahedronGeometry(SPHERE_R, 2);
  const posAttr = ico.attributes.position;
  const vertMap = new Map();
  const verts = [];
  const edgeSet = new Set();
  const edges = [];
  const faces = [];

  const getVIdx = (v) => {
    const k = `${v.x.toFixed(1)},${v.y.toFixed(1)},${v.z.toFixed(1)}`;
    if (vertMap.has(k)) return vertMap.get(k);
    const id = verts.length;
    verts.push(v.clone());
    vertMap.set(k, id);
    return id;
  };

  const triCount = posAttr.count / 3;
  const va = new THREE.Vector3(), vb = new THREE.Vector3(), vc = new THREE.Vector3();
  for (let t = 0; t < triCount; t++) {
    va.fromBufferAttribute(posAttr, t * 3);
    vb.fromBufferAttribute(posAttr, t * 3 + 1);
    vc.fromBufferAttribute(posAttr, t * 3 + 2);
    const ia = getVIdx(va), ib = getVIdx(vb), ic = getVIdx(vc);
    faces.push([verts[ia], verts[ib], verts[ic]]);
    for (const [u, w] of [[ia, ib], [ib, ic], [ic, ia]]) {
      const ek = u < w ? `${u}_${w}` : `${w}_${u}`;
      if (!edgeSet.has(ek)) { edgeSet.add(ek); edges.push([verts[u], verts[w]]); }
    }
  }
  ico.dispose();

  const strutGeo = new THREE.CylinderGeometry(0.95, 0.95, 1.0, 6);
  const strutMesh = new THREE.InstancedMesh(strutGeo, mats.hullRibs, edges.length);
  const dummy = new THREE.Object3D();
  const upAxis = new THREE.Vector3(0, 1, 0);
  const dir = new THREE.Vector3();
  for (let i = 0; i < edges.length; i++) {
    const [p1, p2] = edges[i];
    dir.subVectors(p2, p1);
    const len = dir.length();
    dummy.position.copy(p1).add(p2).multiplyScalar(0.5);
    dummy.quaternion.setFromUnitVectors(upAxis, dir.normalize());
    dummy.scale.set(1, len, 1);
    dummy.updateMatrix();
    strutMesh.setMatrixAt(i, dummy.matrix);
  }
  group.add(strutMesh);

  // Luminous Crystal Junction Nodes (soft snowflake star-points across the sphere!)
  const nodeGeo = new THREE.CylinderGeometry(2.6, 2.2, 2.0, 6);
  const nodeMesh = new THREE.InstancedMesh(nodeGeo, mats.ivoryClad, verts.length);
  const nodeGlowGeo = new THREE.SphereGeometry(1.15, 8, 8);
  const nodeGlowMesh = new THREE.InstancedMesh(nodeGlowGeo, mats.glowPearl, verts.length);
  for (let i = 0; i < verts.length; i++) {
    dummy.position.copy(verts[i]);
    dummy.quaternion.setFromUnitVectors(upAxis, verts[i].clone().normalize().negate());
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    nodeMesh.setMatrixAt(i, dummy.matrix);
    dummy.position.copy(verts[i]).multiplyScalar(1.006);
    dummy.updateMatrix();
    nodeGlowMesh.setMatrixAt(i, dummy.matrix);
  }
  group.add(nodeMesh, nodeGlowMesh);

  // Three Luminous Structural Meridian Arches + Glowing Ice-Cyan Rim Piping
  const archGeo = new THREE.TorusGeometry(SPHERE_R - 1.2, 1.84, 10, 112);
  const archGlowGeo = new THREE.TorusGeometry(SPHERE_R + 1.1, 0.34, 6, 112);
  for (const rot of [[0, 0, 0], [0, Math.PI / 2, 0], [Math.PI / 2, 0, 0]]) {
    const arch = new THREE.Mesh(archGeo, mats.ivoryClad);
    arch.rotation.set(...rot);
    const ag = new THREE.Mesh(archGlowGeo, mats.glowCyan);
    ag.rotation.set(...rot);
    group.add(arch, ag);
  }

  // External 6-Axis Crystalline "Snowflake Floating in Space" Docking Petals & Luminous Fins!
  const polarAxes = [
    new THREE.Vector3( 0,  1,  0), new THREE.Vector3( 0, -1,  0),
    new THREE.Vector3( 1,  0,  0), new THREE.Vector3(-1,  0,  0),
    new THREE.Vector3( 0,  0,  1), new THREE.Vector3( 0,  0, -1),
  ];

  // Build reusable delicate 6-fold snowflake rosette on each of the 6 cardinal poles of Yorktown!
  const buildRosetteGroup = (axisVec, isMainDock = false) => {
    const rg = new THREE.Group();
    rg.position.copy(axisVec).multiplyScalar(SPHERE_R + 1.5);
    rg.lookAt(axisVec.clone().multiplyScalar(SPHERE_R + 120));

    const outerR = isMainDock ? 42 : 34;
    rg.add(
      new THREE.Mesh(new THREE.TorusGeometry(outerR, 2.4, 10, 48), mats.ivoryClad),
      new THREE.Mesh(new THREE.TorusGeometry(outerR * 0.72, 1.1, 8, 36), mats.titaniumFrame),
      new THREE.Mesh(new THREE.TorusGeometry(outerR * 0.66, 0.65, 6, 48), mats.glowCyan),
      new THREE.Mesh(new THREE.TorusGeometry(outerR * 0.44, 0.45, 6, 36), mats.glowWarm)
    );

    // 6-fold crystalline snowflake feather spokes radiating gracefully outward
    const spokes = 6;
    for (let k = 0; k < spokes; k++) {
      const a = (k / spokes) * Math.PI * 2;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(3.2, outerR * 1.42, 1.4), mats.ivoryClad);
      fin.position.set(Math.cos(a) * (outerR * 0.92), Math.sin(a) * (outerR * 0.92), 4.0);
      fin.rotation.z = a + Math.PI / 2;
      rg.add(fin);

      const glowFin = new THREE.Mesh(new THREE.BoxGeometry(0.65, outerR * 1.35, 1.6), mats.glowCyan);
      glowFin.position.set(Math.cos(a) * (outerR * 0.94), Math.sin(a) * (outerR * 0.94), 4.5);
      glowFin.rotation.z = a + Math.PI / 2;
      rg.add(glowFin);

      // Snowflake crystalline chevron branches at tip
      for (const s of [-1, 1]) {
        const barb = new THREE.Mesh(new THREE.BoxGeometry(1.4, outerR * 0.46, 0.9), mats.titaniumFrame);
        const bx = Math.cos(a) * (outerR * 1.25) + Math.cos(a + s * 0.9) * (outerR * 0.16);
        const by = Math.sin(a) * (outerR * 1.25) + Math.sin(a + s * 0.9) * (outerR * 0.16);
        barb.position.set(bx, by, 4.2);
        barb.rotation.z = a + Math.PI / 2 + s * 0.85;
        rg.add(barb);
      }
    }

    // Slender crystalline spire projecting delicately into deep space
    const spireLen = isMainDock ? 26 : 36;
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 2.6, spireLen, 6), mats.ivoryClad);
    spire.rotation.x = Math.PI / 2;
    spire.position.z = spireLen * 0.5 + 2.0;
    rg.add(spire);

    const tipOrb = new THREE.Mesh(new THREE.SphereGeometry(1.6, 12, 10), mats.glowPearl);
    tipOrb.position.z = spireLen + 2.5;
    rg.add(tipOrb);

    // Soft additive halo at the snowflake crystal tip!
    const worldTip = axisVec.clone().multiplyScalar(SPHERE_R + spireLen + 5.0);
    addHalo(haloGroup, mats.glowTex, worldTip, 38, 0xb8f2ff, 0.52);

    return rg;
  };

  const rosettes = new THREE.Group();
  const materials = new Map();
  polarAxes.forEach((axis, i) => {
    const rosette = buildRosetteGroup(axis, i === 5);
    rosette.updateMatrixWorld(true);
    for (const mesh of rosette.children) {
      if (!materials.has(mesh.material)) materials.set(mesh.material, []);
      materials.get(mesh.material).push(mesh.geometry.clone().applyMatrix4(mesh.matrixWorld));
      mesh.geometry.dispose();
    }
  });
  for (const [material, pieces] of materials) {
    rosettes.add(new THREE.Mesh(mergeGeometries(pieces), material));
    pieces.forEach((geometry) => geometry.dispose());
  }
  group.add(rosettes);
  const exterior = buildExteriorEnvelope(group, mats, SPHERE_R, verts, edges, faces, polarAxes);


  // Translucent Iridescent Crystalline Snowglobe Dome Shader (Works gracefully from BOTH inside & outside!)
  const domeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uSunDir: { value: sunDir.clone().normalize() },
      uZenithColor: { value: new THREE.Color(0x1f5985) },
      uHorizonColor: { value: new THREE.Color(0x88dcf2) },
      uSunColor: { value: new THREE.Color(0xfff1d2) },
      uRimBoost: { value: 1.0 },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uSunDir;
      uniform vec3 uZenithColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform float uRimBoost;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        vec3 n = normalize(vWorldPos);
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float facing = abs(dot(viewDir, n));
        float fresnel = pow(1.0 - facing, 2.6);
        float sunDot = max(0.0, dot(n, uSunDir));
        float halo = pow(sunDot, 6.0) * 0.26 + pow(sunDot, 32.0) * 0.37;

        // Delicate crystalline ice-lattice shimmer across the glass sphere
        float latLines = abs(sin(acos(clamp(n.y, -1.0, 1.0)) * 24.0));
        float lonLines = abs(sin(atan(n.z, n.x) * 24.0));
        float frostGrid = smoothstep(0.985, 1.0, max(latLines, lonLines)) * 0.11;

        // Outside view gets luminous pearlescent snowflake edge glow; inside view stays crystal-clear & airy
        bool outside = length(cameraPosition) > 265.0;
        vec3 col = mix(uZenithColor, uHorizonColor, 0.36 + 0.52 * fresnel);
        col += vec3(0.76, 0.95, 1.0) * (fresnel * 0.72 * uRimBoost + frostGrid);
        col += uSunColor * halo;

        float baseAlpha = outside ? (0.022 + fresnel * 0.36 + frostGrid * 0.52) : (0.032 + fresnel * 0.20 + halo * 0.18 + frostGrid * 0.24);
        gl_FragColor = vec4(col, clamp(baseAlpha, 0.016, 0.47));
      }
    `,
  });
  group.add(new THREE.Mesh(new THREE.SphereGeometry(SPHERE_R + 1.2, 56, 36), domeMat));

  // Soft Outer Snowflake Corona Glow (Ethereal halo around the whole station when viewed from deep space!)
  const coronaMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    fog: false,
    uniforms: {
      uColor: { value: new THREE.Color(0x9be8ff) },
      uStrength: { value: 0.36 },
    },
    vertexShader: `
      varying vec3 vNormalW;
      varying vec3 vPosW;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vPosW = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uStrength;
      varying vec3 vNormalW;
      varying vec3 vPosW;
      void main() {
        vec3 viewDir = normalize(cameraPosition - vPosW);
        float rim = pow(clamp(1.0 - abs(dot(viewDir, vNormalW)), 0.0, 1.0), 3.4);
        float distFade = smoothstep(262.0, 320.0, length(cameraPosition));
        gl_FragColor = vec4(uColor, rim * uStrength * distFade);
      }
    `,
  });
  const corona = new THREE.Mesh(new THREE.SphereGeometry(SPHERE_R + 21, 44, 28), coronaMat);
  group.add(corona);

  // Soft Volumetric Sunlight Shafts inside the Atrium
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfff3d9, transparent: true, opacity: 0.045,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
  const beams = new THREE.Group();
  for (const [ox, oy, oz, rt, rb, len] of [[0, 0, 0, 26, 80, 340], [-46, 20, -28, 16, 52, 310], [42, -16, 26, 18, 56, 320]]) {
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, len, 22, 1, true), beamMat);
    cone.position.set(ox, oy, oz);
    beams.add(cone);
  }
  const updateSunBeams = (newSunDir, mood) => {
    domeMat.uniforms.uSunDir.value.copy(newSunDir).normalize();
    if (mood) {
      domeMat.uniforms.uZenithColor.value.setHex(mood.domeZenith);
      domeMat.uniforms.uHorizonColor.value.setHex(mood.domeHorizon);
      domeMat.uniforms.uSunColor.value.setHex(mood.sunHex);
      coronaMat.uniforms.uColor.value.setHex(mood.coronaHex);
      beamMat.color.setHex(mood.sunHex);
      beamMat.opacity = mood.beamOpacity * 0.62;
    }
    beams.position.copy(newSunDir).multiplyScalar(84);
    beams.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), newSunDir.clone().normalize());
  };
  updateSunBeams(sunDir);
  group.add(beams);

  scene.add(group);
  return {
    exterior, updateSunBeams,
    update(camera, tier) {
      exterior.update(camera, tier);
      const radius = camera.position.length();
      corona.visible = tier !== 0 && radius > 270;
      beams.visible = tier > 0 && radius < 285;
    },
  };
}

// ------------------------------------------------------------------
// 3. Luminous Central Starport Citadel & Floating Zero-G Hub Ring
// ------------------------------------------------------------------
function buildCentralStarportCitadel(scene, mats, haloGroup) {
  const citadel = new THREE.Group();
  const b = createArchetypeBuilder();

  const spirePts = [
    new THREE.Vector2(1.2, -56), new THREE.Vector2(6.5, -40), new THREE.Vector2(13.5, -20),
    new THREE.Vector2(20.0, -4), new THREE.Vector2(22.5,  4), new THREE.Vector2(16.0, 22),
    new THREE.Vector2(10.5, 42), new THREE.Vector2(2.2,  58),
  ];
  const coreBody = new THREE.LatheGeometry(spirePts, 30);
  b.add('curtainGlass', coreBody, 0, 0, 0);
  coreBody.dispose();

  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    const fin = new THREE.BoxGeometry(1.1, 96, 4.8);
    b.add('ivoryClad', fin, Math.cos(a) * 16.5, 0, Math.sin(a) * 16.5, 0, -a, 0);
    fin.dispose();
  }

  for (const [y, r, mat] of [
    [-26, 17, 'ivoryClad'], [-14, 24, 'titaniumFrame'], [0, 31, 'ivoryClad'],
    [14, 25, 'titaniumFrame'], [28, 17, 'ivoryClad'], [40, 11, 'brushedGold'],
  ]) {
    const disc = createCrispEllipseSlab(r, 2.0, r, 0.16, 34);
    b.add(mat, disc, 0, y - 1.0, 0);
    disc.dispose();
    const glow = new THREE.TorusGeometry(r + 0.35, 0.30, 8, 44);
    b.add(y === 0 ? 'glowWarm' : 'glowCyan', glow, 0, y, 0, Math.PI / 2, 0, 0);
    glow.dispose();
  }

  // Concentric Luminous Starport Rings + Inner Floating Garden Hub Ring
  for (const [rad, yOff, thick] of [[42, 6, 2.1], [54, -8, 2.4], [76, -2, 3.4]]) {
    const ring = new THREE.TorusGeometry(rad, thick, 10, 76);
    b.add(rad > 70 ? 'ivoryClad' : 'titaniumFrame', ring, 0, yOff, 0, Math.PI / 2, 0, 0);
    ring.dispose();
    const gRing = new THREE.TorusGeometry(rad + thick * 0.85, 0.34, 6, 76);
    b.add('glowCyan', gRing, 0, yOff, 0, Math.PI / 2, 0, 0);
    gRing.dispose();

    const spokes = rad > 70 ? 8 : 6;
    for (let k = 0; k < spokes; k++) {
      const a = (k / spokes) * Math.PI * 2 + (yOff * 0.04);
      const px = Math.cos(a) * rad, pz = Math.sin(a) * rad;
      if (rad < 70) {
        const pylon = new THREE.BoxGeometry(rad - 18, 1.9, 2.8);
        b.add('ivoryClad', pylon, Math.cos(a) * (rad * 0.5 + 8), yOff, Math.sin(a) * (rad * 0.5 + 8), 0, -a, 0);
        pylon.dispose();
      }
      const bay = createCrispSlab(7.2, 3.6, 6.2, 0.45, 0.08);
      b.add('ivoryClad', bay, px, yOff - 1.7, pz, 0, -a, 0);
      bay.dispose();
      if (rad > 70) {
        const pod = new THREE.SphereGeometry(2.9, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
        b.add('clearAtriumGlass', pod, px, yOff + 1.9, pz);
        pod.dispose();
        addHalo(haloGroup, mats.glowTex, new THREE.Vector3(px, yOff + 2.5, pz), 16, 0xffe4b3, 0.40);
      }
      const bayLight = new THREE.BoxGeometry(5.2, 1.0, 0.35);
      b.add('glowWarm', bayLight, Math.cos(a) * (rad + 3.1), yOff, Math.sin(a) * (rad + 3.1), 0, -a + Math.PI / 2, 0);
      bayLight.dispose();
    }
  }

  // Six-Way Luminous Crystal Transit Shafts connecting Starport to Arms
  for (const [dx, dy, dz] of [[0, -1, 0], [0, 1, 0], [-1, 0, 0], [1, 0, 0], [0, 0, 1]]) {
    const vDir = new THREE.Vector3(dx, dy, dz);
    const len = ARM_R - 22;
    const mid = vDir.clone().multiplyScalar(22 + len * 0.5);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vDir);
    const e = new THREE.Euler().setFromQuaternion(q);

    const tube = new THREE.CylinderGeometry(3.2, 3.2, len, 14);
    b.add('clearAtriumGlass', tube, mid.x, mid.y, mid.z, e.x, e.y, e.z);
    tube.dispose();
    const core = new THREE.CylinderGeometry(0.65, 0.65, len, 8);
    b.add('glowCyan', core, mid.x, mid.y, mid.z, e.x, e.y, e.z);
    core.dispose();
    for (let dist = 48; dist < ARM_R - 14; dist += 36) {
      const p = vDir.clone().multiplyScalar(dist);
      const collar = new THREE.TorusGeometry(4.2, 0.54, 8, 18);
      const qc = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), vDir);
      const ec = new THREE.Euler().setFromQuaternion(qc);
      b.add('ivoryClad', collar, p.x, p.y, p.z, ec.x, ec.y, ec.z);
      collar.dispose();
    }
  }

  const built = b.build();
  for (const [k, geo] of Object.entries(built)) {
    const m = new THREE.Mesh(geo, mats[k]);
    m.receiveShadow = true;
    citadel.add(m);
  }

  buildCentralPortDetail(citadel, mats);

  // Soft Central Core Halos (gives Yorktown its serene luminous heart visible even from deep space!)
  addHalo(haloGroup, mats.glowTex, new THREE.Vector3(0,  0, 0), 65, 0xb8f0ff, 0.31);
  addHalo(haloGroup, mats.glowTex, new THREE.Vector3(0,  58, 0), 32, 0xe8f9ff, 0.48);
  addHalo(haloGroup, mats.glowTex, new THREE.Vector3(0, -56, 0), 32, 0xe8f9ff, 0.48);

  const navHalo = new THREE.Mesh(new THREE.TorusGeometry(88, 0.55, 8, 72), mats.glowWarm);
  navHalo.rotation.x = Math.PI / 2 + 0.10;
  citadel.add(navHalo);

  scene.add(citadel);
  return { citadel, navHalo };
}

function buildCruisingStarship(scene, mats, haloGroup) {
  const ship = new THREE.Group();
  const b = createArchetypeBuilder();

  const saucerPts = [
    new THREE.Vector2(0.1, 1.8), new THREE.Vector2(4.2, 1.5), new THREE.Vector2(9.2, 0.75),
    new THREE.Vector2(11.6, 0.15), new THREE.Vector2(11.4, -0.35), new THREE.Vector2(7.5, -1.0), new THREE.Vector2(0.1, -1.2),
  ];
  const saucer = new THREE.LatheGeometry(saucerPts, 32);
  b.add('starshipHull', saucer, 0, 2.2, 10.5);
  saucer.dispose();

  const winBand = new THREE.TorusGeometry(10.1, 0.22, 6, 36);
  b.add('glowWarm', winBand, 0, 2.35, 10.5, Math.PI / 2, 0, 0);
  winBand.dispose();
  const bridge = new THREE.CylinderGeometry(1.6, 2.9, 1.1, 18);
  b.add('ivoryClad', bridge, 0, 4.1, 10.5);
  bridge.dispose();

  const neck = createCrispSlab(2.4, 5.2, 5.2, 0.25, 0.08);
  b.add('starshipHull', neck, 0, -2.2, 4.2, 0.35, 0, 0);
  neck.dispose();
  const secHull = new THREE.CylinderGeometry(2.6, 3.1, 15.5, 20);
  b.add('starshipHull', secHull, 0, -2.6, -2.5, Math.PI / 2, 0, 0);
  secHull.dispose();
  const deflector = new THREE.SphereGeometry(2.3, 18, 12);
  b.add('glowCyan', deflector, 0, -2.6, 5.1);
  deflector.dispose();
  const deflectorRing = new THREE.TorusGeometry(2.55, 0.30, 8, 24);
  b.add('brushedGold', deflectorRing, 0, -2.6, 5.1);
  deflectorRing.dispose();

  for (const s of [-1, 1]) {
    const pylon = new THREE.BoxGeometry(0.95, 7.6, 3.6);
    b.add('starshipHull', pylon, s * 4.5, 0.4, -5.0, -0.25, 0, -s * 0.72);
    pylon.dispose();
    const nac = new THREE.CylinderGeometry(1.25, 1.05, 19.5, 16);
    b.add('starshipHull', nac, s * 7.8, 3.2, -7.8, Math.PI / 2, 0, 0);
    nac.dispose();
    const bussard = new THREE.SphereGeometry(1.26, 14, 12);
    b.add('glowWarm', bussard, s * 7.8, 3.2, 2.0);
    bussard.dispose();
    const strip = new THREE.BoxGeometry(0.26, 0.68, 15.0);
    b.add('glowCyan', strip, s * 9.0, 3.2, -8.4);
    b.add('glowCyan', strip, s * 6.6, 3.2, -8.4);
    strip.dispose();
  }

  const built = b.build();
  for (const [k, geo] of Object.entries(built)) ship.add(new THREE.Mesh(geo, mats[k]));
  // Soft deflector glow sprite attached to ship
  const defHalo = addHalo(ship, mats.glowTex, new THREE.Vector3(0, -2.6, 6.2), 14, 0x8ceeff, 0.65);
  void haloGroup; void defHalo;
  ship.scale.setScalar(1.32);
  scene.add(ship);
  return ship;
}

// ------------------------------------------------------------------
// 4. Widened Habitable Gravity Arms (88 / 64 / 54) + Luminous Skybridges + Cliffside Glass Balustrades
// ------------------------------------------------------------------
function buildGravityArms(scene, mats, haloGroup) {
  const armsGroup = new THREE.Group();
  armsGroup.name = 'Gravity arm decks';
  const maglevCurves = [];

  for (const cfg of ARM_CONFIGS) {
    const armG = new THREE.Group();
    const segs = 320;
    const halfW = cfg.width * 0.5;
    const rTop = cfg.radius;
    const rBot = cfg.radius + 10.6;

    const pos = [], uvs = [], idx = [];
    for (let i = 0; i <= segs; i++) {
      const th = (i / segs) * Math.PI * 2;
      const y = -rTop * Math.cos(th);
      const z = -rTop * Math.sin(th);
      pos.push(-halfW, y, z, halfW, y, z);
      uvs.push(0, i * 0.192, 1, i * 0.192);
      if (i < segs) {
        const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
        idx.push(a, c, b, b, c, d);
      }
    }
    const topGeo = new THREE.BufferGeometry();
    topGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    topGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    topGeo.setIndex(idx);
    topGeo.computeVertexNormals();
    const topMesh = new THREE.Mesh(topGeo, mats.boulevardDeck);
    topMesh.receiveShadow = true;
    armG.add(topMesh);

    // Sleek sculpted pearl-titanium underside ribs + warm glowing cliffside sub-deck promenade galleries
    const ribGeo = new THREE.BoxGeometry(cfg.width + 5.6, 4.2, 2.2);
    const ribMesh = new THREE.InstancedMesh(ribGeo, mats.ivoryClad, 64);
    const edgeLightGeo = new THREE.BoxGeometry(0.42, 0.85, 10.4);
    const edgeLightMesh = new THREE.InstancedMesh(edgeLightGeo, mats.glowCyan, 128);
    const subDeckGeo = new THREE.BoxGeometry(cfg.width * 0.66, 2.4, 8.4);
    const subDeckMesh = new THREE.InstancedMesh(subDeckGeo, mats.titaniumFrame, 64);
    const subLightGeo = new THREE.BoxGeometry(cfg.width * 0.68, 0.45, 7.6);
    const subLightMesh = new THREE.InstancedMesh(subLightGeo, mats.glowWarm, 64);

    const spine = new THREE.Mesh(new THREE.TorusGeometry(rBot, 2.4, 8, 96), mats.titaniumFrame);
    spine.rotation.y = Math.PI / 2;
    armG.add(spine);

    const dummy = new THREE.Object3D();
    for (let i = 0; i < 64; i++) {
      const th = (i / 64) * Math.PI * 2;
      dummy.position.set(0, -(rTop + 2.8) * Math.cos(th), -(rTop + 2.8) * Math.sin(th));
      dummy.rotation.set(th, 0, 0);
      dummy.updateMatrix();
      ribMesh.setMatrixAt(i, dummy.matrix);

      dummy.position.set(0, -(rTop + 6.8) * Math.cos(th), -(rTop + 6.8) * Math.sin(th));
      dummy.updateMatrix();
      subDeckMesh.setMatrixAt(i, dummy.matrix);
      subLightMesh.setMatrixAt(i, dummy.matrix);

      for (let side = 0; side < 2; side++) {
        const sx = side === 0 ? -(halfW - 0.30) : (halfW - 0.30);
        dummy.position.set(sx, -(rTop - 0.55) * Math.cos(th), -(rTop - 0.55) * Math.sin(th));
        dummy.rotation.set(th, 0, 0);
        dummy.updateMatrix();
        edgeLightMesh.setMatrixAt(i * 2 + side, dummy.matrix);
      }
    }
    armG.add(ribMesh, edgeLightMesh, subDeckMesh, subLightMesh);

    // Sleek Luminous Maglev Crystal Viaduct Spine
    const railR = rTop - 5.4;
    const railRing = new THREE.Mesh(new THREE.TorusGeometry(railR, 0.36, 8, 120), mats.ivoryClad);
    railRing.rotation.y = Math.PI / 2;
    armG.add(railRing);
    const railGlow = new THREE.Mesh(new THREE.TorusGeometry(railR - 0.30, 0.14, 6, 120), mats.glowCyan);
    railGlow.rotation.y = Math.PI / 2;
    armG.add(railGlow);

    const pilGeo = new THREE.CylinderGeometry(0.24, 0.38, 5.5, 8);
    const pilMesh = new THREE.InstancedMesh(pilGeo, mats.ivoryClad, 64);
    for (let i = 0; i < 64; i++) {
      const th = (i / 64) * Math.PI * 2;
      dummy.position.set(0, -(rTop - 2.7) * Math.cos(th), -(rTop - 2.7) * Math.sin(th));
      dummy.rotation.set(th, 0, 0);
      dummy.updateMatrix();
      pilMesh.setMatrixAt(i, dummy.matrix);
    }
    armG.add(pilMesh);

    // Graceful Elevated Glass Pedestrian Sky-Arches spanning across the Waterfront Boulevard (High Habitability!)
    if (cfg.id === 0 || cfg.id === 1) {
      const archCount = cfg.id === 0 ? 12 : 8;
      const spanW = cfg.id === 0 ? 34 : 28;
      const bridgeDeckGeo = createCrispSlab(spanW, 0.28, 3.0, 0.3, 0.03);
      const bridgeCanopyGeo = new THREE.CylinderGeometry(1.6, 1.6, spanW - 2, 12, 1, true, 0, Math.PI);
      bridgeCanopyGeo.rotateZ(Math.PI / 2);
      const bridgeGlowGeo = new THREE.BoxGeometry(spanW - 1, 0.10, 0.14);

      const bridgeKits = new Map([
        [mats.ivoryClad, []], [mats.clearAtriumGlass, []], [mats.glowWarm, []],
      ]);
      const local = new THREE.Matrix4(), placement = new THREE.Matrix4();
      const unit = new THREE.Vector3(1, 1, 1);
      for (let k = 0; k < archCount; k++) {
        const th = (k / archCount) * Math.PI * 2 + 0.11;
        if (Math.abs(wrapAngleDiff(th, Math.PI)) < 0.18) continue;
        const f = armSurfaceFrame(cfg.id, th, 0, 10.2);
        placement.compose(f.pos, f.quat, unit);
        for (const [material, geometry, height, z] of [
          [mats.ivoryClad, bridgeDeckGeo, 0, 0],
          [mats.clearAtriumGlass, bridgeCanopyGeo, 1.6, 0],
          [mats.glowWarm, bridgeGlowGeo, -0.04, 1.52],
          [mats.glowWarm, bridgeGlowGeo, -0.04, -1.52],
        ]) {
          local.copy(placement).multiply(new THREE.Matrix4().makeTranslation(0, height, z));
          bridgeKits.get(material).push(geometry.clone().applyMatrix4(local));
        }
      }
      for (const [material, pieces] of bridgeKits) {
        armsGroup.add(new THREE.Mesh(mergeGeometries(pieces), material));
        pieces.forEach((geometry) => geometry.dispose());
      }
      bridgeDeckGeo.dispose();
      bridgeCanopyGeo.dispose();
      bridgeGlowGeo.dispose();
    }

    armG.quaternion.copy(cfg.rot);
    armsGroup.add(armG);
    maglevCurves.push({ armId: cfg.id, railR, rot: cfg.rot });
  }

  // Luminous Circular Transit & Reflecting Fountain Plazas at Arm 0 × Arm 1 Intersections!
  for (const thPlaza of [0, Math.PI]) {
    const f = armSurfaceFrame(0, thPlaza, 0, 0.35);
    const pg = new THREE.Group();
    pg.position.copy(f.pos);
    pg.quaternion.copy(f.quat);
    pg.add(
      new THREE.Mesh(new THREE.CylinderGeometry(15.5, 16.2, 0.55, 36), mats.ivoryClad),
      new THREE.Mesh(new THREE.CylinderGeometry(11.8, 12.0, 0.65, 36), mats.waterPool),
      new THREE.Mesh(new THREE.TorusGeometry(12.2, 0.24, 8, 40), mats.glowCyan).rotateX(Math.PI / 2),
      new THREE.Mesh(new THREE.TorusGeometry(15.6, 0.18, 8, 44), mats.glowWarm).rotateX(Math.PI / 2)
    );
    armsGroup.add(pg);
    addHalo(haloGroup, mats.glowTex, f.pos.clone().addScaledVector(f.up, 3.0), 32, 0xa8f2ff, 0.42);
  }

  scene.add(armsGroup);
  return { maglevCurves };
}

// ------------------------------------------------------------------
// 5. Populate Widened Dual-Row Habitable Metropolis + Warm Promenade Lamps + Landmark Halos
// ------------------------------------------------------------------
function populateMegacity(scene, mats, haloGroup) {
  const landmarks = makeLandmarkKits(buildAllHeroArchetypes());
  const kits = { ...landmarks, ...buildInfillKits() };
  const placements = Object.fromEntries(Object.keys(kits).map((key) => [key, []]));
  const bounds = Object.fromEntries(Object.entries(kits).map(([type, kit]) => [type, buildingBounds(kit)]));
  const occupied = ARM_CONFIGS.map(() => []);

  const pushPlot = (type, armId, theta, lateralU, yawLocal = 0, scale = 1.0, seed = 0, withHalo = false) => {
    const f = armSurfaceFrame(armId, theta, lateralU, 0);
    const qYaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yawLocal);
    const finalQuat = f.quat.clone().multiply(qYaw);
    const m = new THREE.Matrix4().compose(f.pos, finalQuat, new THREE.Vector3(scale, scale, scale));
    placements[type].push({ matrix: m, seed, scale, armId, theta });
    const box = bounds[type];
    const x = Math.max(Math.abs(box.min.x), Math.abs(box.max.x)) * scale;
    const z = Math.max(Math.abs(box.min.z), Math.abs(box.max.z)) * scale;
    const c = Math.abs(Math.cos(yawLocal)), t = Math.abs(Math.sin(yawLocal));
    occupied[armId].push({ theta, u: lateralU, halfX: c * x + t * z, halfZ: t * x + c * z });

    if (withHalo) {
      const hOff = type === 'helicalSpire' ? 49 : type === 'starSailHotel' ? 46 : type === 'forestCanopy' ? 32 : 24;
      const topPos = armSurfaceFrame(armId, theta, lateralU, hOff * scale).pos;
      const col = (type === 'forestCanopy' || type === 'sailMall') ? 0xffe4b3 : 0xb5f2ff;
      addHalo(haloGroup, mats.glowTex, topPos, 15 * scale, col, 0.25);
    }
  };

  // Curated Hero Showcase Waterfront Boulevard on Arm 0 (Keeping θ≈0 plaza clear for grand entrance!)
  const heroInner = [
    ['forestCanopy',   0.10, -20.5,  0.2,  1.05, true],
    ['helicalSpire',   0.11,  20.5, -0.3,  1.08, true],
    ['twistedTwins',   0.22, -20.5,  0.0,  1.03, true],
    ['sailMall',       0.23,  21.0,  Math.PI, 1.05, true],
    ['atriumCube',     0.34, -21.0,  0.0,  1.04, true],
    ['starSailHotel',  0.35,  21.0,  Math.PI * 0.5, 1.05, true],
    ['megaTimber',     0.46, -20.5,  0.4,  1.04, false],
    ['bioDomePlaza',   0.47,  20.5,  0.0,  1.06, true],
    ['luxuryMidriseA', -0.11, -20.5, 0.0,  1.04, false],
    ['luxuryMidriseB', -0.11,  20.5, Math.PI, 1.04, false],
    ['luxuryMidriseB',  0.58, -20.5, 0.0,  1.04, false],
    ['starshipDrydock', 0.59,  21.0, Math.PI, 1.00, false],
    ['helicalSpire',   -0.23, -20.5, 0.0,  1.02, true],
    ['forestCanopy',   -0.23,  20.5, 0.0,  1.02, true],
  ];
  heroInner.forEach(([type, th, u, yaw, sc, hl], idx) => pushPlot(type, 0, th, u, yaw, sc, idx + 1, hl));

  const poolTypes = [
    'luxuryMidriseA', 'twistedTwins', 'luxuryMidriseB', 'forestCanopy',
    'helicalSpire', 'sailMall', 'atriumCube', 'megaTimber',
    'starSailHotel', 'bioDomePlaza', 'luxuryMidriseA', 'starshipDrydock',
  ];
  const outerCliffPool = [
    'luxuryMidriseA', 'luxuryMidriseB', 'bioDomePlaza', 'megaTimber',
    'sailMall', 'forestCanopy', 'twistedTwins',
  ];

  // Rest of Arm 0 Inner + Outer Cliffside Garden Residences
  for (let i = 0; i < 40; i++) {
    const th = (i / 40) * Math.PI * 2;
    const nearCross = Math.abs(wrapAngleDiff(th, 0)) < 0.09 || Math.abs(wrapAngleDiff(th, Math.PI)) < 0.16;
    if (!nearCross && th >= 0.68 && th <= Math.PI * 2 - 0.28) {
      for (const side of [-1, 1]) {
        const k = poolTypes[(i * 5 + (side > 0 ? 3 : 0)) % poolTypes.length];
        const sc = 0.88 + ((i * 7 + (side > 0 ? 2 : 5)) % 4) * 0.08;
        pushPlot(k, 0, th, side * 20.5, side > 0 ? Math.PI : 0, sc, i * 13 + side, i % 5 === 0 && side > 0);
      }
    }
    if (i % 2 === 0 && Math.abs(wrapAngleDiff(th, 0)) > 0.14 && Math.abs(wrapAngleDiff(th, Math.PI)) > 0.18) {
      for (const side of [-1, 1]) {
        const k = outerCliffPool[(i * 3 + (side > 0 ? 5 : 1)) % outerCliffPool.length];
        const sc = 0.78 + ((i * 5 + side) % 3) * 0.07;
        pushPlot(k, 0, th + 0.04, side * 35.4, side > 0 ? Math.PI : 0, sc, i * 31 + side, false);
      }
    }
  }

  // Arm 1 (Vertical 90° Meridian Arm — width 64)
  for (let i = 0; i < 36; i++) {
    const th = (i / 36) * Math.PI * 2;
    if (Math.abs(wrapAngleDiff(th, 0)) < 0.20 || Math.abs(wrapAngleDiff(th, Math.PI)) < 0.20) continue;
    for (const side of [-1, 1]) {
      const k = poolTypes[(i * 7 + (side > 0 ? 1 : 4)) % poolTypes.length];
      const sc = 0.86 + ((i * 3 + (side > 0 ? 1 : 3)) % 4) * 0.09;
      pushPlot(k, 1, th, side * 19.6, side > 0 ? Math.PI : 0, sc, i * 17 + side, i % 6 === 0 && side > 0);
    }
  }

  // Arm 2 (Diagonal 52° Harbour Garden Arm — width 54)
  for (let i = 0; i < 30; i++) {
    const th = (i / 30) * Math.PI * 2;
    const harbourPool = ['bioDomePlaza', 'sailMall', 'helicalSpire', 'twistedTwins', 'luxuryMidriseA', 'atriumCube', 'starSailHotel', 'forestCanopy'];
    for (const side of [-1, 1]) {
      const k = harbourPool[(i * 3 + (side > 0 ? 2 : 0)) % harbourPool.length];
      const sc = 0.82 + ((i * 5) % 4) * 0.08;
      pushPlot(k, 2, th, side * 16.8, side > 0 ? Math.PI : 0, sc, i * 23 + side, i % 7 === 0 && side > 0);
    }
  }

  function intersectsOtherDeck(armId, theta, u, halfX, halfZ) {
    const f = armSurfaceFrame(armId, theta, u, 0);
    const clearance = Math.min(7, 0.55 * Math.hypot(halfX, halfZ));
    for (const other of ARM_CONFIGS) {
      if (other.id === armId) continue;
      const local = f.pos.clone().addScaledVector(f.up, 1.8).applyQuaternion(ARM_INV_ROT[other.id]);
      if (Math.abs(local.x) < other.width * 0.5 + clearance &&
          Math.abs(Math.hypot(local.y, local.z) - other.radius) < 7.5 + clearance) return true;
    }
    return false;
  }

  const landmarkCount = Object.values(placements).reduce((total, list) => total + list.length, 0);
  placeInfill(ARM_CONFIGS, occupied, pushPlot, intersectsOtherDeck);
  const cityGroup = new THREE.Group();
  const buildings = renderBuildingPopulation(cityGroup, mats, kits, placements);

  // Warm Futuristic Arc Promenade Streetlamps lining Arm 0 & Arm 1 Waterfronts (Intimate Human Habitability!)
  const lampPostGeo = new THREE.CylinderGeometry(0.055, 0.085, 3.4, 6);
  const lampHeadGeo = new THREE.SphereGeometry(0.24, 8, 8);
  const lampTransforms = [];
  for (let i = 0; i < 48; i++) {
    const th = -0.32 + i * 0.026;
    for (const u of [-10.6, 10.6]) lampTransforms.push({ armId: 0, th, u });
  }
  for (let i = 0; i < 28; i++) {
    const th = 0.24 + i * 0.042;
    for (const u of [-7.8, 7.8]) lampTransforms.push({ armId: 1, th, u });
  }
  const lampPosts = new THREE.InstancedMesh(lampPostGeo, mats.ivoryClad, lampTransforms.length);
  const lampHeads = new THREE.InstancedMesh(lampHeadGeo, mats.glowWarm, lampTransforms.length);
  const oneScale = new THREE.Vector3(1, 1, 1);
  for (let i = 0; i < lampTransforms.length; i++) {
    const lt = lampTransforms[i];
    const fp = armSurfaceFrame(lt.armId, lt.th, lt.u, 1.7);
    const fh = armSurfaceFrame(lt.armId, lt.th, lt.u, 3.45);
    lampPosts.setMatrixAt(i, new THREE.Matrix4().compose(fp.pos, fp.quat, oneScale));
    lampHeads.setMatrixAt(i, new THREE.Matrix4().compose(fh.pos, fh.quat, oneScale));
  }
  cityGroup.add(lampPosts, lampHeads);

  scene.add(cityGroup);
  return { buildings, landmarkCount, archetypes: Object.keys(kits).length };
}

// ------------------------------------------------------------------
// 6. Serene Living Motion: Streamlined Glass Pods, Crystal Maglev, Orbital Shuttles & Drifting Sunlight Motes
// ------------------------------------------------------------------
function buildSereneTransitAndMotes(scene, mats, maglevCurves) {
  // 140 Graceful Atrium Orbital Shuttles
  const shuttleCount = 140;
  const shuttleBodies = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.26, 1.35, 4, 8), mats.ivoryClad, shuttleCount);
  const shuttleGlows  = new THREE.InstancedMesh(new THREE.BoxGeometry(0.60, 0.14, 0.40), mats.glowCyan, shuttleCount);
  const orbits = [];
  for (let i = 0; i < shuttleCount; i++) {
    const lane = i % 5;
    const radius = lane === 0 ? (84 + (i % 7) * 6) : (110 + (i % 12) * 8);
    const speed = (0.032 + (i % 8) * 0.005) * (i % 2 === 0 ? 1 : -1);
    const phase = (i / shuttleCount) * Math.PI * 2;
    const tiltX = ((i * 37) % 100) / 100 * Math.PI;
    const tiltZ = ((i * 53) % 100) / 100 * Math.PI;
    orbits.push({ radius, speed, phase, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(tiltX, 0, tiltZ)) });
  }
  scene.add(shuttleBodies, shuttleGlows);

  // 18 Sleek Illuminated Crystal Maglev Trains
  const trainCount = 18;
  const trainMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1.10, 0.85, 8.6), mats.ivoryClad, trainCount);
  const trainStripMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1.18, 0.24, 8.2), mats.glowCyan, trainCount);
  const trains = [];
  for (let i = 0; i < trainCount; i++) {
    const curve = maglevCurves[i % maglevCurves.length];
    trains.push({ curve, theta: (i / trainCount) * Math.PI * 2, speed: (0.038 + (i % 3) * 0.009) * (i % 2 === 0 ? 1 : -1) });
  }
  scene.add(trainMesh, trainStripMesh);

  // 210 Smooth Streamlined Autonomous Glass Hover-Pods gliding along Boulevard Lanes
  const podCount = 210;
  const podBodyMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.68, 0.36, 1.55), mats.ivoryClad, podCount);
  const podHeadMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.56, 0.16, 0.26), mats.glowWarm, podCount);
  const podAquaMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.74, 0.08, 1.35), mats.glowCyan, podCount);
  const pods = [];
  for (let i = 0; i < podCount; i++) {
    const armId = i % 3;
    const dir = (i % 2 === 0) ? 1 : -1;
    const laneOffset = dir * (7.15 + (i % 4) * 0.70);
    const widthScale = ARM_CONFIGS[armId].width / 88;
    pods.push({
      armId, dir,
      u: laneOffset * widthScale,
      theta: ((i * 19) % podCount) / podCount * Math.PI * 2,
      speed: (0.022 + (i % 5) * 0.004) * dir,
    });
  }
  scene.add(podBodyMesh, podHeadMesh, podAquaMesh);

  // 520 Gentle Drifting Atmospheric Sunlight Motes inside the Snowglobe Atrium!
  const moteCount = 520;
  const motePos = new Float32Array(moteCount * 3);
  const moteBase = [];
  for (let i = 0; i < moteCount; i++) {
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    const r = 45 + Math.random() * 168;
    const x = r * Math.sin(ph) * Math.cos(th);
    const y = r * Math.cos(ph);
    const z = r * Math.sin(ph) * Math.sin(th);
    motePos[i * 3] = x; motePos[i * 3 + 1] = y; motePos[i * 3 + 2] = z;
    moteBase.push({ x, y, z, phase: Math.random() * Math.PI * 2, spd: 0.25 + Math.random() * 0.35 });
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    map: mats.glowTex,
    color: 0xe6f8ff,
    size: 2.6,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  const dummy = new THREE.Object3D();
  const pCur = new THREE.Vector3(), pNext = new THREE.Vector3();
  const rollAxis = new THREE.Vector3(1, 0, 0);
  for (const mesh of [shuttleBodies, shuttleGlows, trainMesh, trainStripMesh, podBodyMesh, podHeadMesh, podAquaMesh]) {
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  }

  function transitPose(armId, theta, u, h) {
    const cfg = ARM_CONFIGS[armId];
    const r = cfg.radius - h;
    dummy.position.set(u, -r * Math.cos(theta), -r * Math.sin(theta)).applyQuaternion(cfg.rot);
    dummy.quaternion.setFromAxisAngle(rollAxis, theta).premultiply(cfg.rot);
    dummy.updateMatrix();
  }

  return function updateLiving(timeSec) {
    for (let i = 0; i < shuttleCount; i++) {
      const o = orbits[i];
      const a = o.phase + timeSec * o.speed;
      const aNext = a + Math.sign(o.speed) * 0.03;
      pCur.set(Math.cos(a) * o.radius, 0, Math.sin(a) * o.radius).applyQuaternion(o.q);
      pNext.set(Math.cos(aNext) * o.radius, 0, Math.sin(aNext) * o.radius).applyQuaternion(o.q);
      dummy.position.copy(pCur); dummy.lookAt(pNext); dummy.updateMatrix();
      shuttleBodies.setMatrixAt(i, dummy.matrix);
      shuttleGlows.setMatrixAt(i, dummy.matrix);
    }
    shuttleBodies.instanceMatrix.needsUpdate = true;
    shuttleGlows.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < trainCount; i++) {
      const tr = trains[i];
      const th = tr.theta + timeSec * tr.speed;
      transitPose(tr.curve.armId, th, 0, 5.95);
      trainMesh.setMatrixAt(i, dummy.matrix);
      trainStripMesh.setMatrixAt(i, dummy.matrix);
    }
    trainMesh.instanceMatrix.needsUpdate = true;
    trainStripMesh.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < podCount; i++) {
      const pod = pods[i];
      const th = pod.theta + timeSec * pod.speed;
      transitPose(pod.armId, th, pod.u, 0.36);
      podBodyMesh.setMatrixAt(i, dummy.matrix);
      podAquaMesh.setMatrixAt(i, dummy.matrix);

      transitPose(pod.armId, th + pod.dir * 0.0032, pod.u, 0.36);
      podHeadMesh.setMatrixAt(i, dummy.matrix);
    }
    podBodyMesh.instanceMatrix.needsUpdate = true;
    podHeadMesh.instanceMatrix.needsUpdate = true;
    podAquaMesh.instanceMatrix.needsUpdate = true;

    const mArr = moteGeo.attributes.position.array;
    for (let i = 0; i < moteCount; i++) {
      const mb = moteBase[i];
      mArr[i * 3]     = mb.x + Math.sin(timeSec * mb.spd + mb.phase) * 2.2;
      mArr[i * 3 + 1] = mb.y + Math.cos(timeSec * mb.spd * 0.8 + mb.phase) * 2.0;
      mArr[i * 3 + 2] = mb.z + Math.sin(timeSec * mb.spd * 0.6 + mb.phase * 1.4) * 2.2;
    }
    moteGeo.attributes.position.needsUpdate = true;
  };
}

export function buildYorktownSnowflakeWorld(scene, mats, initialSunDir) {
  const space = buildOuterSpace(scene);
  const haloGroup = new THREE.Group();
  scene.add(haloGroup);

  const dome = buildSnowflakeDome(scene, mats, initialSunDir, haloGroup);
  const citadel = buildCentralStarportCitadel(scene, mats, haloGroup);
  const starship = buildCruisingStarship(scene, mats, haloGroup);
  const arms = buildGravityArms(scene, mats, haloGroup);
  const city = populateMegacity(scene, mats, haloGroup);
  const deck = buildDeckInfrastructure(scene, mats, ARM_CONFIGS, armSurfaceFrame);
  const updateLiving = buildSereneTransitAndMotes(scene, mats, arms.maglevCurves);

  return {
    counts: {
      buildings: city.buildings.total,
      landmarks: city.landmarkCount,
      archetypes: city.archetypes,
      shellPanels: dome.exterior.panels,
      shellEdges: dome.exterior.edges,
      docks: dome.exterior.docks,
      arrays: dome.exterior.arrays,
      deckBays: deck.structuralBays,
    },
    detailStats: city.buildings.stats,
    updateDetail(camera, tier, time, height, force = false) {
      city.buildings.update(camera, tier, time, height, force);
      deck.update(camera, tier);
      dome.update(camera, tier);
    },
    haloGroup,
    setHaloScale(mult) {
      haloGroup.children.forEach((sp) => {
        if (sp.material && sp.userData.baseOpacity !== undefined) {
          sp.material.opacity = Math.min(1.0, sp.userData.baseOpacity * mult);
        }
      });
    },
    updateSun(newSunDir, mood) {
      dome.updateSunBeams(newSunDir, mood);
      if (space.nebulaMat.map) {
        space.nebulaMat.color.setHex(mood?.id === 'nocturne' ? 0xb8d0ff : mood?.id === 'dawn' ? 0xffeede : 0xffffff);
      }
    },
    update(timeSec) {
      const cycle = (timeSec * 0.016) % 1;
      const sz = -230 + cycle * 360;
      const sy = 26 - Math.sin(cycle * Math.PI) * 14;
      const sx = -28 + Math.sin(cycle * Math.PI * 2) * 18;
      starship.position.set(sx, sy, sz);
      starship.rotation.set(0.03, 0.06 * Math.cos(cycle * Math.PI), -0.05 * Math.sin(cycle * Math.PI));
      citadel.navHalo.rotation.z = timeSec * 0.06;
      updateLiving(timeSec);
    },
  };
}
