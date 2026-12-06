import * as T from 'three';
import {ball, box, cyl, label} from '../primitives';
import {materials, rgb} from '../materials';
import {cardTexture} from '../cardTexture';
import {jerseyTexture} from '../jerseyTexture';
import {resumeTexture} from '../resumeTexture';
import type {Builder} from './types';

/** Mug (with handle), water bottle and rolled mat: a single cylinder in the asset's first material. */
export const cylinderProp: Builder = ({g, asset, id, w, h}) => {
  cyl(g, w * 0.43, w * 0.38, h, 0, h / 2, 0, asset.materials[0] || 'black');
  if (id === 'mug' || id === 'coffee-mug') {
    const handle = new T.Mesh(new T.TorusGeometry(0.029, 0.009, 5, 10), materials.white);
    handle.position.set(w * 0.55, h * 0.55, 0);
    g.add(handle);
  }
};

/** Résumé: a stack of paper whose top sheet looks like page 1 of the PDF. It is also the plane the camera looks straight down onto. */
export const resumeFolder: Builder = ({g, b, w, h, d}) => {
  b(w, h, d, 0, h / 2, 0, 'white');
  const view = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshStandardMaterial({map: resumeTexture(w / d), roughness: 0.95}));
  view.rotation.x = -Math.PI / 2;
  view.position.y = h + 0.0015;
  view.receiveShadow = true;
  view.name = 'screen-top';
  g.add(view);
};

/** Contact: a business card lying on the desk, its front drawn on top. It is also the plane the camera looks straight down onto. */
export const businessCard: Builder = ({g, b, w, h, d}) => {
  b(w, h, d, 0, h / 2, 0, 'white');
  const view = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshStandardMaterial({map: cardTexture(), roughness: 0.6}));
  view.rotation.x = -Math.PI / 2;
  view.position.y = h + 0.0008;
  view.receiveShadow = true;
  view.name = 'screen-top';
  g.add(view);
};

/** Hex dumbbell lying on the floor: two hexagonal rubber heads with metal end caps on a metal handle. */
export const dumbbell: Builder = ({g, w, h}) => {
  cyl(g, 0.017, 0.017, w * 0.8, 0, h / 2, 0, 'metal').rotation.z = Math.PI / 2;
  const r = h * 0.577;
  for (const s of [-1, 1]) {
    const head = new T.Mesh(new T.CylinderGeometry(r, r, 0.07, 6), materials.black);
    head.rotation.z = Math.PI / 2;
    head.position.set(s * w * 0.36, h / 2, 0);
    head.castShadow = true;
    head.receiveShadow = true;
    g.add(head);
    cyl(g, r * 0.45, r * 0.45, 0.012, s * (w * 0.36 + 0.036), h / 2, 0, 'metal').rotation.z = Math.PI / 2;
    cyl(g, r * 0.6, r * 0.6, 0.016, s * (w * 0.36 - 0.04), h / 2, 0, 'graphite').rotation.z = Math.PI / 2;
  }
};

/** Rolled yoga mat standing on end: alternating coil layers and two black straps. */
export const yogaMat: Builder = ({g, w, h}) => {
  const coils = 26;
  for (let i = 0; i < coils; i++) cyl(g, w * 0.47 + (i % 2) * 0.006, w * 0.47 + (i % 2) * 0.006, h / coils, 0, (i + 0.5) * (h / coils), 0, i % 2 ? 'bookViolet' : 'purple');
  for (const y of [h * 0.3, h * 0.72]) cyl(g, w * 0.5, w * 0.5, 0.03, 0, y, 0, 'black');
};

/** Stardew junimo: a leaf-sprouted green blob with big shiny eyes and pink cheeks. */
export const junimo: Builder = ({g, w, h, d}) => {
  const body = w * 0.38;
  ball(g, body, 0, body * 1.1, 0, 'leafLight', 1, 1.05, 0.95);
  for (const x of [-0.03, 0.03]) {
    ball(g, 0.017, x, body * 1.25, d * 0.41, 'black');
    ball(g, 0.005, x + 0.005, body * 1.25 + 0.007, d * 0.41 + 0.013, 'white');
  }
  for (const x of [-1, 1]) ball(g, 0.016, x * body * 0.98, body * 1.05, 0, 'partyPink', 0.5, 1, 1);
  const top = body * 2.1;
  cyl(g, 0.006, 0.008, 0.03, 0, top + 0.01, 0, 'leaf');
  for (const side of [-1, 1]) ball(g, 0.03, side * 0.022, top + 0.035, 0, 'leaf', 1, 0.35, 0.2).rotation.z = side * 0.6;
};

