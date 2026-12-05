import * as T from 'three';
import {ball, cyl} from '../primitives';
import {materials} from '../materials';
import type {Builder} from './types';

/** Scale of a fully raised shade (not 0, which makes the matrix singular). */
export const SHADE_OPEN = 0.001;

export const windowFrame: Builder = ({g, b, w, h, d}) => {
  b(w, h, d, 0, h / 2, 0, 'glass');
  for (const x of [-w / 2, w / 2, 0]) b(0.045, h, 0.055, x, h / 2, 0.02, 'metal');
  for (const y of [0, h]) b(w, 0.045, 0.055, 0, y, 0.02, 'metal');
  // The engine recolours this plane (name 'sky') for the day/night cycle.
  const sky = new T.Mesh(new T.PlaneGeometry(w - 0.07, h - 0.07), new T.MeshBasicMaterial({color: 0x859cc0}));
  sky.position.set(0, h / 2, -0.045);
  sky.name = 'sky';
  g.add(sky);
  // Roller shade hanging from the top of the opening; the engine scales it down to close the window.
  const shadeGeometry = new T.BoxGeometry(w - 0.07, h - 0.07, 0.02);
  shadeGeometry.translate(0, -(h - 0.07) / 2, 0);
  const shade = new T.Mesh(shadeGeometry, materials.graphite);
  shade.position.set(0, h - 0.035, -0.01);
  shade.scale.y = SHADE_OPEN;
  shade.name = 'shade';
  g.add(shade);
  for (let i = 0; i < 9; i++) {
    const building = b(0.12, 0.15 + (i % 4) * 0.11, 0.015, -w / 2 + 0.12 + i * 0.17, 0.12 + (i % 4) * 0.055, -0.025, 'graphite');
    building.castShadow = false;
  }
};

export const blinds: Builder = ({b, w, d}) => {
  for (let i = 0; i < 8; i++) b(w, 0.035, d, 0, 0.03 + i * 0.05, 0);
};

export const herbPlanter: Builder = ({b, w, h, d}) => {
  b(w, h, d, 0, h / 2, 0, 'wood');
  b(w * 0.95, 0.02, d * 0.9, 0, h, 0, 'soil');
};

/** Potted plants and herbs: nine stems with stretched icosahedron leaves. Herbs have no pot. */
export const plant: Builder = ({g, id, w, h}) => {
  if (!id.startsWith('herb-')) cyl(g, w * 0.37, w * 0.29, h * 0.25, 0, h * 0.125, 0, 'graphite');
  for (let i = 0; i < 9; i++) {
    const t = i * 2.4;
    const y = h * (0.38 + (i % 5) * 0.135);
    cyl(g, 0.009, 0.012, y, Math.sin(t) * w * 0.13, y / 2, Math.cos(t) * w * 0.13, 'leaf');
    const leaf = ball(g, w * 0.29, Math.sin(t) * w * 0.25, y, Math.cos(t) * w * 0.25, i % 2 ? 'leaf' : 'leafLight', 0.8, 1.6, 0.45);
    leaf.rotation.z = Math.sin(t) * 0.8;
  }
};
