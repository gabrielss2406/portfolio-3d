import type {RefObject} from 'react';
import {SPOTS, type Spot} from '../domain/sections';
import {SPOT_ICONS} from './icons';

type Props = {
  layerRef: RefObject<HTMLDivElement | null>;
  hidden: boolean;
  /** Which markers are live: the room overview or the zoomed-in rack. */
  scope: Spot['scope'];
  onSelect: (spot: Spot) => void;
  onGlow: (assetId: string | null) => void;
};

/** Pulsing markers over interactive objects. The engine positions each button every frame (data-id, data-anchor). */
export function Hotspots({layerRef, hidden, scope, onSelect, onGlow}: Props) {
  return (
    <div className="spots" ref={layerRef} data-hidden={hidden ? '' : undefined}>
      {SPOTS.map(s => (
        <button
          key={s.key}
          hidden={s.scope !== scope}
          data-id={s.assetId}
          data-anchor={s.anchor?.join(',')}
          className={'spot' + (s.alwaysLabeled ? '' : ' quiet') + (s.icon ? ' icon' : '')}
          aria-label={s.label}
          onClick={() => onSelect(s)}
          onPointerEnter={() => onGlow(s.assetId)}
          onPointerLeave={() => onGlow(null)}
          onFocus={() => onGlow(s.assetId)}
          onBlur={() => onGlow(null)}
        >
          <span className="spot-in">
            <i>{s.icon && SPOT_ICONS[s.icon]()}</i>
            <b>{s.label}</b>
          </span>
        </button>
      ))}
    </div>
  );
}
