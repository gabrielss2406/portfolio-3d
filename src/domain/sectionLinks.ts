import type {PanelAction} from './types';

/** Public fragments stay stable even when labels or scene objects change. */
export const SECTION_LINKS = {
  projetos: 'content.projects',
  experiencia: 'content.experience',
  stack: 'content.architecture',
  github: 'content.github',
  sobre: 'content.about',
  formacao: 'content.education',
  contato: 'content.contact',
  curriculo: 'content.resume',
  terminal: 'content.terminal',
} as const satisfies Record<string, PanelAction>;

export function actionFromHash(hash: string): PanelAction | null {
  let section: string;
  try {
    section = decodeURIComponent(hash.replace(/^#/, '')).normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').toLowerCase();
  } catch {
    return null;
  }
  return Object.hasOwn(SECTION_LINKS, section) ? SECTION_LINKS[section as keyof typeof SECTION_LINKS] : null;
}