/** Decorative hen: round body, head with comb, wattle and beak, wing, tail and little feet. */
export const chicken: Builder = ({g, h}) => {
  ball(g, 0.06, 0, 0.078, 0, 'white', 1, 0.85, 1.12);
  ball(g, 0.036, 0, 0.138, 0.045, 'white');
  const beak = new T.Mesh(new T.ConeGeometry(0.011, 0.028, 5), materials.pumpkin);
  beak.rotation.x = Math.PI / 2;
  beak.position.set(0, 0.134, 0.088);
  g.add(beak);
  ball(g, 0.012, 0, 0.111, 0.075, 'red', 0.8, 1.3, 0.8);
  for (const [z, s] of [[0.03, 0.013], [0.048, 0.016], [0.066, 0.012]]) ball(g, s, 0, h * 0.93 - s * 0.3, z, 'red');
  for (const x of [-0.028, 0.028]) ball(g, 0.0065, x, 0.145, 0.07, 'black');
  for (const x of [-0.057, 0.057]) ball(g, 0.04, x, 0.085, 0, 'white', 0.35, 0.75, 0.95);
  ball(g, 0.04, 0, 0.115, -0.075, 'white', 0.4, 1, 0.7).rotation.x = -0.5;
  for (const x of [-0.02, 0.02]) {
    cyl(g, 0.004, 0.004, 0.03, x, 0.015, 0.01, 'pumpkin');
    ball(g, 0.011, x, 0.004, 0.022, 'pumpkin', 1, 0.4, 1.4);
  }
};

const BOOK_MATERIALS = ['black', 'bookViolet', 'graphite', 'black', 'purple', 'bookIndigo', 'black', 'graphite'];
const BOOK_WIDTHS = [0.036, 0.03, 0.04, 0.032, 0.036, 0.028, 0.04, 0.034];
const BOOK_HEIGHTS = [1, 0.9, 0.96, 0.84, 0.92, 0.8, 0.97, 0.86];

/** A row of dark spines with purple accents and pale title labels; the last one leans on its neighbour. */
export const books: Builder = ({g, b, w, h, d}) => {
  const leanRoom = 0.075;
  let x = -w / 2;
  for (let i = 0; x + BOOK_WIDTHS[i % 8] <= w / 2 - leanRoom; i++) {
    const bw = BOOK_WIDTHS[i % 8];
    const bh = h * BOOK_HEIGHTS[i % 8];
    const depth = d * (0.9 + (i % 3) * 0.05);
    b(bw - 0.003, bh, depth, x + bw / 2, bh / 2, 0, BOOK_MATERIALS[i % 8]);
    b(bw * 0.5, 0.05, 0.003, x + bw / 2, bh * 0.68, depth / 2 + 0.0008, i % 2 ? 'lavender' : 'gold');
    b(bw - 0.003, 0.006, 0.004, x + bw / 2, bh * 0.1, depth / 2, 'gold');
    x += bw;
  }
  const lean = new T.Group();
  lean.position.set(w / 2 - 0.005, 0, 0);
  lean.rotation.z = 0.18;
  box(lean, 0.034, h * 0.78, d * 0.9, -0.017, h * 0.39, 0, 'bookViolet');
  box(lean, 0.018, 0.05, 0.003, -0.017, h * 0.56, d * 0.45, 'lavender');
  g.add(lean);
};

