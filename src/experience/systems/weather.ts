import * as T from 'three';

const DROPS = 180;
const FLOOR_Y = 1;
const TOP_Y = 2.6;

/** Simulated rain outside the window: a point cloud that falls and recycles. */
export class Rain {
  private readonly points: T.Points;

  constructor(scene: T.Scene) {
    const positions = new Float32Array(DROPS * 3);
    for (let i = 0; i < DROPS; i++) {
      positions[i * 3] = 2.84 + Math.random() * 0.3;
      positions[i * 3 + 1] = 1 + Math.random() * 1.6;
      positions[i * 3 + 2] = -0.8 + Math.random() * 1.6;
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.BufferAttribute(positions, 3));
    this.points = new T.Points(geometry, new T.PointsMaterial({color: 0xb5c9ff, size: 0.025, transparent: true, opacity: 0.7}));
    this.points.visible = false;
    scene.add(this.points);
  }

  setActive(on: boolean) {
    this.points.visible = on;
  }

  update() {
    if (!this.points.visible) return;
    const position = this.points.geometry.attributes.position;
    for (let i = 0; i < position.count; i++) {
      const y = position.getY(i) - 0.025;
      position.setY(i, y < FLOOR_Y ? TOP_Y : y);
    }
    position.needsUpdate = true;
  }
}
