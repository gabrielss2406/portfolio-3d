import * as T from 'three';
import {box} from '../primitives';
import type {Asset} from '../../../domain/types';
import type {BoxFn, Builder} from './types';
import {base, deskLed, floor, rightWall} from './structure';
import {chair, shelf, sofa, table} from './furniture';
import {keyboard, lamp, laptop, monitor, pc, rack, speaker} from './tech';
import {blinds, herbPlanter, plant, windowFrame} from './nature';
import {basil, cactus, fern, mint, peperomia, rosemary, snakePlant, treePlant, zzPlant} from './plants';
import {books, chicken, clock, cylinderProp, dumbbell, frame, hourglass, junimo, lightSwitch, resumeFolder, timeDevice, businessCard, yogaMat, wateringCan} from './props';

/** Builders looked up by exact asset id. */
const byId: Record<string, Builder> = {
  base,
  floor,
  'right-wall': rightWall,
  'desk-led': deskLed,
  desk: table,
  'coffee-table': table,
  shelf,
  chair,
  sofa,
  'main-monitor': monitor,
  'small-monitor': monitor,
  'wall-display': monitor,
  laptop,
  rack,
  pc,
  keyboard,
  lamp,
  window: windowFrame,
  blinds,
  'herb-planter': herbPlanter,
  'plant-window': treePlant,
  'plant-front': snakePlant,
  'plant-shelf': zzPlant,
  'plant-rack': peperomia,
  'shelf-pot': cactus,
  'table-plant': fern,
  'herb-1': basil,
  'herb-2': rosemary,
  'herb-3': mint,
  mug: cylinderProp,
  'coffee-mug': cylinderProp,
  'resume-folder': resumeFolder,
  'business-card': businessCard,
  bottle: cylinderProp,
  mat: yogaMat,
  'watering-can': wateringCan,
  junimo,
  chicken,
  diploma: frame,
  switch: lightSwitch,
  clock,
  hourglass,
  'time-device': timeDevice,
};

/** Fallback for families of ids, checked in order after the exact lookup. */
const byPattern: [(id: string) => boolean, Builder][] = [
  [id => id.includes('plant') || id.startsWith('herb-'), plant],
  [id => id.includes('dumbbell'), dumbbell],
  [id => id.includes('books'), books],
  [id => id.includes('frame'), frame],
  [id => id.startsWith('speaker'), speaker],
];

/** Builds the procedural group for one layout asset; ids without a builder become a plain bounding box. */
export function makeAsset(asset: Asset): T.Group {
  const g = new T.Group();
  g.name = asset.id;
  const [w, h, d] = asset.dimensions;
  const defaultMaterial = asset.materials[0] || 'black';
  const b: BoxFn = (W, H, D, x = 0, y = H / 2, z = 0, m = defaultMaterial) => box(g, W, H, D, x, y, z, m);

  const build = byId[asset.id] ?? byPattern.find(([match]) => match(asset.id))?.[1];
  if (build) build({g, asset, id: asset.id, w, h, d, b});
  else if (h > 0 && w > 0 && d > 0) b(w, h, d);
  return g;
}
