import * as T from 'three';
import {box, cyl, label} from '../primitives';
import {rgb} from '../materials';
import {RACK_SERVER_UNIT, rackUnitY} from '../../../domain/rack';
import type {Builder} from './types';

const SCREEN_TEXT: Record<string, string> = {
  'wall-display': 'GITHUB / ACTIVITY',
  'small-monitor': '$ terminal',
  'main-monitor': 'PROJECTS',
};

/** Main monitor, secondary monitor and the wall display share one panel-and-stand build. */
export const monitor: Builder = ({g, id, b, w, h, d}) => {
  const wall = id === 'wall-display';
  const screenH = wall ? h : h * 0.8;
  b(w, screenH, 0.045, 0, h - screenH / 2, -0.025);
  // Named so the engine can zoom in and mount the HTML screen exactly over it.
  label(g, SCREEN_TEXT[id] ?? 'PROJECTS', w * 0.94, screenH * 0.9, h - screenH / 2, 0.001).name = 'screen';
  if (!wall) {
    b(w * 0.28, 0.025, d * 0.8, 0, 0.012);
    b(0.045, h - screenH, 0.045, 0, (h - screenH) / 2, -0.025, 'metal');
  }
};

export const laptop: Builder = ({g, b, w, d}) => {
  b(w, 0.025, d);
  b(w, 0.21, 0.025, 0, 0.13, -d / 2 + 0.015);
  label(g, 'EXPERIENCE', w * 0.9, 0.18, 0.13, -d / 2 + 0.03).name = 'screen';
  b(w * 0.83, 0.003, d * 0.45, 0, 0.026, 0.015, 'graphite');
};

export const rack: Builder = ({g, b, w, h, d}) => {
  b(w, h, d, 0, h / 2, 0);
  // Invisible target planes the camera zooms onto and the HTML screen is mounted over: the whole rack face, and one per server unit.
  const target = new T.MeshBasicMaterial({visible: false});
  const face = new T.Mesh(new T.PlaneGeometry(w * 0.92, h * 0.96), target);
  face.position.set(0, h / 2, d / 2 + 0.06);
  face.name = 'screen-rack';
  g.add(face);

  const serverAt = new Map(Object.entries(RACK_SERVER_UNIT).map(([key, unit]) => [unit, key]));
  for (let i = 0; i < 10; i++) {
    // Each unit is its own group so a server can slide out of the rack.
    const unit = new T.Group();
    unit.name = `unit-${i}`;
    unit.position.y = rackUnitY(i);
    g.add(unit);
    box(unit, w * 0.87, 0.15, 0.055, 0, 0, d / 2 + 0.005, 'metal');
    box(unit, 0.06, 0.018, 0.012, -0.19, 0, d / 2 + 0.04, rgb);
    for (let j = 0; j < 4; j++) box(unit, 0.028, 0.065, 0.014, -0.06 + j * 0.065, 0, d / 2 + 0.04, 'black');
    const key = serverAt.get(i);
    if (key) {
      const plane = new T.Mesh(new T.PlaneGeometry(w * 0.82, 0.14), target);
      plane.position.set(0, 0, d / 2 + 0.05);
      plane.name = `screen-${key}`;
      unit.add(plane);
    }
  }
};

export const pc: Builder = ({g, b, w, h, d}) => {
  b(w, h, d);
  b(w * 0.82, h * 0.83, 0.012, 0, h / 2, d / 2 + 0.007, 'metal');
  for (let i = 0; i < 2; i++) {
    const ring = new T.Mesh(new T.TorusGeometry(w * 0.29, 0.012, 5, 12), rgb);
    ring.position.set(0, 0.16 + i * 0.22, d / 2 + 0.02);
    g.add(ring);
  }
};

export const keyboard: Builder = ({b, w, h, d}) => {
  b(w, h, d);
  for (let i = 0; i < 12; i++) {
    for (let j = 0; j < 4; j++) b(w / 14, 0.009, d / 5, -w * 0.43 + i * w * 0.078, h + 0.005, -d * 0.32 + j * d * 0.21, 'metal');
  }
};

export const speaker: Builder = ({g, b, w, h, d}) => {
  b(w, h, d);
  for (const y of [h * 0.3, h * 0.7]) {
    const cone = cyl(g, w * 0.34, w * 0.34, 0.02, 0, y, d / 2, 'metal');
    cone.rotation.x = Math.PI / 2;
  }
};

export const lamp: Builder = ({g, h}) => {
  cyl(g, 0.075, 0.085, 0.035, 0, 0.018, 0, 'metal');
  cyl(g, 0.012, 0.012, h * 0.8, 0, h * 0.4, 0, 'metal');
  cyl(g, 0.05, 0.1, 0.12, 0, h - 0.06, 0, 'black');
  cyl(g, 0.075, 0.075, 0.012, 0, h - 0.12, 0, 'warm');
};
