import * as T from 'three';
import {ballGeo, boxGeo, canvasPlane, glow, part, type Decor} from './parts';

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

/** A bat with swept-back wings that fold up and down; returns its animation. */
function bat(g: T.Object3D, x: number, y: number, flip: number) {
  const b = new T.Group();
  b.position.set(x, y, -2.08);
  b.scale.setScalar(2.4);
  part(b, ballGeo(0.025), 'black', 0, 0, 0.01);
  for (const side of [-1, 1]) part(b, boxGeo(0.012, 0.024, 0.006), 'black', side * 0.012, 0.03, 0.01);
  const wings: T.Group[] = [];
  for (const side of [-1, 1]) {
    const wing = new T.Group();
    wing.position.set(side * 0.018, 0.005, 0.01);
    const inner = part(wing, boxGeo(0.07, 0.05, 0.006), 'black', side * 0.035, 0, 0);
    inner.castShadow = false;
    const outer = part(wing, boxGeo(0.07, 0.03, 0.006), 'black', side * 0.1, -0.012, 0);
    outer.rotation.z = side * -0.25;
    outer.castShadow = false;
    b.add(wing);
    wings.push(wing);
  }
  g.add(b);
  return (t: number) => wings.forEach((wing, i) => (wing.rotation.z = (i ? -1 : 1) * Math.sin(t * 6 + flip) * 0.45));
}

/** A quarter cobweb (radial threads and sagging arcs) drawn on a transparent card, anchored at the top-left corner of the picture. */
function web() {
  return canvasPlane(1, 1, 512, (ctx, w, h) => {
    ctx.strokeStyle = 'rgba(245, 245, 250, 0.95)';
    ctx.lineWidth = 3;
    const spokes = 6;
    const reach = w * 0.98;
    ctx.beginPath();
    for (let i = 0; i < spokes; i++) {
      const a = (i / (spokes - 1)) * (Math.PI / 2);
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * reach, Math.sin(a) * reach);
    }
    ctx.stroke();
    ctx.lineWidth = 2.2;
    for (const f of [0.2, 0.38, 0.58, 0.8, 0.98]) {
      ctx.beginPath();
      for (let i = 0; i < spokes; i++) {
        const a = (i / (spokes - 1)) * (Math.PI / 2);
        const x = Math.cos(a) * reach * f;
        const y = Math.sin(a) * reach * f;
        if (!i) ctx.moveTo(x, y);
        else {
          const mid = ((i - 0.5) / (spokes - 1)) * (Math.PI / 2);
          ctx.quadraticCurveTo(Math.cos(mid) * reach * f * 0.86, Math.sin(mid) * reach * f * 0.86, x, y);
        }
      }
      ctx.stroke();
    }
    void h;
  });
}

/** Halloween: glowing pumpkins, a visible cobweb in the back corner, big bats on the wall and a ghost floating by the rack, lit orange and green. */
export function halloween(): Decor {
  const group = new T.Group();

  pumpkin(group, -2.3, 0.45, 0.2);
  pumpkin(group, -1.95, 0.85, 0.12);
  pumpkin(group, 2.35, 0.35, 0.15);

  // cobweb in the back-left corner above the shelf: the picture's top-left is the corner
  const cobweb = web();
  cobweb.scale.set(1.2, 1.2, 1);
  cobweb.position.set(-2.64 + 0.6, 2.8 - 0.6, -2.09);
  group.add(cobweb);

  const flap = [bat(group, 0.45, 2.4, 0), bat(group, 1.0, 2.55, 1.3), bat(group, 1.4, 2.35, 2.6), bat(group, -0.85, 2.58, 3.9)];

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

  const orange = glow(0xff7a1c, 2.2, 2.8, -2.25, 0.4, 0.55);
  const green = glow(0x7dffb0, 1.2, 1.9, 2.2, 1.3, -0.8);

  return {
    group,
    lights: [orange, green],
    update: t => {
      flap.forEach(f => f(t));
      ghost.position.y = 1.25 + Math.sin(t * 1.2) * 0.05;
      orange.intensity = 2.0 + Math.sin(t * 9) * 0.25 + Math.sin(t * 5.3) * 0.2;
      green.intensity = 1.1 + Math.sin(t * 1.2) * 0.3;
    },
  };
}
