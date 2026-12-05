import {RACK_FRONT_Z, RACK_SERVER_UNIT, rackUnitY} from './rack';
import type {ContentAction, PanelAction, ServerKey, Vec3} from './types';

export type NavItem = {label: string; action: ContentAction; assetId: string};

export const NAV: NavItem[] = [
  {label: 'Projetos', action: 'content.projects', assetId: 'main-monitor'},
  {label: 'Experiência', action: 'content.experience', assetId: 'laptop'},
  {label: 'Stack', action: 'content.architecture', assetId: 'rack'},
  {label: 'GitHub', action: 'content.github', assetId: 'wall-display'},
  {label: 'Sobre', action: 'content.about', assetId: 'photo-frame'},
  {label: 'Formação', action: 'content.education', assetId: 'diploma'},
  {label: 'Contato', action: 'content.contact', assetId: 'business-card'},
  {label: 'Terminal', action: 'content.terminal', assetId: 'small-monitor'},
];

export const SERVERS: {key: ServerKey; label: string; host: string}[] = [
  {key: 'front', label: 'Front-end', host: 'srv-front'},
  {key: 'back', label: 'Back-end', host: 'srv-back'},
  {key: 'data', label: 'Dados', host: 'srv-data'},
  {key: 'infra', label: 'Infra', host: 'srv-infra'},
];

export type SpotIconName = 'bulb' | 'lamp' | 'palette' | 'window' | 'sound';

export type Spot = {
  key: string;
  assetId: string;
  label: string;
  alwaysLabeled: boolean;
  /** Glyph shown in the marker instead of the plain dot; used by the room's controls. */
  icon?: SpotIconName;
  /** room: visible in the overview. rack: visible only while the camera is on the rack. */
  scope: 'room' | 'rack';
  /** Overrides the asset's own interaction. */
  action?: PanelAction;
  /** Point in the asset's local space; defaults to the centre of its bounds. */
  anchor?: Vec3;
};

// Easter-egg objects are left out on purpose: finding them is part of the game.
export const SPOTS: Spot[] = [
  ...NAV.map(n => ({key: n.assetId, assetId: n.assetId, label: n.label, alwaysLabeled: true, scope: 'room' as const})),
  ...SERVERS.map(s => ({
    key: `rack-${s.key}`,
    assetId: 'rack',
    label: s.label,
    alwaysLabeled: true,
    scope: 'rack' as const,
    action: `server.${s.key}` as PanelAction,
    anchor: [0, rackUnitY(RACK_SERVER_UNIT[s.key]), RACK_FRONT_Z] as Vec3,
  })),
  {key: 'resume-folder', assetId: 'resume-folder', label: 'Currículo', alwaysLabeled: true, scope: 'room'},
  {key: 'pc', assetId: 'pc', label: 'Luz RGB', icon: 'palette', alwaysLabeled: false, scope: 'room'},
  {key: 'lamp', assetId: 'lamp', label: 'Luminária', icon: 'lamp', alwaysLabeled: false, scope: 'room'},
  {key: 'switch', assetId: 'switch', label: 'Luz', icon: 'bulb', alwaysLabeled: false, scope: 'room'},
  {key: 'window', assetId: 'window', label: 'Janela', icon: 'window', alwaysLabeled: false, scope: 'room'},
  {key: 'speaker-left', assetId: 'speaker-left', label: 'Som', icon: 'sound', alwaysLabeled: false, scope: 'room'},
];

const EXTRA_TITLES: Partial<Record<PanelAction, string>> = {
  'content.resume': 'Currículo',
};

export const panelTitle = (action: string): string =>
  NAV.find(n => n.action === action)?.label ??
  SERVERS.find(s => `server.${s.key}` === action)?.label ??
  EXTRA_TITLES[action as PanelAction] ??
  'Detalhes';
