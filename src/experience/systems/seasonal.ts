import * as T from 'three';
import type {Theme} from '../../domain/types';
import {materials} from '../assets/materials';
import {prefersReducedMotion} from '../core/motion';
import {aniversario} from './themes/aniversario';
import {carnaval} from './themes/carnaval';
import {halloween} from './themes/halloween';
import {natal} from './themes/natal';
import {pascoa} from './themes/pascoa';
import {junina} from './themes/junina';
import {programador} from './themes/programador';
import {reveillon} from './themes/reveillon';
import type {Decor} from './themes/parts';

const BUILDERS: Record<Theme, () => Decor> = {natal, carnaval, pascoa, aniversario, halloween, junina, reveillon, programador};

/** Decoration for the active holiday theme (see `domain/ambient.ts` for when each one is on). Only one theme at a time. */
export class Seasonal {
  private readonly group = new T.Group();
  private theme: Theme | null = null;
  private decor?: Decor;
  private animate = true;

  constructor(scene: T.Scene) {
    scene.add(this.group);
  }

  set(theme: Theme | null) {
    if (theme === this.theme) return;
    this.theme = theme;
    this.clear();
    if (!theme) return;
    this.animate = !prefersReducedMotion();
    this.decor = BUILDERS[theme]();
    this.group.add(this.decor.group, ...(this.decor.lights ?? []));
  }

  /** Per-frame animation (lights twinkling, balloons bobbing); static with reduced motion. */
  update(seconds: number) {
    if (this.animate) this.decor?.update?.(seconds);
  }

  /** Frees what the theme created. The shared layout materials stay: other objects and later themes use them. */
  private clear() {
    const shared = new Set<T.Material>(Object.values(materials));
    this.decor?.group.traverse(o => {
      if (!(o instanceof T.Mesh)) return;
      o.geometry.dispose();
      if (shared.has(o.material)) return;
      o.material.map?.dispose();
      o.material.dispose();
    });
    this.group.clear();
    this.decor = undefined;
  }
}
