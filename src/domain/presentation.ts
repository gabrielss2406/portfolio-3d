import {RACK_SERVER_UNIT} from './rack';
import {NAV} from './sections';
import type {PanelAction, ServerKey} from './types';

export type ScreenVariant = 'desktop' | 'laptop' | 'terminal' | 'dashboard';

/** How a clicked object presents its content, so each part of the office feels different. */
export type Presentation =
  | {kind: 'drawer'}
  | {kind: 'screen'; variant: ScreenVariant}
  | {kind: 'rack'}
  | {kind: 'server'};

export function presentationOf(action: PanelAction): Presentation {
  switch (action) {
    case 'content.projects':
      return {kind: 'screen', variant: 'desktop'};
    case 'content.experience':
      return {kind: 'screen', variant: 'laptop'};
    case 'content.terminal':
      return {kind: 'screen', variant: 'terminal'};
    case 'content.github':
      return {kind: 'screen', variant: 'dashboard'};
    case 'content.architecture':
      return {kind: 'rack'};
    case 'server.front':
    case 'server.back':
    case 'server.data':
    case 'server.infra':
      return {kind: 'server'};
    default:
      return {kind: 'drawer'};
  }
}

/** Where the camera goes for an action: an asset, the named plane on it, and how the object reacts. */
export type ScreenTarget = {
  assetId: string;
  mesh: string;
  /** Rack unit to slide out of the rack while it is in focus. */
  pull?: number;
  /** Colour of the light the screen casts on the room. */
  glow: number;
  /** Share of the viewport the screen should fill once the camera is in; omitted means the camera default. */
  fill?: number;
  /** True when HTML content is mounted on the screen; false when the camera only zooms onto the object. */
  embed: boolean;
};

/** The main monitor runs a whole desktop, so the camera comes in closer than for the other screens. */
const MAIN_MONITOR_FILL = 0.94;

/** Drawers get a straight-on view: a close-up of the diploma, the whole shelf for Sobre (many references), the résumé sheet and the contact card from above filling the screen. */
const SHELF_ZOOM: Partial<Record<PanelAction, {assetId: string; mesh: string; fill: number}>> = {
  'content.resume': {assetId: 'resume-folder', mesh: 'screen-top', fill: 0.94},
  'content.contact': {assetId: 'business-card', mesh: 'screen-top', fill: 0.94},
  'content.education': {assetId: 'diploma', mesh: 'screen', fill: 0.3},
  'content.about': {assetId: 'shelf', mesh: 'screen-shelf', fill: 0.74},
};

const GLOW: Record<ScreenVariant, number> = {desktop: 0xa78bfa, laptop: 0xbcd0ff, terminal: 0x6ee7a0, dashboard: 0xa78bfa};

export function screenTargetOf(action: PanelAction): ScreenTarget | null {
  const presentation = presentationOf(action);
  if (presentation.kind === 'rack') return {assetId: 'rack', mesh: 'screen-rack', glow: 0xa78bfa, embed: true};
  if (presentation.kind === 'server') {
    const key = action.slice('server.'.length) as ServerKey;
    return {assetId: 'rack', mesh: `screen-${key}`, pull: RACK_SERVER_UNIT[key], glow: 0x6ee7a0, embed: true};
  }
  const item = NAV.find(n => n.action === action);
  if (presentation.kind === 'drawer') {
    const zoom = SHELF_ZOOM[action];
    return zoom ? {...zoom, glow: 0xffd9a8, embed: false} : null;
  }
  if (presentation.kind !== 'screen' || !item) return null;
  return {assetId: item.assetId, mesh: 'screen', glow: GLOW[presentation.variant], fill: action === 'content.projects' ? MAIN_MONITOR_FILL : undefined, embed: true};
}

/** Where "back" leads from an open panel: servers go back to the rack, everything else back to the room. */
export const parentOf = (action: PanelAction): PanelAction | '' => (presentationOf(action).kind === 'server' ? 'content.architecture' : '');
