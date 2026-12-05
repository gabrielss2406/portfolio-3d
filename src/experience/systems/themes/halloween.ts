import * as T from 'three';
import {ballGeo, boxGeo, line, part, type Decor} from './parts';

const FLOOR = 0.04;

function pumpkin(g: T.Object3D, x: number, z: number, r: number) {
  const p = new T.Group();
  p.position.set(x, FLOOR, z);
  p.rotation.y = -0.55; // the carved face looks toward the camera
  const body = part(p, ballGeo(r), 'pumpkin', 0, r * 0.8, 0);
  body.scale.set(1.1, 0.85, 1.1);
  part(p, new T.CylinderGeometry(r * 0.1, r * 0.14, r * 0.35, 5), 'leaf', 0, r * 1.55, 0);
  for (const side of [-1, 1]) {
    const eye = part(p, boxGeo(r * 0.24, r * 0.24, 0.02), 'flame', side * r * 0.38, r * 0.98, r * 0.92);
    eye.rotation.z = Math.PI / 4;
    eye.castShadow = false;
  }
  for (let k = -2; k <= 2; k++) {
    const tooth = part(p, boxGeo(r * 0.16, r * 0.16, 0.02), 'flame', k * r * 0.19, r * (0.55 - Math.abs(k) * 0.05), r * 0.98);
    tooth.castShadow = false;
  }
  g.add(p);
}

function bat(g: T.Object3D, x: number, y: number, flip: number) {
  const b = new T.Group();
  b.position.set(x, y, -2.1);
  part(b, ballGeo(0.025), 'black', 0, 0, 0.01);
  const wings: T.Mesh[] = [];
  for (const side of [-1, 1]) {
    const wing = part(b, boxGeo(0.11, 0.045, 0.006), 'black', side * 0.07, 0.005, 0.01);
    wing.geometry.translate(side * 0.045, 0, 0);
    wing.position.x = side * 0.02;
    wings.push(wing);
    part(b, boxGeo(0.012, 0.02, 0.006), 'black', side * 0.012, 0.03, 0.01);
  }
  g.add(b);
  return (t: number) => wings.forEach((wing, i) => (wing.rotation.z = (i ? -1 : 1) * Math.sin(t * 6 + flip) * 0.35));
}

/** Halloween: pumpkins with glowing faces, a cobweb in the back corner, bats on the wall and a ghost floating by the rack. */
export function halloween(): Decor {
  const group = new T.Group();

  pumpkin(group, -2.3, 0.45, 0.16);
  pumpkin(group, -2.0, 0.8, 0.1);
  pumpkin(group, 2.35, 0.35, 0.13);

  // cobweb in the back-left corner above the shelf: threads from the corner and rings across them
  const corner = new T.Vector3(-2.64, 2.72, -2.12);
  const threads = [0, 1, 2, 3, 4].map(i => {
    const a = (i / 4) * (Math.PI / 2);
    return new T.Vector3(corner.x + Math.cos(a) * 0.5, corner.y - Math.sin(a) * 0.5, corner.z);
  });
  threads.forEach(end => line(group, corner, end, 'paper', 0.004));
  [0.45, 0.7, 0.95].forEach(f => {
    for (let i = 0; i < threads.length - 1; i++) {
      line(group, corner.clone().lerp(threads[i], f), corner.clone().lerp(threads[i + 1], f), 'paper', 0.003);
    }
  });

  const flap = [bat(group, 0.45, 2.45, 0), bat(group, 0.95, 2.58, 1.3), bat(group, 1.3, 2.38, 2.6), bat(group, -0.85, 2.6, 3.9)];

  const ghost = new T.Group();
  ghost.position.set(2.25, 1.25, -0.95);
  const body = part(ghost, ballGeo(0.14), 'white', 0, 0.06, 0);
  body.scale.set(1, 1.25, 1);
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2;
    part(ghost, ballGeo(0.045), 'white', Math.cos(a) * 0.095, -0.1, Math.sin(a) * 0.095);
  }
  for (const side of [-1, 1]) part(ghost, ballGeo(0.02), 'black', side * 0.05, 0.12, 0.125);
  part(ghost, ballGeo(0.025), 'black', 0, 0.06, 0.135);
  ghost.rotation.y = -0.55;
  group.add(ghost);

  return {
    group,
    update: t => {
      flap.forEach(f => f(t));
      ghost.position.y = 1.25 + Math.sin(t * 1.2) * 0.05;
    },
  };
}
