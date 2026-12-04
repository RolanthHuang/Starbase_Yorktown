import * as THREE from '../../vendor/three.module.js';
import { mergeGeometries } from '../core/geo-utils.mjs';

const finishes = {
  ivoryClad: [0xffffff, 0xf8f1e7, 0xe1edf1, 0xd9e4eb, 0xf6ebdf],
  urbanCeramic: [0xf4f6f2, 0xc5dce8, 0xcdc9b6, 0xacc4cb, 0xf0dcc1, 0xe3e7ea],
  urbanGlass: [0xe8eef9, 0xf8e4ca, 0xcadfe8, 0xd6ebe2, 0xe9d8cf],
  curtainGlass: [0xffffff, 0xd2eaf9, 0xe6eef0, 0xf7e7c9],
  emeraldGlass: [0xf0f9f0, 0xb7ded5, 0xe4f5fa, 0xe1ede6],
  goldGlass: [0xffffff, 0xfbe5c9, 0xe5ddd4, 0xcddbe2],
  champagneStone: [0xffffff, 0xeee0c5, 0xe2e1d6, 0xf4ecde],
};

const quality = [
  { range: 29, triangles: 26000, threshold: 60, skyline: 109, interval: 100 },
  { range: 55, triangles: 79000, threshold: 43, skyline: 84, interval: 82 },
  { range: 108, triangles: 238000, threshold: 31, skyline: 56, interval: 65 },
];

const colorPalettes = Object.fromEntries(Object.entries(finishes).map(([key, palette]) => [
  key, palette.map((hex) => new THREE.Color(hex)),
]));

export function buildingBounds(kit) {
  const box = new THREE.Box3();
  for (const geometry of Object.values(kit.near)) {
    geometry.computeBoundingBox();
    box.union(geometry.boundingBox);
  }
  return box;
}

function addShadowProxies(group, plotsByType) {
  const box = new THREE.BoxGeometry();
  const pieces = [];
  for (const list of Object.values(plotsByType)) {
    for (const plot of list) {
      if (plot.armId !== 0 || Math.atan2(Math.sin(plot.theta), Math.cos(plot.theta)) < -0.53) continue;
      if (plot.center.y > -127 || Math.abs(plot.center.z) > 150) continue;
      const size = plot.bounds.getSize(new THREE.Vector3());
      if (size.y < 4.5) continue;
      const shape = box.clone();
      shape.scale(size.x * 0.62, size.y * 0.82, size.z * 0.62);
      shape.translate(0, size.y * 0.40, 0);
      shape.applyMatrix4(plot.matrix);
      pieces.push(shape);
    }
  }
  box.dispose();
  if (pieces.length === 0) return;
  const proxy = new THREE.Mesh(mergeGeometries(pieces), new THREE.MeshBasicMaterial({
    colorWrite: false, depthWrite: false,
  }));
  proxy.name = 'Static architecture shadow casters';
  proxy.castShadow = true;
  group.add(proxy);
  for (const geo of pieces) geo.dispose();
}

function skylinePrototype(far) {
  const ceramic = ['urbanCeramic', 'champagneStone', 'anodizedBlue']
    .map((key) => far[key]).filter(Boolean);
  const distant = { urbanCeramic: mergeGeometries(ceramic) };
  if (far.urbanGlass) distant.urbanGlass = far.urbanGlass;
  return distant;
}

