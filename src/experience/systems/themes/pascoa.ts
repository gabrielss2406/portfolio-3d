import * as T from 'three';
import {ballGeo, boxGeo, bunting, egg, glow, part, type Decor} from './parts';

const EGGS = ['eggMint', 'eggPink', 'eggYellow', 'eggLilac'];

/** An egg with a white band round the middle. */
function bandedEgg(g: T.Object3D, x: number, y: number, z: number, m: string, r: number) {
  egg(g, x, y, z, m, r);
  const band = part(g, new T.TorusGeometry(r * 0.99, r * 0.13, 4, 14), 'white', x, y, z);
  band.rotation.x = Math.PI / 2;
  band.castShadow = false;
}

function bunny(g: T.Object3D, x: number, z: number) {
  const rabbit = new T.Group();
  rabbit.position.set(x, 0.04, z);
  rabbit.rotation.y = -0.6; // faces the camera
  rabbit.scale.setScalar(1.45);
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

function carrot(g: T.Object3D, x: number, z: number, turn: number) {
  const c = new T.Group();
  c.position.set(x, 0.07, z);
  c.rotation.set(0, turn, Math.PI / 2 - 0.2);
  part(c, new T.ConeGeometry(0.03, 0.17, 6), 'pumpkin', 0, 0, 0).rotation.z = Math.PI;
  for (const lean of [-0.3, 0, 0.3]) part(c, boxGeo(0.014, 0.07, 0.006), 'leaf', 0.01, 0.12, 0).rotation.z = lean;
  g.add(c);
}

/** Páscoa: a big basket of banded eggs on the rug, a bunny with carrots on the floor, eggs on the coffee table and pastel bunting over the window. */
export function pascoa(): Decor {
  const group = new T.Group();

  const basket = new T.Group();
  basket.position.set(-0.5, 0.058, 1.05);
  basket.scale.setScalar(1.4);
  part(basket, new T.CylinderGeometry(0.12, 0.09, 0.1, 8), 'wood', 0, 0.05, 0);
  const handle = part(basket, new T.TorusGeometry(0.11, 0.009, 5, 12, Math.PI), 'wood', 0, 0.1, 0);
  handle.rotation.y = Math.PI / 2;
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    bandedEgg(basket, Math.cos(a) * 0.06, 0.115 + (k % 2) * 0.012, Math.sin(a) * 0.06, EGGS[k % EGGS.length], 0.034);
  }
  group.add(basket);

  // clear of the snake plant in front, which hid the bunny from the camera
  bunny(group, -1.45, 0.4);
  carrot(group, -1.15, 0.62, 0.4);
  carrot(group, -1.28, 0.7, -0.2);
  carrot(group, -1.1, 0.42, 0.9);

  // three eggs on the free back edge of the coffee table (table top is at y 0.438)
  [0.32, 0.4, 0.48].forEach((x, i) => bandedEgg(group, x, 0.438 + 0.04, 0.46 + (i % 2) * 0.02, EGGS[i], 0.032));

  // bunting along the top of the window (right wall): bigger pennants than before
  bunting(group, new T.Vector3(2.62, 2.4, -0.82), new T.Vector3(2.62, 2.4, 0.88), EGGS, 12, 0.07, 0.085);

  return {group, lights: [glow(0xffd7f0, 1.1, 2.4, -0.7, 0.55, 1.05)]};
}
