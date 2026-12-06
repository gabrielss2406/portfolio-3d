import * as T from 'three';
import {ball, cyl} from '../primitives';
import {materials} from '../materials';
import type {Builder} from './types';

// Each plant of the room is its own species (own silhouette, leaf shape and pot), picked by asset id in factories/index.ts.

const lcg = (seed: number) => () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;

type Group = T.Object3D;

/** A cone-shaped blade (aloe, snake plant, rosemary) leaning `lean` radians toward `yaw`, flattened in depth by `flat`. */
function spike(g: Group, x: number, y: number, z: number, r: number, len: number, lean: number, yaw: number, m: string, flat = 0.4) {
  const holder = new T.Group();
  holder.position.set(x, y, z);
  holder.rotation.set(lean, yaw, 0, 'YXZ');
  const mesh = new T.Mesh(new T.ConeGeometry(r, len, 5), materials[m]);
  mesh.position.y = len / 2;
  mesh.scale.z = flat;
  mesh.castShadow = true;
  holder.add(mesh);
  g.add(holder);
}

const geometries: Record<string, T.BufferGeometry> = {};
const twoSided: Record<string, T.Material> = {};

/** Unit leaf lying along +Z (length 1, width 1): a pointed diamond folded along its midrib, or a cupped disc. */
function leafGeometry(round: boolean): T.BufferGeometry {
  const key = round ? 'round' : 'pointed';
  if (geometries[key]) return geometries[key];
  let geometry: T.BufferGeometry;
  if (round) {
    geometry = new T.CircleGeometry(0.5, 8);
    geometry.rotateX(Math.PI / 2);
    geometry.translate(0, 0, 0.5);
    const position = geometry.getAttribute('position');
    for (let i = 0; i < position.count; i++) {
      const edge = Math.hypot(position.getX(i), position.getZ(i) - 0.5) * 2;
      position.setY(i, position.getY(i) + 0.14 * edge * edge);
    }
  } else {
    const v = [0, 0, 0, -0.5, 0.08, 0.45, 0.5, 0.08, 0.45, 0, 0, 0.5, 0, 0.04, 1];
    geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(v, 3));
    geometry.setIndex([0, 1, 3, 0, 3, 2, 3, 1, 4, 3, 4, 2]);
  }
  geometry.computeVertexNormals();
  return (geometries[key] = geometry);
}

/** A leaf starting at (x, y, z), pointing along `yaw` and rising by `pitch` (negative droops). Both faces are drawn. */
function leaf(g: Group, x: number, y: number, z: number, len: number, wid: number, pitch: number, yaw: number, m: string, round = false) {
  const holder = new T.Group();
  holder.position.set(x, y, z);
  holder.rotation.set(-pitch, yaw, 0, 'YXZ');
  twoSided[m] ??= Object.assign(materials[m].clone(), {side: T.DoubleSide});
  const mesh = new T.Mesh(leafGeometry(round), twoSided[m]);
  mesh.scale.set(wid, len, len);
  holder.add(mesh);
  g.add(holder);
}

/** Tapered pot with a rim and a disc of soil. */
function pot(g: Group, r: number, h: number, m: string) {
  cyl(g, r, r * 0.76, h, 0, h / 2, 0, m);
  cyl(g, r * 1.1, r * 1.04, 0.022, 0, h - 0.011, 0, m);
  cyl(g, r * 0.94, r * 0.94, 0.01, 0, h - 0.004, 0, 'soil');
}

const GREENS = ['leaf', 'leafLight', 'leafDark'];

/** plant-window: a tall rubber-tree style plant: bare trunk, big glossy leaves spiralling to the top, terracotta pot. */
export const treePlant: Builder = ({g, w, h}) => {
  pot(g, w * 0.36, 0.3, 'terracotta');
  const top = h * 0.8;
  cyl(g, 0.022, 0.034, top - 0.28, 0, 0.28 + (top - 0.28) / 2, 0, 'wood');
  const leaves = 20;
  for (let i = 0; i < leaves; i++) {
    const t = i / leaves;
    const yaw = i * 2.4;
    const len = 0.3 - t * 0.12;
    leaf(g, Math.sin(yaw) * 0.02, h * 0.5 + t * h * 0.46, Math.cos(yaw) * 0.02, len, len * 0.6, -0.1 + t * 1.0, yaw, GREENS[i % 3]);
  }
  leaf(g, 0, h * 0.96, 0, 0.14, 0.08, 1.45, 0, 'leafLight');
};

