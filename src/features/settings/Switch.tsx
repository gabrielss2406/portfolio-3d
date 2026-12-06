type Props = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

/** Labelled on/off switch (a button with role="switch"), bigger and clearer than a checkbox. */
export function Switch({label, checked, onChange}: Props) {
  return (
    <button type="button" role="switch" aria-checked={checked} className="switch" onClick={() => onChange(!checked)}>
      <span>{label}</span>
      <i aria-hidden />
    </button>
  );
}
