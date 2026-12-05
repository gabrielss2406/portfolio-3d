import * as T from 'three';
import {balloons, boxGeo, confetti, ballGeo, part, rng, type Decor} from './parts';

const COLORS = ['partyPink', 'partyBlue', 'partyYellow', 'partyGreen'];
const WALL_Z = -2.1;

/** Carnaval: streamers and a feathered mask on the back wall, confetti on the floor and a cluster of balloons. */
export function carnaval(): Decor {
  const group = new T.Group();
  const random = rng(7);

  // zig-zag streamer across the top of the back wall, plus ribbons hanging from it
  const ribbons: T.Mesh[] = [];
  for (let k = 0; k < 19; k++) {
    const piece = part(group, boxGeo(0.3, 0.035, 0.008), COLORS[k % COLORS.length], -2.5 + k * 0.28, 2.66 - (k % 2) * 0.1, WALL_Z);
    piece.rotation.z = k % 2 ? 0.34 : -0.34;
    piece.castShadow = false;
  }
  for (let k = 0; k < 9; k++) {
    const length = 0.35 + random() * 0.35;
    const ribbon = part(group, boxGeo(0.03, length, 0.006), COLORS[k % COLORS.length], -2.2 + k * 0.52, 2.62 - length / 2, WALL_Z + 0.01);
    ribbon.geometry.translate(0, length / 2, 0);
    ribbon.position.y = 2.62;
    ribbon.castShadow = false;
    ribbons.push(ribbon);
  }

  // mask on the wall between the speakers and the rack
  const mask = new T.Group();
  mask.position.set(1.15, 1.85, WALL_Z + 0.02);
  const face = part(mask, ballGeo(0.15), 'paper', 0, 0, 0);
  face.scale.set(1.15, 0.6, 0.18);
  for (const x of [-0.065, 0.065]) {
    const eye = part(mask, ballGeo(0.035), 'black', x, 0.01, 0.03);
    eye.scale.set(1.3, 0.8, 0.3);
  }
  part(mask, boxGeo(0.34, 0.02, 0.02), 'purple', 0, 0.075, 0.025);
  [-0.12, 0, 0.12].forEach((x, i) => {
    const feather = part(mask, boxGeo(0.035, 0.2, 0.01), COLORS[i], x * 1.4, 0.19, 0);
    feather.rotation.z = -x * 2.2;
  });
  group.add(mask);

  confetti(group, 90, 11, COLORS);
  const bob = balloons(group, -2.35, 0.55, ['partyPink', 'partyBlue', 'partyYellow', 'partyGreen', 'red']);

  return {
    group,
    update: t => {
      bob(t);
      ribbons.forEach((ribbon, i) => (ribbon.rotation.z = Math.sin(t * 1.3 + i) * 0.08));
    },
  };
}
