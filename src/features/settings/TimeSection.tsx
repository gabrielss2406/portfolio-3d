import {useState} from 'react';
import {profile} from '../../content/profile';
import {formatHour, HOUR_DAY, HOUR_NIGHT, THEMES, themeOn} from '../../domain/ambient';
import type {SceneSettings, SeasonSetting} from '../../domain/types';
import {Slider} from './Slider';
import {Switch} from './Switch';

type Props = {
  settings: SceneSettings;
  set: (patch: Partial<SceneSettings>) => void;
  toggle: (key: 'window' | 'rain') => void;
};

type Mode = 'auto' | 'day' | 'night' | 'manual';
const MODES: {id: Mode; label: string}[] = [
  {id: 'auto', label: 'Auto'},
  {id: 'day', label: 'Dia'},
  {id: 'night', label: 'Noite'},
  {id: 'manual', label: 'Manual'},
];

const clockHour = () => new Date().getHours() + new Date().getMinutes() / 60;

/** Window, rain, time of day (follows the visitor's clock, a preset or a slider) and the seasonal decoration. */
export function TimeSection({settings: s, set, toggle}: Props) {
  // Remembered separately so dragging the slider through 13h or 23h does not hide it.
  const [manual, setManual] = useState(s.hour !== null && s.hour !== HOUR_DAY && s.hour !== HOUR_NIGHT);
  const mode: Mode = manual ? 'manual' : s.hour === null ? 'auto' : s.hour === HOUR_DAY ? 'day' : s.hour === HOUR_NIGHT ? 'night' : 'manual';

  const pick = (next: Mode) => {
    setManual(next === 'manual');
    set({hour: next === 'auto' ? null : next === 'day' ? HOUR_DAY : next === 'night' ? HOUR_NIGHT : (s.hour ?? clockHour())});
  };

  return (
    <>
      <Switch label="Janela aberta" checked={s.window} onChange={() => toggle('window')} />
      <Switch label="Chuva" checked={s.rain} onChange={() => toggle('rain')} />

      <p className="group-title">Hora do dia</p>
      <div className="segmented" role="radiogroup" aria-label="Hora do dia">
        {MODES.map(m => (
          <button key={m.id} role="radio" aria-checked={mode === m.id} onClick={() => pick(m.id)}>
            {m.label}
          </button>
        ))}
      </div>
      {mode === 'auto' && <p className="note">Segue o seu relógio ({formatHour(clockHour())}).</p>}
      {mode === 'manual' && <Slider label="Hora" value={s.hour ?? clockHour()} min={0} max={24} step={0.25} display={formatHour(s.hour ?? clockHour())} onChange={v => set({hour: v})} />}

      <p className="group-title">Decoração</p>
      <label className="field">
        <select value={s.season} onChange={e => set({season: e.target.value as SeasonSetting})} aria-label="Decoração">
          <option value="auto">Automática (por data)</option>
          <option value="off">Desligada</option>
          {THEMES.map(t => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </label>
      {s.season === 'auto' && <p className="note">Hoje: {THEMES.find(t => t.id === themeOn(new Date(), profile.birthday))?.label ?? 'nenhuma decoração'} (entra 7 dias antes e sai 7 dias depois).</p>}
    </>
  );
}