export function renderBuildingPopulation(parent, mats, kits, plotsByType) {
  const groups = [];
  const root = new THREE.Group();
  root.name = 'District buildings with adaptive architectural detail';
  const center = new THREE.Vector3();
  let total = 0;

  for (const [type, list] of Object.entries(plotsByType)) {
    if (!list.length) continue;
    total += list.length;
    const prototype = kits[type];
    const dimensions = buildingBounds(prototype);
    const shell = dimensions.getBoundingSphere(new THREE.Sphere());
    let nearCost = 0;
    const distant = skylinePrototype(prototype.far);
    const meshes = ['distant', 'far', 'near'].map((level) =>
      Object.entries(level === 'distant' ? distant : prototype[level]).map(([key, geo]) => {
        if (level === 'near') nearCost += (geo.index?.count || geo.attributes.position.count) / 3;
        const mesh = new THREE.InstancedMesh(geo, mats[key], list.length);
        mesh.name = type + '/' + level + '/' + key;
        mesh.count = 0;
        mesh.frustumCulled = false;
        mesh.visible = false;
        mesh.receiveShadow = level === 'near' && !mats[key].transparent;
        mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        const colors = colorPalettes[key];
        if (colors) {
          mesh.setColorAt(0, colors[0]);
          mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
        }
        root.add(mesh);
        return { mesh, colors };
      })
    );
    for (const plot of list) {
      plot.center = center.copy(shell.center).applyMatrix4(plot.matrix).clone();
      plot.sphere = new THREE.Sphere(plot.center, shell.radius * plot.scale + 1.3);
      plot.cost = nearCost;
      plot.level = -1;
      plot.previous = -2;
      plot.bounds = dimensions;
    }
    groups.push({ list, meshes });
  }

  addShadowProxies(root, plotsByType);
  parent.add(root);

  const frustum = new THREE.Frustum();
  const projection = new THREE.Matrix4();
  const viewport = new THREE.Vector3();
  const candidates = [];
  const stats = { visible: 0, detailed: 0, nearTriangles: 0 };
  let lastUpdate = -Infinity;

  function update(camera, tier, now, viewHeight, force = false) {
    const preset = quality[tier];
    if (!force && now - lastUpdate < preset.interval) return;
    lastUpdate = now;
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const pixelScale = viewHeight / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)));
    candidates.length = 0;
    stats.visible = 0;
    stats.detailed = 0;
    stats.nearTriangles = 0;
    for (const { list } of groups) {
      for (const plot of list) {
        plot.level = -1;
        if (!frustum.intersectsSphere(plot.sphere)) continue;
        const distance = viewport.subVectors(plot.center, camera.position).length();
        const radius = plot.sphere.radius;
        const depth = Math.max(camera.near, distance - radius);
        const projected = 2 * radius * pixelScale / Math.max(distance, 1);
        const distantLimit = preset.skyline * (plot.previous === 0 ? 1.12 : 1);
        plot.level = depth > 59 && projected < distantLimit ? 0 : 1;
        stats.visible++;
        const hysteresis = plot.previous === 2 ? 1.12 : 1;
        if (depth < preset.range * hysteresis && projected * hysteresis > preset.threshold) {
          plot.priority = projected / Math.max(7, depth + 10);
          candidates.push(plot);
        }
      }
    }

    candidates.sort((a, b) => b.priority - a.priority);
    for (const plot of candidates) {
      if (stats.nearTriangles + plot.cost > preset.triangles && depthFrom(camera, plot) > 13) continue;
      plot.level = 2;
      stats.nearTriangles += plot.cost;
      stats.detailed++;
    }

    for (const { list, meshes } of groups) {
      if (!list.some((plot) => plot.previous !== plot.level)) continue;
      for (const [level, parts] of meshes.entries()) {
        let count = 0;
        for (const plot of list) {
          if (plot.level !== level) continue;
          for (const { mesh, colors } of parts) {
            mesh.setMatrixAt(count, plot.matrix);
            if (colors) mesh.setColorAt(count, colors[Math.abs(plot.seed) % colors.length]);
          }
          count++;
        }
        for (const { mesh } of parts) {
          mesh.count = count;
          mesh.visible = count > 0;
          if (count) {
            mesh.instanceMatrix.needsUpdate = true;
            if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
          }
        }
      }
      for (const plot of list) plot.previous = plot.level;
    }
  }

  return { total, stats, update };
}

function depthFrom(camera, plot) {
  return Math.max(0, plot.center.distanceTo(camera.position) - plot.sphere.radius);
}
