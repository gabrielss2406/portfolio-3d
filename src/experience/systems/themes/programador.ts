import * as T from 'three';
import {materials} from '../../assets/materials';
import {ballGeo, boxGeo, canvasPlane, glow, part, type Decor} from './parts';

const WALL_Z = -2.1;
const DESK_TOP = 0.79;

const NOTES = [
  {color: '#ffe36e', lines: ['// TODO', 'ship it', 'before 5pm'], turn: 0.06},
  {color: '#ff9fc4', lines: ['if (bug) {', '  coffee++;', '}'], turn: -0.05},
  {color: '#9be3a8', lines: ['git push', '--force', '(never)'], turn: 0.04},
];

/** Programmer's Day (the 256th day of the year): a "256" banner, code post-its, a rubber duck and a green LED strip behind the desk. */
export function programador(): Decor {
  const group = new T.Group();
  const led = (materials.bulbGreen as T.MeshStandardMaterial).clone();

  const banner = canvasPlane(1.5, 0.32, 1024, (ctx, w, h) => {
    ctx.fillStyle = '#0b0f0c';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#3dff8c';
    ctx.lineWidth = 6;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#3dff8c';
    ctx.font = '800 150px monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText('256', 40, h / 2 + 4);
    ctx.font = '700 40px monospace';
    ctx.fillText('> DIA DO PROGRAMADOR', 400, h / 2 - 34);
    ctx.fillStyle = '#9be3a8';
    ctx.font = '600 30px monospace';
    ctx.fillText('0x100 · 2^8 · 13/09', 400, h / 2 + 30);
  });
  // above the wall display (its top is at 2.44 m)
  banner.position.set(-0.17, 2.64, WALL_Z + 0.01);
  group.add(banner);

  // post-its above the desk, right of the speaker
  NOTES.forEach((note, i) => {
    const card = canvasPlane(0.2, 0.2, 256, (ctx, w, h) => {
      ctx.fillStyle = note.color;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.fillRect(0, 0, w, 18);
      ctx.fillStyle = '#1b1822';
      ctx.font = '700 30px monospace';
      note.lines.forEach((line, k) => ctx.fillText(line, 18, 70 + k * 52, w - 30));
      void h;
    });
    card.position.set(1.0 + (i % 2) * 0.24, 1.55 - Math.floor(i / 2) * 0.24, WALL_Z + 0.012);
    card.rotation.z = note.turn;
    group.add(card);
  });

  // rubber duck on the right end of the desk
  const duck = new T.Group();
  duck.position.set(0.72, DESK_TOP, -1.38);
  duck.rotation.y = -0.5;
  const body = part(duck, ballGeo(0.04), 'partyYellow', 0, 0.035, 0);
  body.scale.set(1.2, 0.9, 1);
  part(duck, ballGeo(0.03), 'partyYellow', 0.03, 0.075, 0);
  part(duck, new T.ConeGeometry(0.012, 0.025, 5), 'pumpkin', 0.062, 0.072, 0).rotation.z = -Math.PI / 2;
  part(duck, ballGeo(0.005), 'black', 0.05, 0.085, 0.017);
  part(duck, ballGeo(0.005), 'black', 0.05, 0.085, -0.017);
  const tail = part(duck, boxGeo(0.03, 0.02, 0.03), 'partyYellow', -0.045, 0.055, 0);
  tail.rotation.z = 0.5;
  group.add(duck);

  // green LED strip along the back of the desk
  const strip = part(group, boxGeo(2.1, 0.012, 0.012), led, -0.17, DESK_TOP - 0.01, WALL_Z + 0.07);
  strip.castShadow = false;

  const green = glow(0x59ff9a, 1.3, 2.4, -0.17, 1.0, -1.85);

  return {
    group,
    lights: [green],
    update: t => {
      led.emissiveIntensity = 1.4 + Math.sin(t * 2) * 0.5;
      green.intensity = 1.2 + Math.sin(t * 2) * 0.35;
      duck.position.y = DESK_TOP + Math.max(0, Math.sin(t * 1.4)) * 0.006;
    },
  };
}
