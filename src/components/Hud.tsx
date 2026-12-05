import {NAV} from '../domain/sections';
import type {NavItem} from '../domain/sections';
import {BackIcon} from './icons';

export function QuickNav({onSelect}: {onSelect: (item: NavItem) => void}) {
  return (
    <nav aria-label="Navegação rápida">
      {NAV.map(item => (
        <button key={item.action} onClick={() => onSelect(item)}>
          {item.label}
        </button>
      ))}
    </nav>
  );
}

export function Footer({eggs}: {eggs: number}) {
  return <footer>{eggs} {eggs === 1 ? 'segredo encontrado' : 'segredos encontrados'}</footer>;
}

/** Always-visible way out while the camera is zoomed into an object; Esc does the same. */
export function BackButton({label, onClick}: {label: string; onClick: () => void}) {
  return (
    <button className="back" onClick={onClick}>
      <span className="back-icon">
        <BackIcon />
      </span>
      {label}
      <kbd>Esc</kbd>
    </button>
  );
}
