import type {AmbientAction, SceneSettings} from './types';

export type AmbientSection = 'scenes' | 'light' | 'time' | 'sound' | 'rgb';

/** Sections that open as their own small control, with the camera zoomed onto the object, instead of the full panel. */
export const SOLO_SECTIONS: AmbientSection[] = ['sound', 'rgb'];
export const SOLO_ZOOM = 3.4;

/** Which section of the ambient panel each object in the room opens. */
export const SECTION_OF_ACTION: Record<AmbientAction, AmbientSection> = {
  'lighting.rgbControls': 'rgb',
  'environment.controls': 'time',
  'audio.controls': 'sound',
};

export const HOUR_DAY = 13;
export const HOUR_NIGHT = 23;

export const DEFAULT_SETTINGS: SceneSettings = {
  main: true,
  mainLevel: 1,
  warmth: 0,
  desk: true,
  deskLevel: 1,
  rgb: '#7c3aed',
  rgbLevel: 1,
  hour: null,
  rain: false,
  season: false,
  window: true,
};

export type Scene = {id: string; label: string; settings: Partial<SceneSettings>};

/** One-click moods: each applies on top of the current settings. */
export const SCENES: Scene[] = [
  {id: 'day', label: 'Dia', settings: {hour: HOUR_DAY, window: true, main: true, mainLevel: 0.45, warmth: 0.5, desk: false, rgbLevel: 0.6}},
  {id: 'night', label: 'Noite', settings: {hour: HOUR_NIGHT, window: true, main: true, mainLevel: 1, warmth: 0, desk: true, deskLevel: 1, rgbLevel: 1}},
  {id: 'focus', label: 'Foco', settings: {window: false, main: false, desk: true, deskLevel: 1, rgbLevel: 0.25, rain: false}},
  {id: 'cinema', label: 'Cinema', settings: {hour: HOUR_NIGHT, window: false, main: false, desk: false, rgbLevel: 1}},
];

export const isDay = (hour: number | null): boolean => {
  const h = hour ?? new Date().getHours();
  return h >= 6 && h < 18;
};

/** "18:30" for 18.5. */
export const formatHour = (hour: number): string => {
  const total = Math.round(hour * 60) % (24 * 60);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
};

const clamp = (n: unknown, min: number, max: number, fallback: number) =>
  typeof n === 'number' && Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;

/** Defensive parse of stored settings: unknown or out-of-range values fall back to the defaults. */
export function normalizeSettings(raw: unknown): SceneSettings {
  const r = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>;
  const d = DEFAULT_SETTINGS;
  const bool = (v: unknown, fallback: boolean) => (typeof v === 'boolean' ? v : fallback);
  return {
    main: bool(r.main, d.main),
    mainLevel: clamp(r.mainLevel, 0, 1, d.mainLevel),
    warmth: clamp(r.warmth, 0, 1, d.warmth),
    desk: bool(r.desk, d.desk),
    deskLevel: clamp(r.deskLevel, 0, 1, d.deskLevel),
    rgb: typeof r.rgb === 'string' && /^#[0-9a-f]{6}$/i.test(r.rgb) ? r.rgb : d.rgb,
    rgbLevel: clamp(r.rgbLevel, 0, 1, d.rgbLevel),
    hour: typeof r.hour === 'number' ? clamp(r.hour, 0, 24, 0) : d.hour,
    rain: bool(r.rain, d.rain),
    season: bool(r.season, d.season),
    window: bool(r.window, d.window),
  };
}
