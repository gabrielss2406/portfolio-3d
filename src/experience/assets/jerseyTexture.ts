import * as T from 'three';

const W = 780;
const H = 640;

/** A striped black-and-white football jersey (the crest is a generic shield and star, not the club's registered emblem) drawn on a dark mat, for the framed shirt. */
export function jerseyTexture(): T.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0b0a0f';
  ctx.fillRect(0, 0, W, H);
  ctx.scale(W / 640, H / 525);

  const shirt = new Path2D();
  shirt.moveTo(262, 72);
  shirt.lineTo(140, 100);
  shirt.lineTo(52, 232);
  shirt.lineTo(122, 282);
  shirt.lineTo(172, 214);
  shirt.lineTo(172, 478);
  shirt.lineTo(468, 478);
  shirt.lineTo(468, 214);
  shirt.lineTo(518, 282);
  shirt.lineTo(588, 232);
  shirt.lineTo(500, 100);
  shirt.lineTo(378, 72);
  shirt.quadraticCurveTo(320, 168, 262, 72);
  shirt.closePath();

  ctx.save();
  ctx.clip(shirt);
  ctx.fillStyle = '#f1f1f3';
  ctx.fillRect(0, 0, 640, 525);
  // Seven vertical stripes across the body, the middle one black, continuing over the sleeves.
  const stripe = 300 / 7;
  ctx.fillStyle = '#0d0d11';
  for (let i = -4; i <= 11; i++) if ((i + 7) % 2 === 0) ctx.fillRect(172 + i * stripe, 0, stripe, 525);
  // Soft shading: darker towards the hem and the sides, a fold under each arm.
  const shade = ctx.createLinearGradient(0, 70, 0, 478);
  shade.addColorStop(0, '#ffffff00');
  shade.addColorStop(1, '#00000040');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 640, 525);
  ctx.strokeStyle = '#00000038';
  ctx.lineWidth = 4;
  for (const x of [172, 468]) {
    ctx.beginPath();
    ctx.moveTo(x, 214);
    ctx.lineTo(x + (x < 320 ? 14 : -14), 330);
    ctx.stroke();
  }
  ctx.restore();

  // Black cuffs and collar band, then a light outline so the shirt reads against the dark mat.
  ctx.strokeStyle = '#0d0d11';
  ctx.lineWidth = 15;
  ctx.lineCap = 'butt';
  for (const [x1, y1, x2, y2] of [[52, 232, 122, 282], [588, 232, 518, 282]]) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(262, 72);
  ctx.quadraticCurveTo(320, 168, 378, 72);
  ctx.stroke();
  ctx.strokeStyle = '#dcdce2';
  ctx.lineWidth = 2.5;
  ctx.stroke(shirt);

  // Crest on the wearer's left chest: a black shield with a white star (a generic badge, not the club's registered emblem).
  ctx.beginPath();
  ctx.moveTo(384, 146);
  ctx.lineTo(436, 146);
  ctx.lineTo(436, 184);
  ctx.quadraticCurveTo(436, 212, 410, 224);
  ctx.quadraticCurveTo(384, 212, 384, 184);
  ctx.closePath();
  ctx.fillStyle = '#0d0d11';
  ctx.fill();
  ctx.strokeStyle = '#f4f4f6';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const t = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 ? 7.5 : 18;
    const x = 410 + Math.cos(t) * r;
    const y = 183 + Math.sin(t) * r;
    if (i) ctx.lineTo(x, y);
    else ctx.moveTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = '#f4f4f6';
  ctx.fill();

  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
