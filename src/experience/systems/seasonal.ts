import * as T from 'three';

/** Christmas decoration: a three-tier tree with a star. The only theme so far. */
export class Seasonal {
  private readonly group = new T.Group();

  constructor(scene: T.Scene) {
    scene.add(this.group);
  }

  set(on: boolean) {
    for (const child of [...this.group.children]) {
      this.group.remove(child);
      if (child instanceof T.Mesh) {
        child.geometry.dispose();
        (child.material as T.Material).dispose();
      }
    }
    if (!on) return;
    for (let i = 0; i < 3; i++) {
      const tier = new T.Mesh(
        new T.ConeGeometry(0.22 - i * 0.055, 0.35, 6),
        new T.MeshStandardMaterial({color: 0x42664a, flatShading: true}),
      );
      tier.position.set(2.15, 0.22 + i * 0.22, 1.75);
      this.group.add(tier);
    }
    const star = new T.Mesh(
      new T.OctahedronGeometry(0.075),
      new T.MeshStandardMaterial({color: 0xffd46a, emissive: 0xffc44a, emissiveIntensity: 0.6}),
    );
    star.position.set(2.15, 0.94, 1.75);
    this.group.add(star);
  }
}
