import * as T from 'three';
import layout from '../../config/office-layout.json';

/** Shared flat-shaded materials, built from the layout JSON (single source of truth). */
export const materials: Record<string, T.MeshStandardMaterial> = {};
for (const [key, opts] of Object.entries(layout.materials)) {
  materials[key] = new T.MeshStandardMaterial({...opts, flatShading: true});
}

/** Mutable emissive material shared by every RGB-lit part; recoloured through setRGB. */
export const rgb = new T.MeshStandardMaterial({color: 0x7c3aed, emissive: 0x7c3aed, emissiveIntensity: 1.8});

const RGB_INTENSITY = 1.8;

export const setRgbLevel = (level: number) => {
  rgb.emissiveIntensity = RGB_INTENSITY * level;
};

export const setRgbColor = (color: string) => {
  rgb.color.set(color);
  rgb.emissive.set(color);
};
