import * as T from 'three';
import {materials} from './materials';

type MaterialRef = string | T.Material;

const resolve = (m: MaterialRef): T.Material => (typeof m === 'string' ? materials[m] || materials.black : m);

export function box(g: T.Object3D, w: number, h: number, d: number, x: number, y: number, z: number, m: MaterialRef = 'black') {
  const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), resolve(m));
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  g.add(mesh);
  return mesh;
}

export function cyl(g: T.Object3D, rTop: number, rBottom: number, h: number, x: number, y: number, z: number, m: string) {
  const mesh = new T.Mesh(new T.CylinderGeometry(rTop, rBottom, h, 10), materials[m]);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  g.add(mesh);
  return mesh;
}

export function ball(g: T.Object3D, r: number, x: number, y: number, z: number, m: string, sx = 1, sy = 1, sz = 1) {
  const mesh = new T.Mesh(new T.IcosahedronGeometry(r, 0), materials[m]);
  mesh.position.set(x, y, z);
  mesh.scale.set(sx, sy, sz);
  mesh.castShadow = true;
  g.add(mesh);
  return mesh;
}

/** Flat canvas "screen" with fake code lines; used for monitors, frames and the laptop. */
export function label(g: T.Object3D, text: string, w: number, h: number, y: number, z: number, color = '#b9a6ff', style: {bg?: string; lines?: [string, string]} = {}): T.Mesh {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = style.bg ?? '#151322';
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = color;
  ctx.font = 'bold 29px monospace';
  ctx.fillText(text, 22, 48);
  for (let i = 0; i < 6; i++) {
    const [even, odd] = style.lines ?? ['#65b59e', '#6347a5'];
    ctx.fillStyle = i % 2 ? odd : even;
    ctx.fillRect(24, 75 + i * 24, 70 + ((i * 67) % 300), 5);
  }
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  const mesh = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({map: texture}));
  mesh.position.set(0, y, z);
  g.add(mesh);
  return mesh;
}
