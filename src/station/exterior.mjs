import * as THREE from '../../vendor/three.module.js';
import { createPartBatch } from '../core/part-batch.mjs';
import { createArchetypeBuilder } from '../core/geo-utils.mjs';

const zAxis = new THREE.Vector3(0, 0, 1);
const yAxis = new THREE.Vector3(0, 1, 0);
const tau = Math.PI * 2;
const v = (x, y, z) => new THREE.Vector3(x, y, z);
const tint = [0xf0f5f9, 0xb8ceda, 0xd3deea, 0xe9dfcc, 0x9fb9ce];

function tangentFrame(normal, direction) {
  const x = direction.clone().addScaledVector(normal, -direction.dot(normal)).normalize();
  return new THREE.Quaternion().setFromRotationMatrix(
    new THREE.Matrix4().makeBasis(x, normal, x.clone().cross(normal))
  );
}

function skinTiles(faces, mats) {
  const positions = [], shades = [];
  const color = new THREE.Color();

  function tile(center, points, finish) {
    color.setHex(finish);
    for (const point of points) {
      const p = center.clone().lerp(point, 0.965);
      p.addScaledVector(p.clone().normalize(), 0.83);
      positions.push(p.x, p.y, p.z);
      shades.push(color.r, color.g, color.b);
    }
  }

  faces.forEach(([a, b, c], i) => {
    const mid = a.clone().add(b).add(c).divideScalar(3);
    if (i % 8 === 1 || i % 8 === 4 || i % 8 === 5) return;
    for (const [j, [p, q]] of [[a, b], [b, c], [c, a]].entries()) {
      // Pressure frame faceplates leave the center of each crystal panel clear.
      const x = p.clone().lerp(q, 0.145), y = q.clone().lerp(p, 0.145);
      const u = x.clone().lerp(mid, 0.13), w = y.clone().lerp(mid, 0.13);
      const ctr = x.clone().add(y).add(u).add(w).multiplyScalar(0.25);
      tile(ctr, [x, y, w, x, w, u], tint[(i * 7 + j * 3) % tint.length]);
    }
  });

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(shades, 3));
  geo.computeVertexNormals();
  const mat = mats.hullPorcelain.clone();
  mat.vertexColors = true;
  mat.side = THREE.DoubleSide;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'Inset ceramic panels and pressure joints';
  return mesh;
}

function buildDockHardware(mats) {
  const batch = createPartBatch();
  const ring = createArchetypeBuilder();
  for (const [rad, depth, tube, material] of [
    [10.8, 13.2, 1.4, 'hullPorcelain'], [9.35, 15.0, 0.52, 'bronzeSeal'],
    [8.25, 14.8, 0.30, 'anodizedBlue'], [7.88, 14.9, 0.14, 'signalIce'],
    [19, 6.7, 0.52, 'anodizedBlue'], [22.4, 5.4, 0.38, 'hullPorcelain'],
  ]) {
    const geo = new THREE.TorusGeometry(rad, tube, 6, 48);
    ring.add(material, geo, 0, 0, depth);
    geo.dispose();
  }

  for (let i = 0; i < 6; i++) {
    const a = i * tau / 6;
    const point = (r, t, depth) => v(r * Math.cos(a) - t * Math.sin(a), r * Math.sin(a) + t * Math.cos(a), depth);
    const rot = new THREE.Quaternion().setFromAxisAngle(zAxis, a);
    for (const side of [-1, 1]) {
      batch.beam('anodizedBlue', point(13, side * 4.8, 6), point(43, side * 7.4, 7.5), 1.3, 1.05);
      batch.beam('hullPorcelain', point(21, side * 4.3, 8), point(58, side * 5.4, 7), 0.75);
      batch.beam('hullPorcelain', point(42, side * 5.3, 7), point(60, side * 14, 6.4), 1.6);
      batch.beam('bronzeSeal', point(18, side * 4.75, 9), point(43, side * 6.2, 8), 0.29, 0.29, 'round');
      batch.add('hullLouvers', 'box', point(28, side * 4.7, 8), 9.4, 3.7, 0.65, rot);
      batch.add('hullPorcelain', 'box', point(22.3, side * 3.1, 8.6), 6.0, 2.6, 1.7, rot);
      batch.add('safetyStripe', 'box', point(14.7, side * 4.0, 9.4), 2.9, 1.65, 0.12, rot);
      batch.add('signalAmber', 'box', point(55.8, side * 6.1, 7.2), 1.95, 0.32, 0.44, rot);
      for (let j = 0; j < 5; j++) {
        const r = 31 + j * 2.35;
        batch.beam('hullPorcelain', point(r - 0.5, side * 3.2, 6), point(r + 0.95, side * 6.4, 7.3), 0.4);
      }
    }
    batch.add('anodizedBlue', 'box', point(14, 0, 9.5), 7.0, 3.6, 3.1, rot);
    batch.add('windowDark', 'box', point(14.2, 0, 11.1), 3.65, 1.85, 0.42, rot);
    batch.add('bronzeSeal', 'box', point(7.9, 0, 15.2), 0.75, 2.1, 0.58, rot);
    batch.add('signalIce', 'box', point(38.3, 0, 6.2), 3.6, 0.55, 0.55, rot);
  }
  for (let i = 0; i < 18; i++) {
    const a = i * tau / 18;
    const rot = new THREE.Quaternion().setFromAxisAngle(zAxis, a);
    batch.add('hullPorcelain', 'box', v(11.2 * Math.cos(a), 11.2 * Math.sin(a), 15.1), 1.2, 0.9, 1.1, rot);
    batch.add(i % 3 === 0 ? 'signalAmber' : 'signalIce', 'box', v(9 * Math.cos(a), 9 * Math.sin(a), 15.3), 0.46, 0.72, 0.3, rot);
  }

  const group = batch.build(mats, 'Orbital dock hardpoints and airlock locks');
  for (const [key, geo] of Object.entries(ring.build())) group.add(new THREE.Mesh(geo, mats[key]));
  return group;
}

