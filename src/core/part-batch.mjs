import * as THREE from '../../vendor/three.module.js';

const parts = {
  box: new THREE.BoxGeometry(),
  round: new THREE.CylinderGeometry(0.5, 0.5, 1, 8),
  hex: new THREE.CylinderGeometry(0.5, 0.5, 1, 6),
  pebble: new THREE.IcosahedronGeometry(0.5, 0),
};
const localY = new THREE.Vector3(0, 1, 0);
const white = 0xffffff;

export function createPartBatch() {
  const groups = new Map();
  const vector = new THREE.Vector3();
  const alignment = new THREE.Quaternion();
  const color = new THREE.Color();
  const dummy = new THREE.Object3D();

  function add(material, shape, position, x, y, z, rotation, tint = white) {
    const key = material + '/' + shape;
    if (!groups.has(key)) groups.set(key, { material, shape, placements: [] });
    dummy.position.copy(position);
    dummy.scale.set(x, y, z);
    if (rotation) dummy.quaternion.copy(rotation);
    else dummy.quaternion.identity();
    dummy.updateMatrix();
    groups.get(key).placements.push({ matrix: dummy.matrix.clone(), tint });
  }

  return {
    add,
    beam(material, from, to, width, depth = width, shape = 'box', tint = white) {
      vector.subVectors(to, from);
      const length = vector.length();
      if (length < 0.001) return;
      alignment.setFromUnitVectors(localY, vector.multiplyScalar(1 / length));
      add(material, shape, from.clone().lerp(to, 0.5), width, length, depth, alignment, tint);
    },
    build(materials, name) {
      const root = new THREE.Group();
      root.name = name;
      for (const { material, shape, placements } of groups.values()) {
        const mesh = new THREE.InstancedMesh(parts[shape], materials[material], placements.length);
        const tinted = placements.some((p) => p.tint !== white);
        for (let i = 0; i < placements.length; i++) {
          const p = placements[i];
          mesh.setMatrixAt(i, p.matrix);
          if (tinted) mesh.setColorAt(i, color.setHex(p.tint));
        }
        mesh.computeBoundingSphere();
        root.add(mesh);
      }
      return root;
    },
  };
}
