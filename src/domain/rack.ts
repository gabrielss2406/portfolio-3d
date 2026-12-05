import type {ServerKey} from './types';

/** Rack unit index (0 = bottom) that represents each server; units are 0.185 m apart. */
export const RACK_SERVER_UNIT: Record<ServerKey, number> = {front: 8, back: 6, data: 4, infra: 2};

export const rackUnitY = (unit: number): number => 0.16 + unit * 0.185;

/** Local z of the LEDs on the rack front (depth / 2 + 0.04). */
export const RACK_FRONT_Z = 0.34;