/** plant-front: a snake plant: stiff upright blades of different heights in a tall dark pot. */
export const snakePlant: Builder = ({g, w, h}) => {
  const potH = 0.24;
  pot(g, w * 0.28, potH, 'graphite');
  const random = lcg(5);
  for (let i = 0; i < 13; i++) {
    const yaw = i * 2.4;
    const radius = 0.02 + (i % 4) * 0.02;
    const len = (h - potH) * (0.62 + random() * 0.38);
    spike(g, Math.sin(yaw) * radius, potH, Math.cos(yaw) * radius, 0.042, len, 0.04 + (i % 3) * 0.08, yaw, i % 2 ? 'leafDark' : 'leaf');
  }
};

/** plant-shelf: a ZZ plant: a dense dome of arching stems, each with two rows of glossy oval leaves, in a white pot. */
export const zzPlant: Builder = ({g}) => {
  const potH = 0.17;
  pot(g, 0.115, potH, 'white');
  const random = lcg(11);
  for (let i = 0; i < 13; i++) {
    const yaw = i * 2.4;
    const length = 0.2 + (i % 4) * 0.03;
    const stem = new T.Group();
    stem.position.set(Math.sin(yaw) * 0.025, potH, Math.cos(yaw) * 0.025);
    stem.rotation.set(0.3 + (i % 3) * 0.2 + random() * 0.1, yaw, 0, 'YXZ');
    cyl(stem, 0.005, 0.008, length, 0, length / 2, 0, 'leafDark');
    for (let j = 1; j <= 6; j++) {
      const y = length * (j / 6.3);
      for (const side of [-1, 1]) leaf(stem, 0, y, 0, 0.1 - j * 0.004, 0.055, 0.5, side * 1.45, (i + j) % 2 ? 'leaf' : 'leafDark');
    }
    leaf(stem, 0, length, 0, 0.07, 0.04, 1.3, 0, 'leafLight');
    g.add(stem);
  }
};

/** shelf-ivy: three vines hanging down the side of the shelf, pointed leaves drooping along each stem. */
export const ivy: Builder = ({g, h}) => {
  const random = lcg(17);
  for (let s = 0; s < 3; s++) {
    const length = h * (0.7 + s * 0.15);
    const top = h - length;
    const sway = (t: number) => Math.sin(t * 5 + s * 2) * 0.025;
    cyl(g, 0.004, 0.004, length, sway(0.5), top + length / 2, s * 0.03, 'leafDark');
    for (let i = 0; i < 20; i++) {
      const t = i / 19;
      const size = 0.075 + random() * 0.03;
      leaf(g, sway(t), h - t * length, s * 0.03, size, size * 0.85, -0.7, random() * Math.PI * 2, GREENS[(i + s) % 3]);
    }
  }
};

/** plant-rack: a peperomia: a tight cushion of round, cupped leaves in layers, in a small lavender pot. */
export const peperomia: Builder = ({g}) => {
  const potH = 0.09;
  pot(g, 0.065, potH, 'lavender');
  const layers = [
    {count: 10, radius: 0.045, y: 0.02, len: 0.075, pitch: 0.15},
    {count: 7, radius: 0.028, y: 0.045, len: 0.07, pitch: 0.55},
    {count: 5, radius: 0.012, y: 0.07, len: 0.06, pitch: 0.95},
  ];
  layers.forEach(({count, radius, y, len, pitch}, l) => {
    for (let k = 0; k < count; k++) {
      const yaw = (k / count) * Math.PI * 2 + l * 0.5;
      leaf(g, Math.sin(yaw) * radius, potH + y, Math.cos(yaw) * radius, len, len * 0.9, pitch, yaw, (k + l) % 2 ? 'leaf' : 'leafLight', true);
    }
  });
  leaf(g, 0, potH + 0.085, 0, 0.05, 0.045, 1.4, 0, 'leafLight', true);
};

