import type {AmbientAction, SceneSettings, SeasonSetting, Theme} from './types';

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
  season: 'auto',
  window: true,
};

export type Scene = {id: string; label: string; hint: string; settings: Partial<SceneSettings>};

/** One-click moods: each applies on top of the current settings. */
export const SCENES: Scene[] = [
  {id: 'day', label: 'Dia', hint: 'Janela aberta, luz suave', settings: {hour: HOUR_DAY, window: true, main: true, mainLevel: 0.45, warmth: 0.5, desk: false, rgbLevel: 0.6}},
  {id: 'night', label: 'Noite', hint: 'Luminária e RGB acesos', settings: {hour: HOUR_NIGHT, window: true, main: true, mainLevel: 1, warmth: 0, desk: true, deskLevel: 1, rgbLevel: 1}},
  {id: 'focus', label: 'Foco', hint: 'Só a luminária', settings: {window: false, main: false, desk: true, deskLevel: 1, rgbLevel: 0.25, rain: false}},
  {id: 'cinema', label: 'Cinema', hint: 'Luzes apagadas, só o RGB', settings: {hour: HOUR_NIGHT, window: false, main: false, desk: false, rgbLevel: 1}},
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

/** Order matters on a tie: the first theme wins when two holidays are equally close (the birthday beats Festa Junina, Natal beats Réveillon on 28/12). */
export const THEMES: {id: Theme; label: string}[] = [
  {id: 'aniversario', label: 'Aniversário'},
  {id: 'natal', label: 'Natal'},
  {id: 'reveillon', label: 'Réveillon'},
  {id: 'carnaval', label: 'Carnaval'},
  {id: 'pascoa', label: 'Páscoa'},
  {id: 'junina', label: 'Festa Junina'},
  {id: 'halloween', label: 'Halloween'},
  {id: 'programador', label: 'Dia do Programador'},
];

/** Decorations go up this many days before a holiday and stay this many days after it. */
export const THEME_WINDOW_DAYS = 7;

const DAY_MS = 86_400_000;
// Whole days since the epoch for a calendar date, ignoring time zones and daylight saving.
const dayNumber = (year: number, month: number, day: number) => Math.round(Date.UTC(year, month, day) / DAY_MS);

/** Easter Sunday (Meeus/Jones/Butcher algorithm); month is 0-based. */
export function easterDate(year: number): {month: number; day: number} {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  return {month: month - 1, day: ((h + l - 7 * m + 114) % 31) + 1};
}

/** Day number of a theme's holiday in `year`, or null when it has none (no valid birthday given). Carnaval is the Tuesday, 47 days before Easter. */
function holiday(theme: Theme, year: number, birthday?: string): number | null {
  switch (theme) {
    case 'natal':
      return dayNumber(year, 11, 25);
    case 'halloween':
      return dayNumber(year, 9, 31);
    case 'reveillon':
      return dayNumber(year, 11, 31);
    case 'junina':
      return dayNumber(year, 5, 24);
    // The 256th day of the year: 13 September, or 12 September in leap years.
    case 'programador':
      return dayNumber(year, 0, 256);
    case 'pascoa': {
      const {month, day} = easterDate(year);
      return dayNumber(year, month, day);
    }
    case 'carnaval': {
      const {month, day} = easterDate(year);
      return dayNumber(year, month, day) - 47;
    }
    case 'aniversario': {
      const match = /^(\d{2})-(\d{2})$/.exec(birthday ?? '');
      const [month, day] = match ? [+match[1], +match[2]] : [0, 0];
      // A real calendar day (29 February counts; 30 February and 31 April do not).
      const probe = new Date(Date.UTC(2000, month - 1, day));
      return month >= 1 && probe.getUTCMonth() === month - 1 && probe.getUTCDate() === day ? dayNumber(year, month - 1, day) : null;
    }
  }
}

/** The theme whose holiday is within THEME_WINDOW_DAYS of `date` (the closest one if two overlap); `birthday` is "MM-DD". */
export function themeOn(date: Date, birthday?: string): Theme | null {
  const today = dayNumber(date.getFullYear(), date.getMonth(), date.getDate());
  let best: Theme | null = null;
  let bestGap = THEME_WINDOW_DAYS + 1;
  for (const {id} of THEMES) {
    // The window around Christmas crosses the new year, so the neighbouring years' holidays count too.
    for (const year of [date.getFullYear() - 1, date.getFullYear(), date.getFullYear() + 1]) {
      const day = holiday(id, year, birthday);
      if (day !== null && Math.abs(today - day) < bestGap) {
        best = id;
        bestGap = Math.abs(today - day);
      }
    }
  }
  return best;
}

/** What to show for the setting: the theme chosen by hand, the one for today's date, or nothing. */
export const resolveTheme = (season: SeasonSetting, date: Date, birthday?: string): Theme | null =>
  season === 'auto' ? themeOn(date, birthday) : season === 'off' ? null : season;

/** Old saves stored a boolean here; both of its values mean "decide by date" now. */
const normalizeSeason = (v: unknown): SeasonSetting =>
  v === 'off' || THEMES.some(t => t.id === v) ? (v as SeasonSetting) : 'auto';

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
    season: normalizeSeason(r.season),
    window: bool(r.window, d.window),
  };
}
