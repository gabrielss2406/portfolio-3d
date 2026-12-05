import * as T from 'three';
import {ballGeo, boxGeo, egg, line, part, type Decor} from './parts';

const EGGS = ['eggMint', 'eggPink', 'eggYellow', 'eggLilac'];

function bunny(g: T.Object3D, x: number, z: number) {
  const rabbit = new T.Group();
  rabbit.position.set(x, 0.04, z);
  rabbit.rotation.y = -0.6; // faces the camera
  const body = part(rabbit, ballGeo(0.1), 'white', 0, 0.1, 0);
  body.scale.set(1, 0.95, 1.25);
  part(rabbit, ballGeo(0.07), 'white', 0, 0.2, 0.11);
  part(rabbit, ballGeo(0.03), 'white', 0, 0.09, -0.13);
  for (const side of [-1, 1]) {
    const ear = part(rabbit, boxGeo(0.035, 0.15, 0.016), 'white', side * 0.035, 0.32, 0.1);
    ear.rotation.z = -side * 0.18;
    part(rabbit, boxGeo(0.018, 0.11, 0.018), 'eggPink', side * 0.037, 0.32, 0.108).rotation.z = -side * 0.18;
    part(rabbit, ballGeo(0.011), 'black', side * 0.03, 0.215, 0.17);
  }
  part(rabbit, ballGeo(0.014), 'eggPink', 0, 0.195, 0.18);
  g.add(rabbit);
}

/** Páscoa: a basket of eggs on the rug, a bunny on the floor, eggs on the coffee table and pastel bunting over the window. */
export function pascoa(): Decor {
  const group = new T.Group();

  const basket = new T.Group();
  basket.position.set(-0.5, 0.058, 1.05);
  part(basket, new T.CylinderGeometry(0.12, 0.09, 0.1, 8), 'wood', 0, 0.05, 0);
  const handle = part(basket, new T.TorusGeometry(0.11, 0.009, 5, 12, Math.PI), 'wood', 0, 0.1, 0);
  handle.rotation.y = Math.PI / 2;
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2;
    egg(basket, Math.cos(a) * 0.055, 0.115, Math.sin(a) * 0.055, EGGS[k % EGGS.length], 0.033);
  }
  group.add(basket);

  bunny(group, -1.25, 1.2);

  // three eggs on the free back edge of the coffee table (table top is at y 0.438)
  [0.32, 0.4, 0.48].forEach((x, i) => egg(group, x, 0.438 + 0.036, 0.46 + (i % 2) * 0.02, EGGS[i], 0.028));

  // bunting along the top of the window (right wall)
  const x = 2.62;
  let previous: T.Vector3 | undefined;
  for (let k = 0; k <= 12; k++) {
    const z = -0.8 + (k / 12) * 1.65;
    const point = new T.Vector3(x, 2.38 - Math.sin((k / 12) * Math.PI) * 0.05, z);
    if (previous) line(group, previous, point, 'paper', 0.006);
    if (k < 12) {
      const flag = part(group, boxGeo(0.01, 0.075, 0.075), EGGS[k % EGGS.length], x - 0.01, point.y - 0.05, z + 0.068);
      flag.rotation.x = Math.PI / 4;
      flag.castShadow = false;
    }
    previous = point;
  }

  return {group};
}
