import * as T from 'three';
import {materials} from '../../assets/materials';
import {ballGeo, boxGeo, glow, line, part, type Decor} from './parts';

const TREE = {x: -2.35, z: 0.55};
const FLOOR = 0.04;
const SCALE = 1.3;
const BULB_KEYS = ['bulbWarm', 'bulbRed', 'bulbBlue', 'bulbGreen'];

// Window slab where the snow falls (same place as the rain: between the glass and the sky).
const SNOW = {x: 2.699, zCenter: 0.02, zRange: 0.78, bottom: 1.09, top: 2.36, count: 90};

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

/**
 * Christmas: a tall tree with a skirt, a lit star and a string of blinking lights on the free front-left floor, gifts, a garland over
 * the window with snow falling outside it, and a wreath on the back wall. The bulb materials are the theme's own copies, so the
 * blinking never changes the shared ones.
 */
export function natal(): Decor {
  const group = new T.Group();
  const bulbs = BULB_KEYS.map(key => (materials[key] as T.MeshStandardMaterial).clone());

  const tree = new T.Group();
  tree.position.set(TREE.x, FLOOR, TREE.z);
  part(tree, new T.CylinderGeometry(0.4, 0.42, 0.07, 14), 'red', 0, 0.035, 0);
  part(tree, new T.CylinderGeometry(0.405, 0.405, 0.016, 14), 'white', 0, 0.075, 0);
  part(tree, new T.CylinderGeometry(0.06 * SCALE, 0.08 * SCALE, 0.16 * SCALE, 7), 'wood', 0, 0.12, 0);
  const tiers = [0.4, 0.33, 0.26, 0.18];
  tiers.forEach((radius, i) => {
    const r = radius * SCALE;
    const base = (0.2 + i * 0.26) * SCALE;
    part(tree, new T.ConeGeometry(r, 0.4 * SCALE, 8), 'treeGreen', 0, base + 0.2 * SCALE, 0);
    // ornaments hang on the lower edge of each tier
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + i;
      part(tree, ballGeo(0.03), k % 2 ? 'gold' : 'red', Math.cos(a) * r * 0.8, base + 0.08, Math.sin(a) * r * 0.8);
    }
  });
  const top = (0.2 + 3 * 0.26 + 0.4) * SCALE;
  const star = part(tree, new T.OctahedronGeometry(0.1), 'starGold', 0, top + 0.02, 0);
  star.scale.y = 1.3;
  // string of lights spiralling up the tree
  const steps = 46;
  const lit: T.Mesh[] = [];
  for (let k = 0; k < steps; k++) {
    const t = k / steps;
    const radius = 0.4 * SCALE * (1 - t) * 0.84 + 0.04;
    const a = t * Math.PI * 10;
    const bulb = part(tree, ballGeo(0.02), bulbs[k % bulbs.length], Math.cos(a) * radius, (0.24 + t * 0.9) * SCALE, Math.sin(a) * radius);
    bulb.castShadow = false;
    lit.push(bulb);
  }
  group.add(tree);

  gift(group, TREE.x + 0.5, TREE.z + 0.14, 0.16, 0.12, 'red', 0.3);
  gift(group, TREE.x + 0.46, TREE.z - 0.16, 0.12, 0.09, 'partyBlue', -0.2);
  gift(group, TREE.x + 0.2, TREE.z + 0.46, 0.1, 0.1, 'partyGreen', 0.6);
  gift(group, TREE.x - 0.22, TREE.z + 0.47, 0.13, 0.08, 'purple', -0.4);

  // garland along the top of the window frame (right wall): a full green rope with berries and bulbs
  const x = 2.62;
  let previous: T.Vector3 | undefined;
  for (let k = 0; k <= 18; k++) {
    const z = -0.82 + (k / 18) * 1.7;
    const point = new T.Vector3(x, 2.4 - Math.sin((k / 18) * Math.PI) * 0.08, z);
    if (previous) line(group, previous, point, 'treeGreen', 0.06);
    if (k % 3 === 0) part(group, ballGeo(0.02), 'red', x - 0.03, point.y - 0.01, z).castShadow = false;
    if (k % 2 === 1) part(group, ballGeo(0.018), bulbs[(k >> 1) % bulbs.length], x - 0.035, point.y - 0.045, z).castShadow = false;
    previous = point;
  }

  // wreath on the back wall, right of the speakers
  const wreath = new T.Group();
  wreath.position.set(1.22, 2.3, -2.07);
  part(wreath, new T.TorusGeometry(0.2, 0.05, 8, 20), 'treeGreen', 0, 0, 0);
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2;
    part(wreath, ballGeo(0.022), k % 2 ? 'gold' : 'red', Math.cos(a) * 0.2, Math.sin(a) * 0.2, 0.05);
  }
  for (const side of [-1, 1]) {
    const loop = part(wreath, boxGeo(0.12, 0.04, 0.02), 'red', side * 0.07, -0.2, 0.05);
    loop.rotation.z = side * 0.5;
  }
  part(wreath, ballGeo(0.03), 'red', 0, -0.2, 0.06);
  group.add(wreath);

  // snow outside the window: slow flakes drifting down inside the glass slab
  const flakes = new T.InstancedMesh(new T.IcosahedronGeometry(0.008, 0), new T.MeshBasicMaterial({color: 0xffffff}), SNOW.count);
  flakes.raycast = () => {};
  flakes.frustumCulled = false;
  const seeds = Array.from({length: SNOW.count}, (_, i) => ({z: ((i * 0.6180339) % 1) * 2 - 1, phase: (i * 0.7548776) % 1, speed: 0.05 + ((i * 0.5698) % 1) * 0.05}));
  const matrix = new T.Matrix4();
  const place = (t: number) => {
    seeds.forEach((s, i) => {
      const fall = (s.phase + t * s.speed) % 1;
      const y = SNOW.top - fall * (SNOW.top - SNOW.bottom);
      const z = SNOW.zCenter + (s.z + Math.sin(t * 0.8 + i) * 0.04) * SNOW.zRange;
      flakes.setMatrixAt(i, matrix.makeTranslation(SNOW.x + (i % 3) * 0.003, y, z));
    });
    flakes.instanceMatrix.needsUpdate = true;
  };
  place(0);
  group.add(flakes);

  const warm = glow(0xffc27a, 2.4, 3, TREE.x + 0.1, 0.9, TREE.z + 0.3);
  const garlandLight = glow(0xffd9a0, 0.8, 1.8, 2.3, 2.2, 0);

  return {
    group,
    lights: [warm, garlandLight],
    update: t => {
      bulbs.forEach((m, i) => (m.emissiveIntensity = 1.4 + 1.2 * Math.sin(t * 2.6 + i * 1.6)));
      lit.forEach((bulb, i) => bulb.scale.setScalar(1 + 0.12 * Math.sin(t * 3 + i)));
      star.rotation.y = t * 0.6;
      warm.intensity = 2.4 + Math.sin(t * 2.2) * 0.4;
      place(t);
    },
  };
}
