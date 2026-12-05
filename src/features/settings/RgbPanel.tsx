import {useEffect, useRef} from 'react';
import {CloseIcon} from '../../components/icons';
import type {OfficeSettings} from '../../state/useOfficeSettings';
import {Fader} from './Fader';

const PRESETS = [
  {label: 'Roxo', color: '#7c3aed'},
  {label: 'Azul', color: '#3b82f6'},
  {label: 'Verde', color: '#22c55e'},
  {label: 'Âmbar', color: '#f59e0b'},
  {label: 'Vermelho', color: '#ef4444'},
  {label: 'Branco', color: '#eeeeee'},
];

/** Only the RGB strip: colour presets, a free colour and brightness. */
export function RgbPanel({office, onClose, onMore}: {office: OfficeSettings; onClose: () => void; onMore: () => void}) {
  const {settings: s, set} = office;
  const first = useRef<HTMLButtonElement>(null);
  useEffect(() => first.current?.focus({preventScroll: true}), []);

  return (
    <section className="solo rgb" role="group" aria-label="Controle da luz RGB">
      <div className="solo-head">
        <h2>Luz RGB</h2>
        <button onClick={onClose} aria-label="Fechar controle da luz RGB">
          <CloseIcon />
        </button>
      </div>
      <div className="swatches" role="group" aria-label="Cores">
        {PRESETS.map((p, i) => (
          <button
            key={p.color}
            ref={i === 0 ? first : undefined}
            className="swatch"
            style={{background: p.color}}
            aria-label={p.label}
            aria-pressed={s.rgb.toLowerCase() === p.color}
            onClick={() => set({rgb: p.color})}
          />
        ))}
      </div>
      <label className="field">
        Outra cor <input type="color" value={s.rgb} onChange={e => set({rgb: e.target.value})} />
      </label>
      <Fader label="Brilho" value={s.rgbLevel} onChange={v => set({rgbLevel: v})} />
      <button className="btn" onClick={onMore}>
        Mais ambiente
      </button>
    </section>
  );
}
