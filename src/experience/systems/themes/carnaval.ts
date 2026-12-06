import * as T from 'three';
import {balloons, ballGeo, boxGeo, confetti, glow, part, streamer, type Decor} from './parts';

const COLORS = ['partyPink', 'partyBlue', 'partyYellow', 'partyGreen'];
const WALL_Z = -2.1;

/** Carnaval: streamers and a big feathered mask on the back wall, confetti on bare floor, balloons and two party lights. */
export function carnaval(): Decor {
  const group = new T.Group();

  // zig-zag streamer across the top of the back wall; the ribbons hang down from it and sway
  const ribbons = streamer(group, COLORS, 7);

  // mask on the wall between the speakers and the rack (bigger and more colourful than before)
  const mask = new T.Group();
  mask.position.set(1.2, 1.95, WALL_Z + 0.03);
  mask.scale.setScalar(1.5);
  const face = part(mask, ballGeo(0.15), 'purple', 0, 0, 0);
  face.scale.set(1.15, 0.6, 0.18);
  const trim = part(mask, ballGeo(0.15), 'gold', 0, 0, -0.004);
  trim.scale.set(1.22, 0.66, 0.15);
  for (const x of [-0.065, 0.065]) {
    const eye = part(mask, ballGeo(0.035), 'black', x, 0.01, 0.03);
    eye.scale.set(1.3, 0.8, 0.3);
  }
  part(mask, boxGeo(0.34, 0.02, 0.02), 'gold', 0, 0.075, 0.025);
  [-0.15, -0.075, 0, 0.075, 0.15].forEach((x, i) => {
    const feather = part(mask, boxGeo(0.035, 0.22, 0.01), COLORS[i % COLORS.length], x * 1.5, 0.2, 0);
    feather.rotation.z = -x * 2.4;
  });
  group.add(mask);

  confetti(group, 150, 11, COLORS);
  const bob = balloons(group, -2.35, 0.55, ['partyPink', 'partyBlue', 'partyYellow', 'partyGreen', 'red', 'purple']);

  const pink = glow(0xff4fa8, 1.6, 2.4, 1.2, 1.9, -1.7);
  const cyan = glow(0x4fd0ff, 1.4, 2.4, -2.0, 1.5, 0.9);

  return {
    group,
    lights: [pink, cyan],
    update: t => {
      bob(t);
      ribbons.forEach((ribbon, i) => (ribbon.rotation.z = Math.sin(t * 1.3 + i) * 0.1));
      pink.intensity = 1.3 + Math.sin(t * 3) * 0.5;
      cyan.intensity = 1.1 + Math.sin(t * 3 + 2.1) * 0.5;
    },
  };
}
