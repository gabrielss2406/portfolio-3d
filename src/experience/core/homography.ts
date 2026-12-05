export type Point = {x: number; y: number};

/**
 * CSS matrix3d() that maps a w×h element (origin top-left) onto the quad p0..p3
 * (top-left, top-right, bottom-right, bottom-left, in pixels). Square-to-quad projective mapping.
 */
export function quadMatrix3d(w: number, h: number, [p0, p1, p2, p3]: Point[]): string {
  const dx1 = p1.x - p2.x;
  const dx2 = p3.x - p2.x;
  const dx3 = p0.x - p1.x + p2.x - p3.x;
  const dy1 = p1.y - p2.y;
  const dy2 = p3.y - p2.y;
  const dy3 = p0.y - p1.y + p2.y - p3.y;

  let g = 0;
  let k = 0;
  if (dx3 !== 0 || dy3 !== 0) {
    const det = dx1 * dy2 - dy1 * dx2;
    g = (dx3 * dy2 - dy3 * dx2) / det;
    k = (dx1 * dy3 - dy1 * dx3) / det;
  }
  const a = p1.x - p0.x + g * p1.x;
  const b = p3.x - p0.x + k * p3.x;
  const d = p1.y - p0.y + g * p1.y;
  const e = p3.y - p0.y + k * p3.y;

  const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, p0.x, p0.y, 0, 1];
  return `matrix3d(${m.join(',')})`;
}
