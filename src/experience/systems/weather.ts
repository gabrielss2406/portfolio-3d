import * as T from 'three';

const DROPS = 140;
// The window opening (asset `window`, on the right wall, facing -X). Drops live in the glass slab, in front of the sky plane (x 2.735) and the skyline.
const X_MIN = 2.696;
const X_SPAN = 0.01;
const Z_RANGE = 0.78;
const Z_CENTER = 0.02;
const BOTTOM_Y = 1.09;
const TOP_Y = 2.36;
const STREAK = 0.06;

/** Simulated rain seen through the window: short streaks that fall at different speeds and recycle. */
export class Rain {
  private readonly lines: T.LineSegments;
  private readonly speeds = new Float32Array(DROPS);

  constructor(scene: T.Scene) {
    const positions = new Float32Array(DROPS * 6);
    for (let i = 0; i < DROPS; i++) {
      const x = X_MIN + Math.random() * X_SPAN;
      const y = BOTTOM_Y + Math.random() * (TOP_Y - BOTTOM_Y);
      const z = Z_CENTER + (Math.random() * 2 - 1) * Z_RANGE;
      positions.set([x, y, z, x, y - STREAK, z + 0.012], i * 6);
      this.speeds[i] = 0.007 + Math.random() * 0.009;
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.BufferAttribute(positions, 3));
    this.lines = new T.LineSegments(geometry, new T.LineBasicMaterial({color: 0xcfe0ff, transparent: true, opacity: 0.6}));
    this.lines.frustumCulled = false;
    this.lines.visible = false;
    scene.add(this.lines);
  }

  setActive(on: boolean) {
    this.lines.visible = on;
  }

  update() {
    if (!this.lines.visible) return;
    const position = this.lines.geometry.attributes.position;
    for (let i = 0; i < DROPS; i++) {
      const top = position.getY(i * 2) - this.speeds[i];
      const drop = top - STREAK < BOTTOM_Y ? TOP_Y : top;
      position.setY(i * 2, drop);
      position.setY(i * 2 + 1, drop - STREAK);
    }
    position.needsUpdate = true;
  }
}