/** shelf-pot: a little cactus with two arms and a pink flower, in a terracotta pot. */
export const cactus: Builder = ({g}) => {
  const potH = 0.075;
  pot(g, 0.062, potH, 'terracotta');
  cyl(g, 0.036, 0.04, 0.12, 0, potH + 0.06, 0, 'cactusGreen');
  ball(g, 0.036, 0, potH + 0.12, 0, 'cactusGreen', 1, 0.9, 1);
  for (const [side, rise] of [[-1, 0.06], [1, 0.04]]) {
    const y = potH + 0.07;
    const reach = cyl(g, 0.014, 0.014, 0.05, side * 0.055, y, 0, 'cactusGreen');
    reach.rotation.z = Math.PI / 2;
    cyl(g, 0.014, 0.015, rise, side * 0.078, y + rise / 2, 0, 'cactusGreen');
    ball(g, 0.015, side * 0.078, y + rise, 0, 'cactusGreen');
  }
  ball(g, 0.014, 0.012, potH + 0.15, 0.01, 'partyPink');
};

/** table-plant: a fern: a fountain of arching fronds of small leaflets, white pot. */
export const fern: Builder = ({g}) => {
  const potH = 0.085;
  pot(g, 0.065, potH, 'white');
  for (let f = 0; f < 10; f++) {
    const yaw = f * 2.4;
    for (let k = 1; k <= 6; k++) {
      const s = k / 6;
      const radius = 0.012 + s * 0.1;
      leaf(g, Math.sin(yaw) * radius, potH + 0.02 + s * 0.13 - s * s * 0.09, Math.cos(yaw) * radius, 0.05, 0.022, 0.55 - s * 1.0, yaw + (k % 2 ? 0.5 : -0.5), (f + k) % 2 ? 'leafLight' : 'leaf');
    }
  }
};

/** herb-1: basil: soft stems topped with clusters of round, bright leaves. */
export const basil: Builder = ({g}) => {
  const random = lcg(3);
  for (let i = 0; i < 7; i++) {
    const x = -0.12 + (i / 6) * 0.24;
    const z = (random() - 0.5) * 0.1;
    const top = 0.15 + random() * 0.12;
    cyl(g, 0.005, 0.007, top, x, top / 2, z, 'leaf');
    for (let k = 0; k < 5; k++) {
      const a = k * 1.26;
      ball(g, 0.04, x + Math.sin(a) * 0.035, top - 0.01 + (k % 2) * 0.03, z + Math.cos(a) * 0.035, k % 2 ? 'leafLight' : 'leaf', 1, 0.3, 1.15);
    }
  }
};

/** herb-2: rosemary: many thin, dark, needle-like sprigs with a few lavender flowers. */
export const rosemary: Builder = ({g}) => {
  const random = lcg(9);
  for (let i = 0; i < 22; i++) {
    const x = (random() - 0.5) * 0.24;
    const z = (random() - 0.5) * 0.1;
    const len = 0.2 + random() * 0.1;
    const yaw = random() * Math.PI * 2;
    const lean = 0.05 + random() * 0.3;
    spike(g, x, 0, z, 0.011, len, lean, yaw, i % 3 ? 'leafDark' : 'leaf', 1);
    if (i % 4 === 0) ball(g, 0.009, x + Math.sin(yaw) * Math.sin(lean) * len, Math.cos(lean) * len, z + Math.cos(yaw) * Math.sin(lean) * len, 'lavender');
  }
};

/** herb-3: mint: leaning stems with pairs of broad leaves all the way up. */
export const mint: Builder = ({g}) => {
  const random = lcg(21);
  for (let i = 0; i < 5; i++) {
    const x = -0.13 + i * 0.065;
    const z = (random() - 0.5) * 0.08;
    const lean = (random() - 0.5) * 0.5;
    const stem = new T.Group();
    stem.position.set(x, 0, z);
    stem.rotation.z = lean;
    cyl(stem, 0.004, 0.006, 0.25, 0, 0.125, 0, 'leaf');
    for (let j = 1; j <= 5; j++) {
      for (const side of [-1, 1]) leaf(stem, 0, 0.03 + j * 0.043, 0, 0.085, 0.06, 0.35, side * 1.5, (i + j) % 2 ? 'leafLight' : 'leaf');
    }
    leaf(stem, 0, 0.25, 0, 0.05, 0.035, 1.3, 0, 'leafLight');
    g.add(stem);
  }
};
