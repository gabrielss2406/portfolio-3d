import * as T from 'three';
import {materials} from '../../assets/materials';

/** One theme's props: a group in the scene and, optionally, a per-frame animation (t in seconds). */
export type Decor = {group: T.Group; update?: (t: number) => void};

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

/** Small flat paper squares scattered over a floor area (the rug is slightly higher than the bare floor). */
export function confetti(g: T.Object3D, count: number, seed: number, colors: string[]) {
  const random = rng(seed);
  for (let i = 0; i < count; i++) {
    const x = -2.4 + random() * 4.6;
    const z = -0.2 + random() * 2;
    const onRug = x > -0.9 && x < 1.3 && z > 0.065 && z < 1.515;
    const piece = part(g, boxGeo(0.03, 0.004, 0.018), colors[i % colors.length], x, onRug ? 0.062 : 0.045, z);
    piece.rotation.y = random() * Math.PI;
    piece.castShadow = false;
  }
}
