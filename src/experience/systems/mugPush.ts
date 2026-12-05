import * as T from 'three';
import {gsap} from 'gsap';
import {materials} from '../assets/materials';
import {prefersReducedMotion} from '../core/motion';

/** Coffee-table local X: the +X edge is at 0.45, so the mug stops just short of it, then creeps closer while wobbling. */
const EDGE_X = 0.4;
const WOBBLE_X = 0.43;
const LYING_Y = 0.043;
const LANDING_X = 0.62;

/** Easter egg: 1st click slides the coffee-table mug next to the edge, 2nd wobbles it, 3rd drops it on the rug and spills. */
export class MugPush {
  private clicks = 0;

  constructor(private readonly mug: T.Object3D, private readonly tweens: gsap.core.Tween[]) {
    // Tilt (z) is applied after the spin (y), so the handle ends up on top of the lying mug.
    mug.rotation.order = 'ZYX';
  }

  /** Advances one step. Returns true once the mug is on the floor. */
  push(): boolean {
    const n = this.clicks;
    if (n > 2) return true;
    this.clicks++;
    const quick = prefersReducedMotion();
    const to = (target: object, vars: gsap.TweenVars) => this.tweens.push(gsap.to(target, {...vars, duration: quick ? 0 : vars.duration}));

    if (n === 0) {
      to(this.mug.position, {x: EDGE_X, duration: 0.5, ease: 'power2.out'});
      return false;
    }
    if (n === 1) {
      to(this.mug.position, {x: WOBBLE_X, duration: 0.9, ease: 'power1.inOut'});
      to(this.mug.rotation, {keyframes: [{z: -0.3}, {z: 0.08}, {z: -0.22}, {z: 0}], duration: 0.9, ease: 'power1.inOut'});
      return false;
    }

    to(this.mug.position, {x: LANDING_X, y: LYING_Y, duration: 0.7, ease: 'bounce.out'});
    to(this.mug.rotation, {z: -Math.PI / 2, y: Math.PI, duration: 0.5, ease: 'power1.in'});
    const spill = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 0.003, 14), materials.coffee);
    spill.position.set(LANDING_X + 0.12, 0.004, this.mug.position.z);
    spill.scale.set(0, 1, 0);
    this.mug.parent?.add(spill);
    to(spill.scale, {x: 1, z: 0.7, duration: 0.6, delay: quick ? 0 : 0.45, ease: 'power2.out'});
    return true;
  }
}
