import * as T from 'three';
import {profile} from '../../content/profile';

const W = 848;
const MARGIN = 60;
const INK = '#1b1822';
const GREY = '#8a8596';
const HEADINGS = ['Resumo profissional', 'Competências técnicas', 'Experiência profissional'];

/** Draws `text` centred, shrinking the font until it fits between the margins. */
function fitted(ctx: CanvasRenderingContext2D, text: string, y: number, size: number, weight: string, color: string) {
  let s = size;
  do ctx.font = `${weight} ${s--}px sans-serif`;
  while (ctx.measureText(text).width > W - MARGIN * 2 && s > 8);
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.fillText(text, W / 2, y);
}

/** Page 1 of the résumé as a texture: real name, headline and section titles, with the body text as grey bars (too small to read at this scale). */
export function resumeTexture(aspect: number): T.CanvasTexture {
  const H = Math.round(W / aspect);
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#f7f3ea';
  ctx.fillRect(0, 0, W, H);

  fitted(ctx, profile.name.toUpperCase(), 112, 56, '800', INK);
  ctx.fillStyle = '#7c3aed';
  ctx.fillRect(MARGIN, 134, W - MARGIN * 2, 4);
  fitted(ctx, profile.headline, 174, 17, '700', INK);
  fitted(ctx, [profile.location, profile.email, profile.github, profile.website].join(' | '), 200, 14, '400', '#4a4656');

  ctx.textAlign = 'left';
  let y = 262;
  HEADINGS.forEach((title, section) => {
    ctx.font = '800 17px sans-serif';
    ctx.fillStyle = INK;
    ctx.fillText(title.toUpperCase(), MARGIN, y);
    ctx.fillStyle = '#1b182266';
    ctx.fillRect(MARGIN, y + 7, W - MARGIN * 2, 1.5);
    y += 30;
    const rows = section === 0 ? 5 : section === 1 ? 5 : 14;
    for (let i = 0; i < rows && y < H - 90; i++) {
      // Experience: every few rows is a bold job line, the others are bullets.
      const title = section === 2 && i % 4 === 0;
      const bullet = section === 2 && !title ? 18 : 0;
      const length = 260 + ((i * 173 + section * 61) % 300);
      ctx.fillStyle = title ? INK : GREY;
      ctx.fillRect(MARGIN + bullet, y, Math.min(length + (title ? 60 : 160), W - MARGIN * 2 - bullet), title ? 8 : 6);
      if (bullet) ctx.fillRect(MARGIN + 4, y, 5, 6);
      y += title ? 22 : 18;
    }
    y += 22;
  });

  ctx.font = '400 14px sans-serif';
  ctx.fillStyle = '#6a6677';
  ctx.textAlign = 'center';
  ctx.fillText(`${profile.name} | 1`, W / 2, H - 28);

  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
