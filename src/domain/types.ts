import layout from '../config/office-layout.json';

export type Asset = (typeof layout.assets)[number];
export type Vec3 = [number, number, number];

export type ContentAction =
  | 'content.projects'
  | 'content.experience'
  | 'content.architecture'
  | 'content.github'
  | 'content.about'
  | 'content.education'
  | 'content.contact'
  | 'content.terminal'
  | 'content.resume';

export type ServerKey = 'front' | 'back' | 'data' | 'infra';
export type ServerAction = `server.${ServerKey}`;

/** Content that opens as a drawer, computer screen or rack server. */
export type PanelAction = ContentAction | ServerAction;

/** Objects in the room that open the ambient panel on the matching section. */
export type AmbientAction = 'lighting.rgbControls' | 'audio.controls' | 'environment.controls';

/** Holiday decoration themes. */
export type Theme = 'natal' | 'carnaval' | 'pascoa' | 'aniversario' | 'halloween' | 'junina' | 'reveillon' | 'programador';

/** 'auto' picks the theme by date (7 days either side of the holiday), 'off' shows none, or a theme is forced. */
export type SeasonSetting = 'auto' | 'off' | Theme;

/** Everything the 3D scene needs to mirror from the ambient controls. */
export type SceneSettings = {
  main: boolean;
  /** 0–1 */
  mainLevel: number;
  /** 0 = warm … 1 = cool light colour of the main light. */
  warmth: number;
  desk: boolean;
  /** 0–1 */
  deskLevel: number;
  rgb: string;
  /** 0–1 */
  rgbLevel: number;
  /** Hour of day, 0–24; null follows the visitor's clock. */
  hour: number | null;
  rain: boolean;
  season: SeasonSetting;
  /** Window open: outside light comes in. Closed: the shade is down and the sun stops lighting the room. */
  window: boolean;
};

// Note: scripts/validate-layout.mjs keeps its own copy of the action list (Node cannot import TS here).
export const isPanelAction = (a: string): a is PanelAction => a.startsWith('content.') || a.startsWith('server.');

export const isAmbientAction = (a: string): a is AmbientAction =>
  a === 'lighting.rgbControls' || a === 'audio.controls' || a === 'environment.controls';
