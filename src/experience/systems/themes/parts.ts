import * as T from 'three';
import layout from '../../../config/office-layout.json';
import {materials} from '../../assets/materials';

/** One theme's props: a group in the scene, optionally a per-frame animation (t in seconds) and a few real lights (1-2). */
export type Decor = {group: T.Group; update?: (t: number) => void; lights?: T.Light[]};

/** A short-range point light placed with the props it lights. */
export function glow(color: number, intensity: number, distance: number, x: number, y: number, z: number): T.PointLight {
  const light = new T.PointLight(color, intensity, distance, 2);
  light.position.set(x, y, z);
  return light;
}

type Mat = string | T.Material;
const resolve = (m: Mat): T.Material => (typeof m === 'string' ? materials[m] ?? materials.black : m);

export function part(g: T.Object3D, geometry: T.BufferGeometry, m: Mat, x = 0, y = 0, z = 0): T.Mesh {
  const mesh = new T.Mesh(geometry, resolve(m));
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  g.add(mesh);
  return mesh;
}

export const ballGeo = (r: number) => new T.IcosahedronGeometry(r, 1);
export const boxGeo = (w: number, h: number, d: number) => new T.BoxGeometry(w, h, d);

/** Deterministic pseudo-random numbers, so a theme looks the same every time it is built. */
export function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function egg(g: T.Object3D, x: number, y: number, z: number, m: Mat, r = 0.035) {
  const e = part(g, ballGeo(r), m, x, y, z);
  e.scale.set(1, 1.3, 1);
  return e;
}

