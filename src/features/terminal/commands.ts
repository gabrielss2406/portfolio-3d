import {NAV, type NavItem} from '../../domain/sections';

export const TERMINAL_GREETING = 'Digite help para ver os comandos.';

export type CommandResult = {
  out: string;
  clear?: boolean;
  open?: NavItem;
  time?: 'day' | 'night';
  /** Easter-egg key to register as discovered. */
  egg?: string;
};

/** Pure command interpreter for the simulated terminal (no shell, nothing is executed). */
export function runCommand(raw: string): CommandResult {
  const c = raw.trim().toLowerCase();
  if (c === 'clear') return {out: '', clear: true};
  if (c === 'help') return {out: 'help, projects, experience, architecture, github, about, contact, clear, day, night, matrix, 404'};
  const section = NAV.find(n => n.action === `content.${c}`);
  if (section) return {out: 'Abrindo seção...', open: section};
  if (c === 'day' || c === 'night') return {out: 'Horário alterado.', time: c};
  if (c === 'matrix') return {out: 'Wake up, developer...', egg: c};
  if (c === '404') return {out: '404: segredo encontrado.', egg: c};
  return {out: 'Comando desconhecido. Use help.'};
}
