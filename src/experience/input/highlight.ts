import * as T from 'three';
import {rgb} from '../assets/materials';

/** Hover glow: swaps each mesh of the target asset to a cloned, purple-emissive material (materials are shared). */
export class Highlighter {
  private lit: T.Mesh[] = [];

  set(target: T.Object3D | null) {
    this.clear();
    if (!target) return;
    const walk = (node: T.Object3D) => {
      // Child assets (e.g. the router on the rack) keep their own look.
      if (node !== target && node.userData.id) return;
      if (node instanceof T.Mesh && node.material instanceof T.MeshStandardMaterial && node.material !== rgb && !node.material.transparent) {
        node.userData.original = node.material;
        const glow = node.material.clone();
        glow.emissive.set(0x7c3aed);
        glow.emissiveIntensity = 0.5;
        node.material = glow;
        this.lit.push(node);
      }
      node.children.forEach(walk);
    };
    walk(target);
  }

  clear() {
    for (const mesh of this.lit) {
      (mesh.material as T.Material).dispose();
      mesh.material = mesh.userData.original;
    }
    this.lit = [];
  }
}
