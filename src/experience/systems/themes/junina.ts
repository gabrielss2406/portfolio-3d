import * as T from 'three';
import {ballGeo, boxGeo, bunting, glow, line, part, type Decor} from './parts';

const FLAGS = ['partyPink', 'partyBlue', 'partyYellow', 'partyGreen', 'red', 'pumpkin'];
const FIRE = {x: -2.0, z: 0.35};
const FLOOR = 0.04;

/** Festa Junina: bunting on the back and window walls, a campfire with a flickering light, a paper balloon, corn and a straw hat on the chair. */
export function junina(): Decor {
  const group = new T.Group();

  bunting(group, new T.Vector3(-2.55, 2.62, -2.08), new T.Vector3(1.9, 2.62, -2.08), FLAGS, 22, 0.16, 0.08);
  bunting(group, new T.Vector3(2.62, 2.4, -0.85), new T.Vector3(2.62, 2.4, 0.9), FLAGS, 10, 0.08, 0.08);

  // campfire: a ring of stones, crossed logs and flickering flames
  const fire = new T.Group();
  fire.position.set(FIRE.x, FLOOR, FIRE.z);
  for (let k = 0; k < 9; k++) {
    const a = (k / 9) * Math.PI * 2;
    part(fire, ballGeo(0.045), 'metal', Math.cos(a) * 0.22, 0.03, Math.sin(a) * 0.22).scale.set(1, 0.7, 1);
  }
  for (let k = 0; k < 5; k++) {
    const log = part(fire, new T.CylinderGeometry(0.025, 0.028, 0.34, 6), k % 2 ? 'wood' : 'coffee', 0, 0.045 + (k % 2) * 0.025, 0);
    log.rotation.set(Math.PI / 2, 0, (k / 5) * Math.PI);
  }
  const flames: T.Mesh[] = [];
  [
    {x: 0, z: 0, r: 0.07, h: 0.32, m: 'pumpkin'},
    {x: 0.05, z: 0.03, r: 0.05, h: 0.22, m: 'flame'},
    {x: -0.05, z: -0.03, r: 0.05, h: 0.24, m: 'flame'},
    {x: 0, z: 0, r: 0.035, h: 0.2, m: 'partyYellow'},
  ].forEach(f => {
    const flame = part(fire, new T.ConeGeometry(f.r, f.h, 6), f.m, f.x, 0.07 + f.h / 2, f.z);
    flame.castShadow = false;
    flames.push(flame);
  });
  group.add(fire);

  // paper balloon: a glowing orange lantern hanging in the middle of the room
  const lantern = new T.Group();
  lantern.position.set(-0.55, 2.2, 0.35);
  const paper = part(lantern, ballGeo(0.2), 'pumpkin', 0, 0, 0);
  paper.scale.set(1, 1.3, 1);
  for (let k = 0; k < 3; k++) {
    const band = part(lantern, new T.TorusGeometry(0.19 - k * 0.025, 0.01, 4, 16), k % 2 ? 'partyYellow' : 'red', 0, -0.05 + k * 0.12, 0);
    band.rotation.x = Math.PI / 2;
    band.castShadow = false;
  }
  part(lantern, boxGeo(0.07, 0.04, 0.07), 'wood', 0, -0.28, 0);
  part(lantern, ballGeo(0.035), 'flame', 0, -0.23, 0).castShadow = false;
  line(group, new T.Vector3(-0.55, 2.48, 0.35), new T.Vector3(-0.55, 2.84, 0.35), 'paper', 0.006);
  group.add(lantern);

  // basket of corn near the fire
  const basket = new T.Group();
  basket.position.set(-1.55, FLOOR, 0.5);
  part(basket, new T.CylinderGeometry(0.11, 0.08, 0.1, 8), 'wood', 0, 0.05, 0);
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2;
    const cob = part(basket, new T.CylinderGeometry(0.018, 0.024, 0.15, 6), 'partyYellow', Math.cos(a) * 0.035, 0.16, Math.sin(a) * 0.035);
    cob.rotation.set(Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4);
    part(basket, boxGeo(0.02, 0.1, 0.012), 'leaf', Math.cos(a) * 0.05, 0.13, Math.sin(a) * 0.05).rotation.z = Math.cos(a) * 0.5;
  }
  group.add(basket);

  // straw hat on the desk chair (the chair rests turned away: its backrest is on the desk side)
  const hat = new T.Group();
  hat.position.set(-0.17, 1.2, -0.92);
  hat.rotation.set(-0.15, 0.3, 0.12);
  part(hat, new T.CylinderGeometry(0.2, 0.2, 0.014, 16), 'eggYellow', 0, 0, 0);
  part(hat, new T.CylinderGeometry(0.09, 0.1, 0.09, 12), 'eggYellow', 0, 0.05, 0);
  part(hat, new T.CylinderGeometry(0.102, 0.102, 0.022, 12), 'red', 0, 0.025, 0);
  group.add(hat);

  const light = glow(0xff8a3a, 3.2, 3.4, FIRE.x, 0.5, FIRE.z);
  const lanternLight = glow(0xffa24a, 1.1, 2, -0.55, 2.0, 0.35);

  return {
    group,
    lights: [light, lanternLight],
    update: t => {
      flames.forEach((flame, i) => {
        flame.scale.set(1 + Math.sin(t * 8 + i * 2) * 0.12, 1 + Math.sin(t * 11 + i * 1.7) * 0.2, 1 + Math.sin(t * 9 + i) * 0.12);
        flame.rotation.y = t * 1.5 + i;
      });
      light.intensity = 3.0 + Math.sin(t * 10) * 0.5 + Math.sin(t * 6.3) * 0.35;
      lantern.position.y = 2.2 + Math.sin(t * 0.9) * 0.04;
      lanternLight.position.y = lantern.position.y - 0.2;
    },
  };
}
