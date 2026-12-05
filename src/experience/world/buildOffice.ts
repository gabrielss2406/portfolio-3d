import * as T from 'three';
import {gsap} from 'gsap';
import layout from '../../config/office-layout.json';
import type {Vec3} from '../../domain/types';
import {makeAsset} from '../assets/factories';

export type OfficeWorld = {objects: Map<string, T.Group>; tweens: gsap.core.Tween[]};

const NO_INTRO = new Set(['base', 'floor']);

/** Instantiates every layout asset (parents before children) and plays the staggered drop-in intro. */
export function buildOffice(scene: T.Scene, reducedMotion: boolean): OfficeWorld {
  const objects = new Map<string, T.Group>();
  const tweens: gsap.core.Tween[] = [];

  for (const asset of layout.assets) {
    const g = makeAsset(asset);
    g.position.set(...(asset.position as Vec3));
    g.rotation.y = T.MathUtils.degToRad(asset.rotationYDegrees);
    g.userData = {id: asset.id, interaction: asset.interaction, name: asset.name};
    objects.set(asset.id, g);
  }

  for (const asset of layout.assets) {
    const g = objects.get(asset.id)!;
    (asset.parent ? objects.get(asset.parent)! : scene).add(g);
    const animates = !asset.parent && g.children.length > 0 && !NO_INTRO.has(asset.id) && !reducedMotion;
    if (!animates) continue;
    const y = g.position.y;
    g.position.y = y + 0.5;
    tweens.push(gsap.to(g.position, {y, duration: 0.65, delay: Math.min(tweens.length * 0.028, 0.9), ease: 'power2.out'}));
  }
  return {objects, tweens};
}
