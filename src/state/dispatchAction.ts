import type {OfficeEngine} from '../experience/core/OfficeEngine';
import {presentationOf, screenTargetOf} from '../domain/presentation';
import {SECTION_OF_ACTION, SOLO_SECTIONS, SOLO_ZOOM, type AmbientSection} from '../domain/ambient';
import {isAmbientAction, isPanelAction, type PanelAction} from '../domain/types';
import type {OfficeSettings} from './useOfficeSettings';

export type ActionContext = {
  engine: OfficeEngine | null;
  /** True in classic mode: content actions open the panel without moving a camera. */
  classic: boolean;
  openPanel: (action: PanelAction) => void;
  /** Opens the ambient panel on a section (light, time, sound). */
  openAmbient: (section: AmbientSection) => void;
  settings: OfficeSettings;
  notify: (message: string) => void;
};

const EGG_MESSAGES: Record<string, string> = {
  'egg.botafogo': 'Glorioso!',
  'egg.timeTravel': 'Viagem no tempo!',
  'egg.junimo': 'Você encontrou um Junimo!',
  'egg.gym': 'Dia de treino!',
};

/** Single dispatcher shared by 3D picking, hotspots, quick nav, terminal and classic mode. */
export function dispatchAction({engine, classic, openPanel, openAmbient, settings, notify}: ActionContext, action: string, id: string) {
  if (isAmbientAction(action)) {
    const section = SECTION_OF_ACTION[action];
    openAmbient(section);
    if (SOLO_SECTIONS.includes(section) && !classic) engine?.focus(id, SOLO_ZOOM);
    return;
  }
  if (isPanelAction(action)) {
    openPanel(action);
    // Only the drawer sits beside the object; screens and servers are centred and need no camera move.
    if (presentationOf(action).kind === 'drawer' && !screenTargetOf(action) && !classic) engine?.focus(id);
    return;
  }
  if (action === 'lighting.toggleMain') {
    settings.toggle('main');
    notify(settings.settings.main ? 'Luz apagada' : 'Luz acesa');
  } else if (action === 'lighting.toggleDesk') {
    settings.toggle('desk');
    notify(settings.settings.desk ? 'Luminária apagada' : 'Luminária acesa');
  } else if (action === 'window.toggle') {
    settings.toggle('window');
    notify(settings.settings.window ? 'Janela fechada' : 'Janela aberta');
  } else if (action === 'plants.water') {
    const planter = engine?.object('herb-planter');
    if (planter) {
      planter.scale.y = 1.15;
      setTimeout(() => (planter.scale.y = 1), 900);
    }
    notify('Plantas regadas!');
  } else if (action === 'seat.sofa' || action === 'seat.chair') {
    const seat = action === 'seat.sofa' ? 'sofa' : 'chair';
    if (engine?.sit(seat)) notify(`Sentado ${seat === 'sofa' ? 'no sofá' : 'na cadeira'} · Esc para levantar`);
  } else if (action.startsWith('egg.')) {
    settings.discover(action);
    if (action === 'egg.botafogo') settings.set({rgb: '#eeeeee'});
    if (action === 'egg.timeTravel') settings.flipTime();
    if (action === 'egg.junimo') {
      const junimo = engine?.object('junimo');
      if (junimo) {
        junimo.position.y += 0.12;
        setTimeout(() => (junimo.position.y -= 0.12), 600);
      }
    }
    if (action === 'egg.mug') {
      notify(engine?.pushMug() ? 'Derrubou! Quem vai limpar?' : 'Cuidado com a beirada...');
      return;
    }
    notify(EGG_MESSAGES[action] || 'Segredo descoberto!');
  }
}