/** Frames: bronze diploma on a dark mat, black screen-style photo-frame, black frame with a striped jersey. */
export const frame: Builder = ({g, id, b, w, h, d}) => {
  const outer = id === 'diploma' ? 'bronze' : 'black';
  b(w, h, d, 0, h / 2, 0, outer);
  if (id === 'diploma') {
    b(w * 0.94, h * 0.92, 0.008, 0, h / 2, d / 2 + 0.001, 'black');
    // Named so a click can zoom straight onto the framed picture.
    label(g, 'INATEL', w * 0.78, h * 0.73, h / 2, d / 2 + 0.01, '#3a2f1c', {bg: '#e9dcb9', lines: ['#a8966a', '#b7a77d']}).name = 'screen';
    ball(g, 0.02, w * 0.3, h * 0.2, d / 2 + 0.016, 'gold', 1, 1, 0.3);
    b(0.012, 0.03, 0.004, w * 0.3 - 0.007, h * 0.2 - 0.025, d / 2 + 0.014, 'red');
    b(0.012, 0.03, 0.004, w * 0.3 + 0.007, h * 0.2 - 0.025, d / 2 + 0.014, 'red');
    return;
  }
  if (id !== 'botafogo-frame') {
    b(w * 0.96, h * 0.94, 0.008, 0, h / 2, d / 2 + 0.001, 'graphite');
    label(g, 'ABOUT', w * 0.9, h * 0.84, h / 2, d / 2 + 0.008).name = 'screen';
    return;
  }
  b(w * 0.95, h * 0.95, 0.008, 0, h / 2, d / 2 + 0.001, 'white');
  const art = new T.Mesh(new T.PlaneGeometry(w * 0.93, h * 0.93), new T.MeshStandardMaterial({map: jerseyTexture(), roughness: 0.85}));
  art.position.set(0, h / 2, d / 2 + 0.006);
  art.receiveShadow = true;
  g.add(art);
};

export const lightSwitch: Builder = ({b, w, h, d}) => {
  b(w, h, d, 0, h / 2, 0, 'white');
  b(w * 0.45, h * 0.48, d, 0, h / 2, d * 0.55, 'graphite');
};

/** Round dark desk clock: thin brass ring, black face, white ticks and hands set to 10:10, on two little legs. */
export const clock: Builder = ({g, w, h, d}) => {
  const r = w * 0.48;
  const cy = h / 2 + 0.012;
  const disc = (radius: number, depth: number, z: number, m: string) => (cyl(g, radius, radius, depth, 0, cy, z, m).rotation.x = Math.PI / 2);
  disc(r, d * 0.8, -d * 0.1, 'gold');
  disc(r * 0.92, d * 0.2, d * 0.31, 'black');
  for (let i = 0; i < 12; i++) {
    const t = (i / 12) * Math.PI * 2;
    const len = i % 3 === 0 ? 0.014 : 0.008;
    box(g, 0.004, len, 0.003, Math.sin(t) * r * 0.74, cy + Math.cos(t) * r * 0.74, d * 0.42, 'white').rotation.z = -t;
  }
  for (const [len, turns, wid] of [[r * 0.45, 10.17 / 12, 0.006], [r * 0.7, 10 / 60, 0.004]]) {
    const hand = new T.Group();
    hand.position.set(0, cy, d * 0.435);
    hand.rotation.z = -turns * Math.PI * 2;
    box(hand, wid, len, 0.003, 0, len / 2, 0, 'white');
    g.add(hand);
  }
  ball(g, 0.007, 0, cy, d * 0.45, 'gold');
  for (const s of [-1, 1]) cyl(g, 0.004, 0.004, 0.032, s * r * 0.55, 0.014, 0, 'gold').rotation.z = s * 0.45;
};

/** Hourglass: bronze plates joined by three posts, two glass cones with amber sand and a thin stream. */
export const hourglass: Builder = ({g, h}) => {
  const plate = 0.018;
  const half = (h - plate * 2) / 2;
  const mid = h / 2;
  for (const y of [plate / 2, h - plate / 2]) {
    cyl(g, 0.06, 0.06, plate, 0, y, 0, 'wood');
    cyl(g, 0.064, 0.064, 0.006, 0, y + (y < mid ? -0.006 : 0.006), 0, 'bronze');
  }
  for (let i = 0; i < 3; i++) {
    const t = (i / 3) * Math.PI * 2 + 0.5;
    cyl(g, 0.004, 0.004, h - plate, Math.sin(t) * 0.048, h / 2, Math.cos(t) * 0.048, 'bronze');
  }
  cyl(g, 0.006, 0.026, half * 0.5, 0, plate + half * 0.25, 0, 'sand');
  cyl(g, 0.02, 0.006, half * 0.4, 0, mid + half * 0.2, 0, 'sand');
  cyl(g, 0.0018, 0.0018, half * 0.9, 0, mid - half * 0.35, 0, 'sand');
  cyl(g, 0.008, 0.04, half, 0, plate + half / 2, 0, 'glass');
  cyl(g, 0.04, 0.008, half, 0, mid + half / 2, 0, 'glass');
};

