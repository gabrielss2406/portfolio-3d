import {formatHour, HOUR_DAY, HOUR_NIGHT} from '../../domain/ambient';
import type {SceneSettings} from '../../domain/types';
import {Slider} from './Slider';

type Props = {
  settings: SceneSettings;
  set: (patch: Partial<SceneSettings>) => void;
  toggle: (key: 'window' | 'rain' | 'season') => void;
};

const clockHour = () => new Date().getHours() + new Date().getMinutes() / 60;

/** Window, time of day (follows the visitor's clock or is set by hand) and weather. */
export function TimeSection({settings: s, set, toggle}: Props) {
  const auto = s.hour === null;
  return (
    <>
      <label className="field">
        <input type="checkbox" checked={s.window} onChange={() => toggle('window')} /> Janela aberta
      </label>
      <label className="field">
        <input type="checkbox" checked={auto} onChange={e => set({hour: e.target.checked ? null : clockHour()})} /> Seguir o meu relógio
      </label>
      <Slider label="Hora do dia" value={s.hour ?? clockHour()} min={0} max={24} step={0.25} display={formatHour(s.hour ?? clockHour())} onChange={v => set({hour: v})} />
      <div className="scenes">
        <button className="btn" onClick={() => set({hour: HOUR_DAY})}>
          Meio-dia
        </button>
        <button className="btn" onClick={() => set({hour: HOUR_NIGHT})}>
          Noite
        </button>
      </div>
      <label className="field">
        <input type="checkbox" checked={s.rain} onChange={() => toggle('rain')} /> Chuva
      </label>
      <label className="field">
        <input type="checkbox" checked={s.season} onChange={() => toggle('season')} /> Decoração natalina
      </label>
    </>
  );
}
