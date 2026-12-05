type Props = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  /** Text shown at the right of the label, e.g. "70%" or "18:30". */
  display: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
};

/** Labelled native range input with its current value. */
export function Slider({label, value, onChange, display, min = 0, max = 1, step = 0.05, disabled}: Props) {
  return (
    <label className="slider">
      <span className="slider-head">
        {label}
        <output>{display}</output>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} disabled={disabled} onChange={e => onChange(+e.target.value)} />
    </label>
  );
}

export const percent = (v: number) => `${Math.round(v * 100)}%`;
