import * as T from 'three';
import {balloons, ballGeo, confetti, glow, part, pennantBanner, type Decor} from './parts';

const COLORS = ['partyPink', 'partyBlue', 'partyYellow', 'partyGreen'];
const FLAG_COLORS = ['#ff5fa2', '#3da5ff', '#ffd23f', '#3ddc84'];
const TEXT = 'FELIZ ANIVERSÁRIO';
const TABLE_TOP = 0.438;
// Front-right corner of the coffee table, clear of the little plant on it.
const CAKE = {x: 0.795, z: 0.81};

/** Aniversário: a greeting banner, a two-tier cake with candles on the coffee table, balloons, confetti and a candle glow. */
export function aniversario(): Decor {
  const group = new T.Group();

  const banner = pennantBanner(TEXT, FLAG_COLORS);
  banner.position.set(0.05, 2.62, -2.1);
  group.add(banner);

  const cake = new T.Group();
  cake.position.set(CAKE.x, TABLE_TOP, CAKE.z);
  part(cake, new T.CylinderGeometry(0.075, 0.075, 0.008, 16), 'white', 0, 0.004, 0);
  part(cake, new T.CylinderGeometry(0.066, 0.066, 0.06, 16), 'partyPink', 0, 0.038, 0);
  part(cake, new T.TorusGeometry(0.066, 0.009, 5, 16), 'white', 0, 0.066, 0).rotation.x = Math.PI / 2;
  part(cake, new T.CylinderGeometry(0.046, 0.046, 0.05, 16), 'white', 0, 0.098, 0);
  part(cake, new T.TorusGeometry(0.046, 0.007, 5, 16), 'partyPink', 0, 0.12, 0).rotation.x = Math.PI / 2;
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    part(cake, ballGeo(0.009), k % 2 ? 'red' : 'partyYellow', Math.cos(a) * 0.056, 0.073, Math.sin(a) * 0.056);
  }
  part(cake, ballGeo(0.014), 'red', 0, 0.134, 0);
  const flames: T.Mesh[] = [];
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 + 0.4;
    const x = Math.cos(a) * 0.03;
    const z = Math.sin(a) * 0.03;
    part(cake, new T.CylinderGeometry(0.003, 0.003, 0.04, 5), COLORS[k % COLORS.length], x, 0.145, z);
    const flame = part(cake, ballGeo(0.009), 'flame', x, 0.175, z);
    flame.scale.set(1, 1.5, 1);
    flames.push(flame);
  }
  group.add(cake);

  confetti(group, 120, 23, COLORS);
  const bob = balloons(group, -2.35, 0.55, ['partyPink', 'partyYellow', 'partyBlue', 'red', 'partyGreen', 'partyPink']);

  const candles = glow(0xffb060, 1.1, 1.3, CAKE.x, TABLE_TOP + 0.22, CAKE.z);

  return {
    group,
    lights: [candles],
    update: t => {
      bob(t);
      flames.forEach((flame, i) => flame.scale.set(1, 1.35 + Math.sin(t * 9 + i * 2) * 0.28, 1));
      candles.intensity = 1.0 + Math.sin(t * 11) * 0.18 + Math.sin(t * 17) * 0.1;
    },
  };
}
