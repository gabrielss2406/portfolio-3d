import type * as T from 'three';
import type {Asset} from '../../../domain/types';

/** Adds a box to the asset group; y defaults to bottom-aligned, material to the asset's first one. */
export type BoxFn = (w: number, h: number, d: number, x?: number, y?: number, z?: number, m?: string | T.Material) => T.Mesh;

export type BuildContext = {
  g: T.Group;
  asset: Asset;
  id: string;
  /** Layout bounding box (width X, height Y, depth Z). */
  w: number;
  h: number;
  d: number;
  b: BoxFn;
};

export type Builder = (c: BuildContext) => void;