function buildRadiatorAssembly(batch, fine, normal, center, index) {
  const orientation = tangentFrame(normal, v(0, 1, 0));
  const at = (x, y, z) => v(x, y, z).applyQuaternion(orientation).add(center);
  batch.add('anodizedBlue', 'box', at(0, 0, 0), 18, 2.65, 7, orientation);
  batch.add('hullPorcelain', 'box', at(0, 1.5, 0), 16.5, 0.45, 6.4, orientation, tint[index % 5]);
  batch.add('hullLouvers', 'box', at(0, 1.75, 0), 11.5, 0.25, 3.5, orientation);
  for (const direction of [-1, 1]) {
    batch.beam('anodizedBlue', at(direction * 2, 1.8, 0), at(direction * 30, 4.3, 0), 1.2, 1.45);
    batch.beam('bronzeSeal', at(direction * 5, 2.1, -3), at(direction * 28, 4, -3), 0.42, 0.42, 'round');
    batch.add('hullPorcelain', 'round', at(direction * 10, 2.8, 0), 2.25, 2.55, 2.25, orientation);
    for (let module = 0; module < 3; module++) {
      const x = direction * (15 + module * 5.25);
      const y = 2.2 + module * 0.42;
      const mat = index % 3 === 0 ? 'hullPorcelain' : 'solarCell';
      batch.add('anodizedBlue', 'box', at(x, y, 0), 5.0, 0.53, 19, orientation);
      batch.add(mat, 'box', at(x, y + 0.34, 0), 4.72, 0.18, 18.05, orientation);
      batch.beam('hullPorcelain', at(x, y + 0.46, -8.7), at(x, y + 0.46, 8.7), 0.16);
      for (const side of [-1, 1]) {
        batch.add('hullPorcelain', 'box', at(x, y + 0.26, side * 9.25), 4.7, 0.35, 0.45, orientation);
        fine.add('signalAmber', 'box', at(x, y + 0.65, side * 9.24), 0.6, 0.25, 0.27, orientation);
      }
      for (let rack = -2; rack <= 2; rack++) {
        fine.add('hullPorcelain', 'box', at(x, y + 0.52, rack * 3.3), 4.78, 0.12, 0.15, orientation);
      }
    }
  }
}

