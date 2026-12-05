import {useEffect} from 'react';
import {SERVERS} from '../../domain/sections';
import type {PanelAction, ServerKey} from '../../domain/types';
import {ChevronIcon} from '../os/icons';

type Props = {active: ServerKey; onSelect: (action: PanelAction) => void};

type Server = (typeof SERVERS)[number];

/**
 * Up/down to the server above/below while the camera is on a rack unit (arrow keys do the same).
 * It wraps: above the first server the arrow jumps to the last, below the last it jumps back to the first.
 */
export function ServerArrows({active, onSelect}: Props) {
  const index = SERVERS.findIndex(s => s.key === active);
  const atTop = index === 0;
  const atEnd = index === SERVERS.length - 1;
  const prev: Server = atTop ? SERVERS[SERVERS.length - 1] : SERVERS[index - 1];
  const next: Server = atEnd ? SERVERS[0] : SERVERS[index + 1];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea, select')) return;
      const target = e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? prev : e.key === 'ArrowRight' || e.key === 'ArrowDown' ? next : undefined;
      if (target) onSelect(`server.${target.key}`);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next, onSelect]);

  const arrow = (dir: 'up' | 'down', target: Server, wrap: boolean) => {
    // A wrapping arrow points the other way: it jumps across the whole rack.
    const icon = wrap ? (dir === 'up' ? 'down' : 'up') : dir;
    const hint = wrap ? (dir === 'up' ? 'ir ao fim · ' : 'voltar ao topo · ') : '';
    const where = wrap ? (dir === 'up' ? 'Ir ao fim do rack' : 'Voltar ao topo do rack') : dir === 'up' ? 'Servidor acima' : 'Servidor abaixo';
    return (
      <button
        className={`server-arrow ${dir}`}
        onClick={() => onSelect(`server.${target.key}`)}
        aria-label={`${where}: ${target.label}`}
      >
        <ChevronIcon size={20} dir={icon} />
        <span>{`${hint}${target.host} · ${target.label}`}</span>
      </button>
    );
  };

  return (
    <>
      {arrow('up', prev, atTop)}
      {arrow('down', next, atEnd)}
    </>
  );
}
