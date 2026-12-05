import * as T from 'three';
import {profile} from '../../content/profile';

const W = 1024;
const H = 585;

/** The front of the contact card (dark, purple glow, monogram, name, role, city) as a texture for the card on the desk. */
export function cardTexture(): T.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const base = ctx.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, '#211a33');
  base.addColorStop(1, '#0e0b14');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W, 0, 0, W, 0, 720);
  glow.addColorStop(0, 'rgba(123, 58, 237, 0.6)');
  glow.addColorStop(1, 'rgba(123, 58, 237, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#33284a';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, W - 4, H - 4);

  // monogram
  const words = profile.name.split(' ').filter(Boolean);
  const initials = (words[0]?.[0] ?? '') + (words.length > 1 ? words[words.length - 1][0] : '');
  const mono = ctx.createLinearGradient(70, 70, 170, 170);
  mono.addColorStop(0, '#a78bfa');
  mono.addColorStop(1, '#7c3aed');
  ctx.fillStyle = mono;
  ctx.beginPath();
  ctx.roundRect(70, 70, 100, 100, 24);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '800 44px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(initials, 120, 123);

  // name, role under a purple rule, city
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  let size = 76;
  do ctx.font = `800 ${size--}px sans-serif`;
  while (ctx.measureText(profile.name).width > W - 140 && size > 20);
  ctx.fillStyle = '#f0ebf9';
  ctx.fillText(profile.name, 70, 380);
  ctx.font = '26px monospace';
  ctx.fillStyle = '#b7aecb';
  const role = profile.role.toUpperCase();
  ctx.fillText(role, 70, 450);
  ctx.fillStyle = '#7c3aed';
  ctx.fillRect(70, 404, Math.min(ctx.measureText(role).width, W - 140), 5);
  ctx.font = '24px sans-serif';
  ctx.fillText(profile.location, 70, 530);

  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
