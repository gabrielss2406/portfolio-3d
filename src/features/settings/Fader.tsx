import type {CSSProperties} from 'react';
import {percent} from './Slider';

type Props = {
  label: string;
  /** 0..1 */
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
};

/** Large, easy-to-grab horizontal fader: a native range input (keyboard and touch for free) with a lit track. */
export function Fader({label, value, onChange, disabled}: Props) {
  return (
    <label className="fader" data-disabled={disabled || undefined}>
      <span className="fader-head">
        {label}
        <output>{percent(value)}</output>
      </span>
      <input type="range" min={0} max={1} step={0.01} value={value} disabled={disabled} style={{'--p': percent(value)} as CSSProperties} onChange={e => onChange(+e.target.value)} />
    </label>
  );
}
