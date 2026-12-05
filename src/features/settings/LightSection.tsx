import type {SceneSettings} from '../../domain/types';
import {percent, Slider} from './Slider';

type Props = {
  settings: SceneSettings;
  set: (patch: Partial<SceneSettings>) => void;
  toggle: (key: 'main' | 'desk') => void;
};

/** Main light, desk lamp and the RGB strip: on/off, brightness, colour temperature. */
export function LightSection({settings: s, set, toggle}: Props) {
  return (
    <>
      <label className="field">
        <input type="checkbox" checked={s.main} onChange={() => toggle('main')} /> Luz principal
      </label>
      <Slider label="Brilho" value={s.mainLevel} display={percent(s.mainLevel)} disabled={!s.main} onChange={v => set({mainLevel: v})} />
      <Slider label="Temperatura" value={s.warmth} display={s.warmth < 0.34 ? 'quente' : s.warmth < 0.67 ? 'neutra' : 'fria'} disabled={!s.main} onChange={v => set({warmth: v})} />

      <label className="field">
        <input type="checkbox" checked={s.desk} onChange={() => toggle('desk')} /> Luminária
      </label>
      <Slider label="Brilho" value={s.deskLevel} display={percent(s.deskLevel)} disabled={!s.desk} onChange={v => set({deskLevel: v})} />

      <label className="field">
        Cor RGB <input type="color" value={s.rgb} onChange={e => set({rgb: e.target.value})} />
      </label>
      <Slider label="Brilho" value={s.rgbLevel} display={percent(s.rgbLevel)} onChange={v => set({rgbLevel: v})} />
    </>
  );
}
