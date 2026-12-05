import {box} from '../primitives';
import {materials, rgb} from '../materials';
import type {Builder} from './types';

export const base: Builder = ({b, w, h, d}) => {
  b(w, h, d);
  b(w + 0.015, 0.025, d + 0.015, 0, 0.04, 0, rgb);
};

export const floor: Builder = ({g, w, h, d}) => {
  for (let i = 0; i < 18; i++) {
    const plank = materials.wood.clone();
    plank.color.multiplyScalar(0.78 + (i % 5) * 0.075);
    box(g, w / 18 - 0.006, h, d, -w / 2 + (w / 18) * (i + 0.5), h / 2, 0, plank);
  }
};

// Built from four pieces so the window opening is a real hole, not a solid wall.
export const rightWall: Builder = ({b, w, h}) => {
  b(w, h, 1.295, 0, h / 2, -1.4525);
  b(w, h, 1.255, 0, h / 2, 1.4725);
  b(w, 1.01, 1.65, 0, 0.505, 0.02);
  b(w, 0.44, 1.65, 0, 2.58, 0.02);
};

export const deskLed: Builder = ({b, w, h, d}) => {
  b(w, h, d, 0, h / 2, 0, rgb);
};
