import * as T from 'three';
import {profile} from '../../content/profile';

const W = 1024;
const H = 585;
const PURPLE = '#7c3aed';

/** The front of the contact card (prompt glyph, name, role, tagline, purple swoosh) as a texture for the card on the desk. Mirrors the CSS card in the reader. */
export function cardTexture(): T.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const base = ctx.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, '#17101f');
  base.addColorStop(1, '#0a0810');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W, H, 0, W, H, 620);
  glow.addColorStop(0, 'rgba(76, 36, 150, 0.7)');
  glow.addColorStop(1, 'rgba(76, 36, 150, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // swoosh in the bottom-right corner
  ctx.beginPath();
  ctx.moveTo(W, H * 0.42);
  ctx.lineTo(W * 0.86, H * 0.76);
  ctx.quadraticCurveTo(W * 0.82, H * 0.9, W * 0.74, H * 0.9);
  ctx.lineTo(W * 0.5, H * 0.9);
  ctx.lineTo(W * 0.5, H);
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fillStyle = 'rgba(124, 58, 237, 0.08)';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(W, H * 0.42);
  ctx.lineTo(W * 0.86, H * 0.76);
  ctx.quadraticCurveTo(W * 0.82, H * 0.9, W * 0.74, H * 0.9);
  ctx.lineTo(W * 0.5, H * 0.9);
  const fade = ctx.createLinearGradient(W, 0, W * 0.5, 0);
  fade.addColorStop(0, PURPLE);
  fade.addColorStop(1, 'rgba(124, 58, 237, 0)');
  ctx.strokeStyle = fade;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(124, 58, 237, 0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, W - 4, H - 4);

  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = PURPLE;
  ctx.font = '800 84px monospace';
  ctx.fillText('>_', 70, 135);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#b7aecb';
  ctx.font = '26px monospace';
  ctx.letterSpacing = '4px';
  ctx.fillText('SOFTWARE ENGINEER', W - 70, 100);
  ctx.letterSpacing = '0px';

  ctx.textAlign = 'left';
  let size = 92;
  do ctx.font = `800 ${size--}px sans-serif`;
  while (ctx.measureText(profile.name + '.').width > W - 140 && size > 20);
  ctx.fillStyle = '#f0ebf9';
  ctx.fillText(profile.name, 70, 330);
  const nameWidth = ctx.measureText(profile.name).width;
  ctx.fillStyle = PURPLE;
  ctx.fillText('.', 70 + nameWidth, 330);

  ctx.font = '29px monospace';
  ctx.fillStyle = '#a78bfa';
  ctx.fillText(profile.role, 70, 392);

  ctx.font = '28px monospace';
  ctx.fillStyle = '#b7aecb';
  ctx.fillText('build · solve · evolve', 70, 524);

  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
