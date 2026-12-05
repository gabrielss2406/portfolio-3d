import * as T from 'three';
import {balloons, ballGeo, confetti, part, type Decor} from './parts';

const COLORS = ['partyPink', 'partyBlue', 'partyYellow', 'partyGreen'];
const FLAG_COLORS = ['#ff5fa2', '#3da5ff', '#ffd23f', '#3ddc84'];
const TEXT = 'FELIZ ANIVERSÁRIO';

/** Pennants spelling the greeting, on a transparent canvas. */
function bannerTexture() {
  const slot = 60;
  const canvas = document.createElement('canvas');
  canvas.width = slot * TEXT.length;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;
  ctx.strokeStyle = '#f7f3ea';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.lineTo(canvas.width, 14);
  ctx.stroke();
  ctx.font = '800 36px sans-serif';
  ctx.textAlign = 'center';
  [...TEXT].forEach((letter, i) => {
    if (letter === ' ') return;
    const x = i * slot;
    ctx.fillStyle = FLAG_COLORS[i % FLAG_COLORS.length];
    ctx.beginPath();
    ctx.moveTo(x + 4, 16);
    ctx.lineTo(x + slot - 4, 16);
    ctx.lineTo(x + slot / 2, 132);
    ctx.fill();
    ctx.fillStyle = '#1b1822';
    ctx.fillText(letter, x + slot / 2, 66);
  });
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  return {texture, aspect: canvas.width / canvas.height};
}

/** Aniversário: a greeting banner, a small cake with candles on the coffee table, balloons and confetti. */
export function aniversario(): Decor {
  const group = new T.Group();

  const {texture, aspect} = bannerTexture();
  const banner = new T.Mesh(
    new T.PlaneGeometry(2.4, 2.4 / aspect),
    new T.MeshBasicMaterial({map: texture, transparent: true, alphaTest: 0.05, side: T.DoubleSide}),
  );
  banner.position.set(0.05, 2.5, -2.1);
  group.add(banner);

  // cake on the free right end of the coffee table (table top is at y 0.438)
  const cake = new T.Group();
  cake.position.set(0.8, 0.438, 0.5);
  part(cake, new T.CylinderGeometry(0.07, 0.07, 0.01, 12), 'white', 0, 0.005, 0);
  part(cake, new T.CylinderGeometry(0.055, 0.055, 0.05, 12), 'partyPink', 0, 0.035, 0);
  part(cake, new T.CylinderGeometry(0.058, 0.058, 0.012, 12), 'white', 0, 0.066, 0);
  part(cake, new T.CylinderGeometry(0.04, 0.04, 0.04, 12), 'white', 0, 0.092, 0);
  part(cake, ballGeo(0.014), 'red', 0, 0.12, 0);
  const flames: T.Mesh[] = [];
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + 0.4;
    const x = Math.cos(a) * 0.026;
    const z = Math.sin(a) * 0.026;
    part(cake, new T.CylinderGeometry(0.003, 0.003, 0.035, 5), COLORS[k], x, 0.131, z);
    const flame = part(cake, ballGeo(0.0075), 'flame', x, 0.158, z);
    flame.scale.set(1, 1.5, 1);
    flames.push(flame);
  }
  group.add(cake);

  confetti(group, 70, 23, COLORS);
  const bob = balloons(group, -2.35, 0.55, ['partyPink', 'partyYellow', 'partyBlue', 'red', 'partyGreen', 'partyPink']);

  return {
    group,
    update: t => {
      bob(t);
      flames.forEach((flame, i) => flame.scale.set(1, 1.35 + Math.sin(t * 9 + i * 2) * 0.25, 1));
    },
  };
}
