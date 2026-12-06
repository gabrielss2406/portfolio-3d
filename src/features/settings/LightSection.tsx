import type {SceneSettings} from '../../domain/types';
import {percent, Slider} from './Slider';
import {Switch} from './Switch';

type Props = {
  settings: SceneSettings;
  set: (patch: Partial<SceneSettings>) => void;
  toggle: (key: 'main' | 'desk') => void;
};

/** Main light and desk lamp: on/off and brightness. The RGB strip has its own control (click it in the room). */
export function LightSection({settings: s, toggle, set}: Props) {
  return (
    <>
      <Switch label="Luz principal" checked={s.main} onChange={() => toggle('main')} />
      <Slider label="Brilho" value={s.mainLevel} display={percent(s.mainLevel)} disabled={!s.main} onChange={v => set({mainLevel: v})} />
      <Switch label="Luminária" checked={s.desk} onChange={() => toggle('desk')} />
      <Slider label="Brilho" value={s.deskLevel} display={percent(s.deskLevel)} disabled={!s.desk} onChange={v => set({deskLevel: v})} />
      <p className="note">A cor da fita de LED muda clicando nela no escritório.</p>
    </>
  );
}
