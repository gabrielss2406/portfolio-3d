import * as T from 'three';
import {ball, box, cyl, label} from '../primitives';
import {materials, rgb} from '../materials';
import {cardTexture} from '../cardTexture';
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

export const dumbbell: Builder = ({g, w, h}) => {
  const bar = cyl(g, 0.019, 0.019, w, 0, h / 2, 0, 'metal');
  bar.rotation.z = Math.PI / 2;
  for (const x of [-w * 0.35, w * 0.35]) {
    const plate = cyl(g, h * 0.48, h * 0.48, 0.065, x, h / 2, 0, 'black');
    plate.rotation.z = Math.PI / 2;
  }
};

/** Stardew junimo: a leaf-sprouted green blob with big shiny eyes and pink cheeks. */
export const junimo: Builder = ({g, w, h, d}) => {
  const body = w * 0.38;
  ball(g, body, 0, body * 1.1, 0, 'leafLight', 1, 1.05, 0.95);
  for (const x of [-0.03, 0.03]) {
    ball(g, 0.017, x, body * 1.25, d * 0.41, 'black');
    ball(g, 0.005, x + 0.005, body * 1.25 + 0.007, d * 0.41 + 0.013, 'white');
  }
  for (const x of [-0.055, 0.055]) ball(g, 0.013, x, body * 0.95, d * 0.34, 'partyPink', 1, 0.6, 0.3);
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

const BOOK_MATERIALS = ['bookViolet', 'bookIndigo', 'purple', 'graphite', 'bookViolet', 'wood', 'bookIndigo'];
const BOOK_WIDTHS = [0.032, 0.04, 0.028, 0.036, 0.044, 0.03, 0.038];
const BOOK_HEIGHTS = [0.92, 0.78, 1, 0.85, 0.95, 0.72, 0.88];

/** A row of spines of different widths and heights, some with a gold band, and the last one leaning on its neighbour. */
export const books: Builder = ({g, b, w, h, d}) => {
  const leanRoom = 0.075;
  let x = -w / 2;
  for (let i = 0; x + BOOK_WIDTHS[i % 7] <= w / 2 - leanRoom; i++) {
    const bw = BOOK_WIDTHS[i % 7];
    const bh = h * BOOK_HEIGHTS[i % 7];
    const depth = d * (0.88 + (i % 3) * 0.06);
    b(bw - 0.003, bh, depth, x + bw / 2, bh / 2, 0, BOOK_MATERIALS[i % 7]);
    if (i % 2 === 0) b(bw - 0.002, 0.012, 0.004, x + bw / 2, bh * 0.76, depth / 2, 'gold');
    x += bw;
  }
  const lean = new T.Group();
  lean.position.set(w / 2 - 0.005, 0, 0);
  lean.rotation.z = 0.18;
  box(lean, 0.034, h * 0.78, d * 0.9, -0.017, h * 0.39, 0, 'bookIndigo');
  box(lean, 0.032, 0.012, 0.004, -0.017, h * 0.6, d * 0.45, 'gold');
  g.add(lean);
};

type Point = [number, number];

/** Sutherland–Hodgman: keeps the part of a polygon with x between `min` and `max`. */
function clipX(poly: Point[], min: number, max: number): Point[] {
  const clip = (points: Point[], inside: (p: Point) => boolean, edge: number) =>
    points.flatMap((p, i) => {
      const q = points[(i + 1) % points.length];
      const cut: Point = [edge, p[1] + ((q[1] - p[1]) * (edge - p[0])) / (q[0] - p[0] || 1)];
      if (inside(p)) return inside(q) ? [q] : [cut];
      return inside(q) ? [cut, q] : [];
    });
  return clip(clip(poly, p => p[0] >= min, min), p => p[0] <= max, max);
}

/** Flat polygon (in meters) placed on the frame front. */
function polygon(g: T.Object3D, points: Point[], m: string, y: number, z: number) {
  if (points.length < 3) return;
  const mesh = new T.Mesh(new T.ShapeGeometry(new T.Shape(points.map(([x, py]) => new T.Vector2(x, py)))), materials[m]);
  mesh.position.set(0, y, z);
  g.add(mesh);
}

/** Wooden frame with a mat; the Botafogo frame holds a striped black-and-white jersey. */
export const frame: Builder = ({g, id, b, w, h, d}) => {
  const botafogo = id === 'botafogo-frame';
  b(w, h, d, 0, h / 2, 0, 'wood');
  b(w * 0.95, h * 0.95, 0.008, 0, h / 2, d / 2 + 0.001, 'black');
  b(w * 0.88, h * 0.88, 0.012, 0, h / 2, d / 2 + 0.005, botafogo ? 'paper' : 'white');
  if (!botafogo) {
    // Named so a click can zoom straight onto the framed picture.
    label(g, id === 'diploma' ? 'INATEL' : 'ABOUT', w * 0.82, h * 0.77, h / 2, d / 2 + 0.018).name = 'screen';
    if (id === 'diploma') {
      ball(g, 0.02, w * 0.3, h * 0.2, d / 2 + 0.024, 'gold', 1, 1, 0.3);
      b(0.012, 0.03, 0.004, w * 0.3 - 0.007, h * 0.2 - 0.025, d / 2 + 0.022, 'red');
      b(0.012, 0.03, 0.004, w * 0.3 + 0.007, h * 0.2 - 0.025, d / 2 + 0.022, 'red');
    }
    return;
  }
  // Jersey (no crest: usage rights are still unchecked): black shirt with sleeves, seven torso stripes clipped to its outline.
  const jw = w * 0.74;
  const jh = h * 0.72;
  const shape: Point[] = [[-0.3, -0.5], [0.3, -0.5], [0.3, 0.12], [0.5, 0.02], [0.5, 0.22], [0.3, 0.42], [0.12, 0.5], [0, 0.4], [-0.12, 0.5], [-0.3, 0.42], [-0.5, 0.22], [-0.5, 0.02], [-0.3, 0.12]];
  const outline = shape.map(([x, y]): Point => [x * jw, y * jh]);
  const cy = h / 2;
  polygon(g, outline, 'black', cy, d / 2 + 0.012);
  for (const i of [1, 3, 5]) {
    const x0 = -0.3 + (0.6 / 7) * i;
    polygon(g, clipX(outline, x0 * jw, (x0 + 0.6 / 7) * jw), 'white', cy, d / 2 + 0.0135);
  }
};

export const lightSwitch: Builder = ({b, w, h, d}) => {
  b(w, h, d, 0, h / 2, 0, 'white');
  b(w * 0.45, h * 0.48, d, 0, h / 2, d * 0.55, 'graphite');
};

/** Retro mantel clock: wooden case, brass bezel, white face with hour ticks and hands set to 10:10, on a small foot. */
export const clock: Builder = ({g, b, w, h, d}) => {
  const r = w * 0.48;
  const cy = h / 2 + 0.008;
  const disc = (radius: number, depth: number, z: number, m: string) => (cyl(g, radius, radius, depth, 0, cy, z, m).rotation.x = Math.PI / 2);
  b(w * 0.7, 0.016, d * 0.9, 0, 0.008, 0, 'wood');
  disc(r, d * 0.85, -d * 0.05, 'wood');
  disc(r * 0.93, 0.012, d * 0.37, 'gold');
  disc(r * 0.8, 0.008, d * 0.4, 'white');
  for (let i = 0; i < 12; i++) {
    const t = (i / 12) * Math.PI * 2;
    const len = i % 3 === 0 ? 0.014 : 0.008;
    b(0.004, len, 0.003, Math.sin(t) * r * 0.66, cy + Math.cos(t) * r * 0.66, d * 0.42, 'black').rotation.z = -t;
  }
  for (const [len, turns, wid] of [[r * 0.45, 10.17 / 12, 0.006], [r * 0.65, 10 / 60, 0.004]]) {
    const hand = new T.Group();
    hand.position.set(0, cy, d * 0.435);
    hand.rotation.z = -turns * Math.PI * 2;
    box(hand, wid, len, 0.003, 0, len / 2, 0, 'black');
    g.add(hand);
  }
  ball(g, 0.007, 0, cy, d * 0.45, 'gold');
};

/** Hourglass: wooden plates joined by three brass posts, two glass cones with amber sand and a thin stream. */
export const hourglass: Builder = ({g, h}) => {
  const plate = 0.018;
  const half = (h - plate * 2) / 2;
  const mid = h / 2;
  for (const y of [plate / 2, h - plate / 2]) cyl(g, 0.06, 0.06, plate, 0, y, 0, 'wood');
  for (let i = 0; i < 3; i++) {
    const t = (i / 3) * Math.PI * 2 + 0.5;
    cyl(g, 0.004, 0.004, h - plate, Math.sin(t) * 0.048, h / 2, Math.cos(t) * 0.048, 'gold');
  }
  cyl(g, 0.006, 0.026, half * 0.5, 0, plate + half * 0.25, 0, 'sand');
  cyl(g, 0.02, 0.006, half * 0.4, 0, mid + half * 0.2, 0, 'sand');
  cyl(g, 0.0018, 0.0018, half * 0.9, 0, mid - half * 0.35, 0, 'sand');
  cyl(g, 0.008, 0.04, half, 0, plate + half / 2, 0, 'glass');
  cyl(g, 0.04, 0.008, half, 0, mid + half / 2, 0, 'glass');
};

/** Steampunk time machine: brass drum with a gear ring around a glowing purple core, on a dark base with a little chimney. */
export const timeDevice: Builder = ({g, b, w, d}) => {
  const cy = 0.03 + 0.105 + 0.005;
  b(w, 0.03, d, 0, 0.015, 0, 'graphite');
  cyl(g, 0.105, 0.105, d * 0.6, 0, cy, 0, 'gold').rotation.x = Math.PI / 2;
  const ring = new T.Mesh(new T.TorusGeometry(0.098, 0.011, 6, 16), materials.metal);
  ring.position.set(0, cy, d * 0.3);
  g.add(ring);
  for (let i = 0; i < 12; i++) {
    const t = (i / 12) * Math.PI * 2;
    b(0.024, 0.024, 0.03, Math.sin(t) * 0.118, cy + Math.cos(t) * 0.118, 0, 'gold').rotation.z = -t;
  }
  const core = new T.Mesh(new T.CylinderGeometry(0.062, 0.062, 0.02, 14), rgb);
  core.rotation.x = Math.PI / 2;
  core.position.set(0, cy, d * 0.3 + 0.003);
  g.add(core);
  cyl(g, 0.022, 0.026, 0.045, 0, cy + 0.125, 0, 'metal');
  for (const x of [-w * 0.44, w * 0.44]) for (const z of [-d * 0.4, d * 0.4]) ball(g, 0.012, x, 0.034, z, 'gold');
};