/** Steampunk portal: bronze ring with glowing yellow cubes around a purple core, pipe legs, on a dark plate. */
export const timeDevice: Builder = ({g, b, w, d}) => {
  const cy = 0.05 + 0.1;
  b(w, 0.02, d, 0, 0.01, 0, 'black');
  b(w * 0.85, 0.02, d * 0.85, 0, 0.03, 0, 'graphite');
  cyl(g, 0.1, 0.1, d * 0.5, 0, cy, 0, 'bronze').rotation.x = Math.PI / 2;
  const ring = new T.Mesh(new T.TorusGeometry(0.094, 0.012, 6, 18), materials.bronze);
  ring.position.set(0, cy, d * 0.25);
  g.add(ring);
  for (let i = 0; i < 8; i++) {
    const t = (i / 8) * Math.PI * 2;
    b(0.026, 0.026, 0.026, Math.sin(t) * 0.118, cy + Math.cos(t) * 0.118, 0, 'bulbWarm').rotation.z = -t + 0.3;
  }
  const core = new T.Mesh(new T.CylinderGeometry(0.075, 0.075, 0.02, 16), rgb);
  core.rotation.x = Math.PI / 2;
  core.position.set(0, cy, d * 0.25 + 0.003);
  g.add(core);
  const swirl = new T.Mesh(new T.TorusGeometry(0.038, 0.006, 5, 14), materials.lavender);
  swirl.position.set(0, cy, d * 0.25 + 0.015);
  g.add(swirl);
  for (const s of [-1, 1]) {
    cyl(g, 0.014, 0.014, 0.09, s * 0.085, 0.085, -0.02, 'bronze').rotation.z = s * 0.35;
    ball(g, 0.02, s * 0.1, 0.06, -0.02, 'metal');
  }
};

/** Spout tip of the watering can in the can's own space (also where the water drops start). */
export const canTip = (w: number, h: number, d: number) => {
  const r = w * 0.45;
  const length = d * 0.55;
  const lean = 0.6;
  return new T.Vector3(0, h * 0.25 + length * Math.sin(lean), -r - length * Math.cos(lean));
};

/** Watering can: a lavender body with a violet rim, a spout leaning up toward -Z with a metal rose, and a handle at the back. */
export const wateringCan: Builder = ({g, w, h, d}) => {
  const r = w * 0.45;
  cyl(g, r, r * 1.05, h * 0.78, 0, h * 0.39, 0, 'lavender');
  cyl(g, r * 1.03, r * 1.03, 0.012, 0, h * 0.78, 0, 'bookViolet');
  const length = d * 0.55;
  const lean = 0.6;
  const base = new T.Vector3(0, h * 0.25, -r);
  const direction = new T.Vector3(0, Math.sin(lean), -Math.cos(lean));
  const middle = base.clone().addScaledVector(direction, length / 2);
  cyl(g, 0.012, 0.024, length, middle.x, middle.y, middle.z, 'bookViolet').rotation.x = -(Math.PI / 2 - lean);
  const tip = canTip(w, h, d);
  cyl(g, 0.034, 0.02, 0.026, tip.x, tip.y, tip.z, 'metal').rotation.x = -(Math.PI / 2 - lean);
  const handle = new T.Mesh(new T.TorusGeometry(h * 0.27, 0.011, 6, 14), materials.bookViolet);
  handle.rotation.y = Math.PI / 2;
  handle.position.set(0, h * 0.46, r * 0.95);
  handle.castShadow = true;
  g.add(handle);
};
