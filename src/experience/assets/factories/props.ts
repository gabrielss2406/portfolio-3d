import * as T from 'three';
import {ball, cyl, label} from '../primitives';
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

export const junimo: Builder = ({g, w, h, d}) => {
  ball(g, w * 0.47, 0, h * 0.48, 0, 'leafLight', 1, 1, 0.9);
  for (const x of [-0.035, 0.035]) ball(g, 0.012, x, h * 0.57, d * 0.43, 'black');
  cyl(g, 0.008, 0.008, 0.055, 0, h * 0.88, 0, 'leaf');
};

export const chicken: Builder = ({g, w, h, d}) => {
  ball(g, w * 0.45, 0, h * 0.4, 0, 'white', 1, 0.85, 1);
  ball(g, w * 0.32, 0, h * 0.75, d * 0.18, 'white');
  ball(g, 0.025, 0, h * 0.72, d * 0.55, 'gold');
};

const BOOK_MATERIALS = ['purple', 'wood', 'leaf', 'white', 'graphite'];

export const books: Builder = ({b, w, h, d}) => {
  for (let i = 0; i < 5; i++) {
    const bookH = h * (0.65 + (i % 3) * 0.15);
    b(w / 5 - 0.008, bookH, d, -w / 2 + (w / 5) * (i + 0.5), bookH / 2, 0, BOOK_MATERIALS[i]);
  }
};

/** Wooden frame with a white mat; the Botafogo frame gets a black shirt and a white star. */
export const frame: Builder = ({g, id, b, w, h, d}) => {
  b(w, h, d, 0, h / 2, 0, 'wood');
  b(w * 0.88, h * 0.88, 0.012, 0, h / 2, d / 2 + 0.005, 'white');
  if (id !== 'botafogo-frame') {
    // Named so a click can zoom straight onto the framed picture.
    label(g, id === 'diploma' ? 'INATEL' : 'ABOUT', w * 0.82, h * 0.77, h / 2, d / 2 + 0.018).name = 'screen';
    return;
  }
  b(w * 0.55, h * 0.68, 0.014, 0, h * 0.53, d / 2 + 0.015, 'black');
  const shape = new T.Shape();
  for (let i = 0; i < 10; i++) {
    const t = Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 ? 0.025 : 0.062;
    const x = Math.cos(t) * r;
    const y = Math.sin(t) * r;
    if (i) shape.lineTo(x, y);
    else shape.moveTo(x, y);
  }
  shape.closePath();
  const star = new T.Mesh(new T.ShapeGeometry(shape), materials.white);
  star.position.set(0, h * 0.55, d / 2 + 0.025);
  g.add(star);
};

export const lightSwitch: Builder = ({b, w, h, d}) => {
  b(w, h, d, 0, h / 2, 0, 'white');
  b(w * 0.45, h * 0.48, d, 0, h / 2, d * 0.55, 'graphite');
};

export const clock: Builder = ({g, b, w, h, d}) => {
  const rim = cyl(g, w * 0.48, w * 0.48, d, 0, h / 2, 0, 'gold');
  rim.rotation.x = Math.PI / 2;
  const face = cyl(g, w * 0.41, w * 0.41, 0.012, 0, h / 2, d / 2, 'white');
  face.rotation.x = Math.PI / 2;
  b(0.008, h * 0.32, 0.008, 0, h * 0.6, d / 2 + 0.012, 'black');
  b(w * 0.28, 0.008, 0.008, w * 0.1, h / 2, d / 2 + 0.012, 'black');
};

export const hourglass: Builder = ({g, b, w, h, d}) => {
  b(w, 0.02, d);
  b(w, 0.02, d, 0, h - 0.01);
  cyl(g, 0.008, w * 0.36, h * 0.45, 0, h * 0.25, 0, 'gold');
  cyl(g, w * 0.36, 0.008, h * 0.45, 0, h * 0.75, 0, 'glass');
};

export const timeDevice: Builder = ({b, w, h, d}) => {
  b(w, h, d);
  b(w * 0.75, h * 0.42, 0.02, 0, h * 0.64, d / 2, rgb);
};