/** A thin straight bar between two points (strings, web threads). */
export function line(g: T.Object3D, a: T.Vector3, b: T.Vector3, m: Mat, width = 0.006) {
  const dir = b.clone().sub(a);
  const bar = part(g, boxGeo(dir.length(), width, width), m, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  bar.quaternion.setFromUnitVectors(new T.Vector3(1, 0, 0), dir.normalize());
  bar.castShadow = false;
  return bar;
}

/** A cluster of balloons standing on the floor at (x, z); returns the animation that makes them bob. */
export function balloons(g: T.Object3D, x: number, z: number, colors: string[]): (t: number) => void {
  const floating: {mesh: T.Mesh; base: number}[] = [];
  colors.forEach((color, i) => {
    const angle = (i / colors.length) * Math.PI * 2;
    const bx = x + Math.cos(angle) * 0.13;
    const bz = z + Math.sin(angle) * 0.13;
    const height = 1.15 + (i % 3) * 0.16;
    const mesh = part(g, ballGeo(0.1), color, bx, height, bz);
    mesh.scale.set(1, 1.25, 1);
    line(g, new T.Vector3(bx, 0.05, bz), new T.Vector3(bx, height - 0.12, bz), 'paper', 0.004).castShadow = false;
    floating.push({mesh, base: height});
  });
  return t => floating.forEach(({mesh, base}, i) => (mesh.position.y = base + Math.sin(t * 1.1 + i * 1.7) * 0.025));
}

const FOOTPRINT_IDS = ['shelf', 'desk', 'chair', 'rack', 'pc', 'sofa', 'coffee-table', 'plant-front', 'plant-window', 'mat', 'dumbbell-1', 'dumbbell-2', 'bottle'];
const MARGIN = 0.1;
/** Floor boxes taken by furniture (from the layout, rotation ignored, so a few turn out generous). */
const OBSTACLES = layout.assets
  .filter(a => FOOTPRINT_IDS.includes(a.id))
  .map(a => {
    const reach = Math.max(a.dimensions[0], a.dimensions[2]) / 2 + MARGIN;
    return {x0: a.position[0] - reach, x1: a.position[0] + reach, z0: a.position[2] - reach, z1: a.position[2] + reach};
  });

/** True when (x, z) is bare floor or rug inside the room, clear of furniture. */
export const isFreeFloor = (x: number, z: number) => x > -2.55 && x < 2.45 && z > -2.0 && z < 1.95 && !OBSTACLES.some(o => x > o.x0 && x < o.x1 && z > o.z0 && z < o.z1);

/** Small flat paper squares scattered over bare floor (the rug is slightly higher than the floor), as one instanced mesh. */
export function confetti(g: T.Object3D, count: number, seed: number, colors: string[]) {
  const random = rng(seed);
  const paper = new T.InstancedMesh(boxGeo(0.03, 0.004, 0.018), new T.MeshStandardMaterial({color: 0xffffff, roughness: 0.7}), count);
  paper.raycast = () => {};
  const matrix = new T.Matrix4();
  const turn = new T.Quaternion();
  for (let i = 0; i < count; i++) {
    let x = 0;
    let z = 0;
    for (let tries = 0; tries < 40; tries++) {
      x = -2.5 + random() * 4.9;
      z = -1.95 + random() * 3.85;
      if (isFreeFloor(x, z)) break;
    }
    const onRug = x > -0.9 && x < 1.3 && z > 0.065 && z < 1.515;
    turn.setFromAxisAngle(new T.Vector3(0, 1, 0), random() * Math.PI);
    paper.setMatrixAt(i, matrix.compose(new T.Vector3(x, onRug ? 0.062 : 0.045, z), turn, new T.Vector3(1, 1, 1)));
    paper.setColorAt(i, new T.Color(materials[colors[i % colors.length]].color));
  }
  g.add(paper);
}

/** A thin triangular pennant hanging from (x, y, z), its tip down. */
export function pennant(g: T.Object3D, x: number, y: number, z: number, m: Mat, size = 0.07): T.Mesh {
  const flag = part(g, new T.ConeGeometry(size, size * 1.7, 3), m, x, y - size * 0.85, z);
  flag.rotation.z = Math.PI;
  flag.scale.z = 0.12;
  flag.castShadow = false;
  return flag;
}

/** Bunting: a sagging string from a to b with `count` pennants in the given materials. */
export function bunting(g: T.Object3D, a: T.Vector3, b: T.Vector3, colors: string[], count: number, sag = 0.12, size = 0.07) {
  const point = (t: number) => a.clone().lerp(b, t).setY(a.y + (b.y - a.y) * t - Math.sin(t * Math.PI) * sag);
  const steps = count * 2;
  for (let k = 0; k < steps; k++) line(g, point(k / steps), point((k + 1) / steps), 'paper', 0.006).castShadow = false;
  for (let k = 0; k < count; k++) {
    const p = point((k + 0.5) / count);
    pennant(g, p.x, p.y, p.z, colors[k % colors.length], size);
  }
}

/** A zig-zag streamer across the top of the back wall (z = -2.1), with ribbons hanging down from it. Returns the ribbons for swaying. */
export function streamer(g: T.Object3D, colors: string[], seed: number): T.Mesh[] {
  const random = rng(seed);
  const ribbons: T.Mesh[] = [];
  for (let k = 0; k < 19; k++) {
    const piece = part(g, boxGeo(0.3, 0.035, 0.008), colors[k % colors.length], -2.5 + k * 0.28, 2.66 - (k % 2) * 0.1, -2.1);
    piece.rotation.z = k % 2 ? 0.34 : -0.34;
    piece.castShadow = false;
  }
  for (let k = 0; k < 9; k++) {
    const length = 0.3 + random() * 0.3;
    const ribbon = part(g, boxGeo(0.03, length, 0.006), colors[k % colors.length], -2.2 + k * 0.52, 2.6, -2.09);
    // the pivot is the top end: the ribbon hangs down from the streamer
    ribbon.geometry.translate(0, -length / 2, 0);
    ribbon.castShadow = false;
    ribbons.push(ribbon);
  }
  return ribbons;
}

const BANNER_SLOT = 60;
/** Pennants spelling `text` on a transparent canvas; returns the banner plane (0.14 m per letter) ready to place on a wall. */
export function pennantBanner(text: string, flagColors: string[], textColor = '#1b1822'): T.Mesh {
  const canvas = document.createElement('canvas');
  canvas.width = BANNER_SLOT * text.length;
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
  [...text].forEach((letter, i) => {
    if (letter === ' ') return;
    const x = i * BANNER_SLOT;
    ctx.fillStyle = flagColors[i % flagColors.length];
    ctx.beginPath();
    ctx.moveTo(x + 4, 16);
    ctx.lineTo(x + BANNER_SLOT - 4, 16);
    ctx.lineTo(x + BANNER_SLOT / 2, 132);
    ctx.fill();
    ctx.fillStyle = textColor;
    ctx.fillText(letter, x + BANNER_SLOT / 2, 66);
  });
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  const banner = new T.Mesh(
    new T.PlaneGeometry(0.14 * text.length, (0.14 * text.length * canvas.height) / canvas.width),
    new T.MeshBasicMaterial({map: texture, transparent: true, alphaTest: 0.05, side: T.DoubleSide}),
  );
  banner.raycast = () => {};
  return banner;
}

/** Flat card with canvas drawing, for banners, notes and webs. `draw` gets a 2d context of width x height pixels. */
export function canvasPlane(w: number, h: number, px: number, draw: (ctx: CanvasRenderingContext2D, width: number, height: number) => void, doubleSided = true): T.Mesh {
  const canvas = document.createElement('canvas');
  canvas.width = px;
  canvas.height = Math.round((px * h) / w);
  draw(canvas.getContext('2d')!, canvas.width, canvas.height);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  const plane = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({map: texture, transparent: true, alphaTest: 0.05, side: doubleSided ? T.DoubleSide : T.FrontSide}));
  plane.raycast = () => {};
  return plane;
}
