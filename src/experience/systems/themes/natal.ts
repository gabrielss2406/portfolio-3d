import * as T from 'three';
import {materials} from '../../assets/materials';
import {ballGeo, boxGeo, line, part, type Decor} from './parts';

const TREE = {x: -2.35, z: 0.55};
const FLOOR = 0.04;
const BULBS = ['bulbWarm', 'bulbRed', 'bulbBlue', 'bulbGreen'];

function gift(g: T.Object3D, x: number, z: number, w: number, h: number, box: string, turn: number) {
  const present = new T.Group();
  present.position.set(x, FLOOR, z);
  present.rotation.y = turn;
  part(present, boxGeo(w, h, w), box, 0, h / 2, 0);
  part(present, boxGeo(w + 0.006, h + 0.006, 0.02), 'gold', 0, h / 2, 0).castShadow = false;
  part(present, boxGeo(0.02, h + 0.006, w + 0.006), 'gold', 0, h / 2, 0).castShadow = false;
  part(present, ballGeo(0.024), 'gold', 0, h + 0.01, 0);
  g.add(present);
}

/** Christmas: a decorated tree with a string of lights and gifts on the free front-left floor, and a garland of lights over the window. */
export function natal(): Decor {
  const group = new T.Group();

  const tree = new T.Group();
  tree.position.set(TREE.x, FLOOR, TREE.z);
  part(tree, new T.CylinderGeometry(0.045, 0.06, 0.16, 6), 'wood', 0, 0.08, 0);
  const tiers = [0.36, 0.3, 0.23, 0.16];
  tiers.forEach((radius, i) => {
    const base = 0.14 + i * 0.26;
    part(tree, new T.ConeGeometry(radius, 0.36, 7), 'treeGreen', 0, base + 0.18, 0);
    // ornaments hang on the lower edge of each tier
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 + i;
      part(tree, ballGeo(0.026), k % 2 ? 'gold' : 'red', Math.cos(a) * radius * 0.78, base + 0.07, Math.sin(a) * radius * 0.78);
    }
  });
  part(tree, new T.OctahedronGeometry(0.075), 'starGold', 0, 1.2, 0);
  // string of lights spiralling up the tree
  const steps = 26;
  for (let k = 0; k < steps; k++) {
    const t = k / steps;
    const radius = 0.34 * (1 - t) * 0.82 + 0.03;
    const a = t * Math.PI * 9;
    part(tree, ballGeo(0.013), BULBS[k % BULBS.length], Math.cos(a) * radius, 0.2 + t * 0.9, Math.sin(a) * radius).castShadow = false;
  }
  group.add(tree);

  gift(group, TREE.x + 0.32, TREE.z + 0.12, 0.15, 0.11, 'red', 0.3);
  gift(group, TREE.x + 0.3, TREE.z - 0.14, 0.11, 0.08, 'partyBlue', -0.2);
  gift(group, TREE.x + 0.14, TREE.z + 0.34, 0.09, 0.09, 'partyGreen', 0.6);

  // garland along the top of the window frame (right wall)
  const x = 2.62;
  let previous: T.Vector3 | undefined;
  for (let k = 0; k <= 15; k++) {
    const z = -0.8 + (k / 15) * 1.65;
    const point = new T.Vector3(x, 2.4 - Math.sin((k / 15) * Math.PI) * 0.07, z);
    if (previous) line(group, previous, point, 'treeGreen', 0.035);
    if (k % 2 === 0) part(group, ballGeo(0.017), BULBS[(k / 2) % BULBS.length], x - 0.02, point.y - 0.03, z).castShadow = false;
    previous = point;
  }

  return {
    group,
    update: t => {
      BULBS.forEach((key, i) => {
        const m = materials[key];
        if (m instanceof T.MeshStandardMaterial) m.emissiveIntensity = 1.1 + 0.9 * Math.sin(t * 2.6 + i * 1.6);
      });
    },
  };
}