export function buildExteriorEnvelope(parent, mats, radius, nodes, edges, faces, axes) {
  const structure = createPartBatch();
  const sectors = Array.from({ length: 8 }, () => createPartBatch());
  const sectorFor = (p) => sectors[(p.x > 0 ? 1 : 0) + (p.y > 0 ? 2 : 0) + (p.z > 0 ? 4 : 0)];
  parent.add(skinTiles(faces, mats));
  for (const [i, [a, b]] of edges.entries()) {
    const radial = a.clone().add(b).normalize();
    const detail = sectorFor(radial);
    const edge = b.clone().sub(a).normalize();
    const across = radial.clone().cross(edge);
    const shaft = (t, h, outboard = 0) => a.clone().lerp(b, t).addScaledVector(radial, h).addScaledVector(across, outboard);
    const rotation = tangentFrame(radial, edge);
    const edgeTint = tint[i % 5];
    for (const side of [-1, 1]) {
      structure.beam('hullPorcelain', shaft(0.055, 1.3, side * 1.46), shaft(0.945, 1.3, side * 1.46), 0.36, 0.62, 'box', edgeTint);
    }
    for (let j = 1; j < 6; j++) {
      const t = j / 6;
      structure.add(j % 2 ? 'anodizedBlue' : 'hullPorcelain', 'box', shaft(t, 1.45), 2.0, 0.75, 4.8, rotation, edgeTint);
      detail.add('bronzeSeal', 'hex', shaft(t, 2.05, -1.63), 0.48, 0.35, 0.48, rotation);
      detail.add('bronzeSeal', 'hex', shaft(t, 2.05, 1.63), 0.48, 0.35, 0.48, rotation);
    }
    if (i % 3 === 0) {
      structure.beam('bronzeSeal', shaft(0.09, 1.9, 2.3), shaft(0.91, 1.9, 2.3), 0.30, 0.30, 'round');
      for (let j = 0; j < 5; j++) {
        const t = 0.08 + j * 0.175;
        detail.beam('anodizedBlue', shaft(t, -2.25, -1.3), shaft(t + 0.16, 1.15, -1.3), 0.4, 0.4, 'box');
      }
    }
    if (i % 5 === 0) structure.add('signalAmber', 'box', shaft(0.5, 2.0), 2.5, 0.28, 0.56, rotation);
  }

  for (const [i, node] of nodes.entries()) {
    const normal = node.clone().normalize();
    const detail = sectorFor(normal);
    const rotation = new THREE.Quaternion().setFromUnitVectors(yAxis, normal);
    structure.add('anodizedBlue', 'hex', node.clone().addScaledVector(normal, 1.55), 7.2, 1.85, 7.2, rotation);
    structure.add(i % 4 === 0 ? 'bronzeSeal' : 'hullPorcelain', 'hex', node.clone().addScaledVector(normal, 2.75), 5.15, 0.65, 5.15, rotation, tint[i % 5]);
    structure.add(i % 7 === 0 ? 'signalAmber' : 'signalIce', 'hex', node.clone().addScaledVector(normal, 3.18), 1.8, 0.4, 1.8, rotation);
    if (i % 6 === 0) {
      detail.add('hullLouvers', 'box', node.clone().addScaledVector(normal, 3.32), 3.7, 0.25, 1.25, rotation);
    }
  }

  const hullModules = [];
  for (const [i, [x, y, z]] of [[1, 0.40, 0.77], [-1, 0.4, -0.77], [0.85, -0.4, -1], [-0.85, -0.4, 1], [1, 0.72, -0.45], [-1, 0.72, 0.45], [0.45, -0.72, 1], [-0.45, -0.72, -1]].entries()) {
    const normal = v(x, y, z).normalize();
    buildRadiatorAssembly(structure, sectorFor(normal), normal, normal.clone().multiplyScalar(radius - 1.2), i);
    hullModules.push(normal.clone().multiplyScalar(radius));
  }
  parent.add(structure.build(mats, 'Surface ribs, thermal tiles and external utility arrays'));
  const closeSectors = sectors.map((detail, i) => {
    const mesh = detail.build(mats, 'Fine hull couplers and servicing details');
    const normal = v(i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1).normalize();
    parent.add(mesh);
    return { mesh, normal };
  });

  const dock = buildDockHardware(mats);
  const portPoses = axes.map((axis) => {
    const port = new THREE.Object3D();
    port.position.copy(axis).multiplyScalar(radius + 1.5);
    port.lookAt(axis.clone().multiplyScalar(radius + 120));
    port.updateMatrix();
    return port.matrix;
  });
  const portMeshes = new THREE.Group();
  portMeshes.name = 'Orbital dock hardpoints and airlock locks';
  const instanceMatrix = new THREE.Matrix4(), finalMatrix = new THREE.Matrix4();
  for (const part of dock.children) {
    const count = part.isInstancedMesh ? part.count : 1;
    const mesh = new THREE.InstancedMesh(part.geometry, part.material, count * portPoses.length);
    for (const [portIndex, pose] of portPoses.entries()) {
      for (let i = 0; i < count; i++) {
        if (part.isInstancedMesh) part.getMatrixAt(i, instanceMatrix);
        else instanceMatrix.identity();
        mesh.setMatrixAt(portIndex * count + i, finalMatrix.multiplyMatrices(pose, instanceMatrix));
      }
    }
    mesh.computeBoundingSphere();
    portMeshes.add(mesh);
    if (part.isInstancedMesh) part.dispose();
  }
  parent.add(portMeshes);

  const nearest = new THREE.Vector3();
  return {
    panels: faces.length,
    edges: edges.length,
    docks: axes.length,
    arrays: hullModules.length,
    update(camera, tier) {
      nearest.copy(camera.position).normalize().multiplyScalar(radius);
      const cameraRadius = camera.position.length();
      const open = cameraRadius > 230 && nearest.distanceTo(camera.position) < [40, 113, 158][tier];
      for (const { mesh, normal } of closeSectors) {
        mesh.visible = open && normal.dot(nearest) > radius * (tier === 2 ? 0.43 : 0.56);
      }
    },
  };
}
