import * as T from 'three';
import {cyl} from '../primitives';
import type {Builder} from './types';

/** Desk and coffee table: top slab plus four legs. */
export const table: Builder = ({b, w, h, d}) => {
  b(w, 0.055, d, 0, h - 0.0275);
  for (const x of [-w / 2 + 0.07, w / 2 - 0.07]) {
    for (const z of [-d / 2 + 0.07, d / 2 - 0.07]) b(0.055, h - 0.055, 0.055, x, (h - 0.055) / 2, z, 'metal');
  }
};

export const shelf: Builder = ({g, b, w, h, d}) => {
  // Invisible plane the camera frames straight-on to show the whole shelf (Sobre).
  const view = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({visible: false}));
  view.position.set(0, h / 2, d / 2 + 0.05);
  view.name = 'screen-shelf';
  g.add(view);
  for (const x of [-w / 2 + 0.025, w / 2 - 0.025]) b(0.05, h, d, x, h / 2);
  b(w, h, 0.035, 0, h / 2, -d / 2 + 0.02);
  for (const y of [0.04, 0.47, 0.89, 1.31, 1.73, 2.12]) b(w, 0.05, d, 0, y, 0, 'wood');
};

export const chair: Builder = ({g, b, w, d}) => {
  cyl(g, 0.04, 0.06, 0.36, 0, 0.2, 0, 'metal');
  for (let i = 0; i < 5; i++) {
    const t = (i * Math.PI * 2) / 5;
    const leg = b(0.055, 0.05, 0.29, Math.sin(t) * 0.11, 0.035, Math.cos(t) * 0.11, 'metal');
    leg.rotation.y = t;
  }
  b(w * 0.78, 0.13, d * 0.75, 0, 0.46, 0, 'black');
  b(w * 0.8, 0.57, 0.12, 0, 0.81, 0.24, 'black');
  for (const x of [-0.29, 0.29]) {
    b(0.045, 0.24, 0.05, x, 0.63, 0, 'metal');
    b(0.08, 0.06, 0.34, x, 0.75, 0);
  }
};

export const sofa: Builder = ({b, w, d}) => {
  b(w, 0.18, d, 0, 0.16, 0, 'fabric');
  b(w, 0.55, 0.17, 0, 0.53, -d / 2 + 0.085, 'fabric');
  for (const x of [-w / 2 + 0.1, w / 2 - 0.1]) b(0.18, 0.43, d, x, 0.31, 0, 'fabric');
  for (let i = 0; i < 2; i++) b(w * 0.39, 0.13, d * 0.68, (i - 0.5) * w * 0.41, 0.31, 0.02, 'graphite');
};
