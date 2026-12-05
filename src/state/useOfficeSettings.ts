import {useEffect, useState} from 'react';
import {DEFAULT_SETTINGS, HOUR_DAY, HOUR_NIGHT, isDay, normalizeSettings, SCENES} from '../domain/ambient';
import type {SceneSettings} from '../domain/types';
import {clearStored, readStored, writeStored} from './storage';

const KEY = 'office.ambient.v1';

type Toggle = 'main' | 'desk' | 'window' | 'rain' | 'season';

/** Scene-facing settings (remembered between visits) plus the set of discovered easter eggs. */
export function useOfficeSettings() {
  const [settings, setSettings] = useState<SceneSettings>(DEFAULT_SETTINGS);
  const [hydrated, setHydrated] = useState(false);
  const [eggs, setEggs] = useState<string[]>([]);

  // Read after mount so server and client render the same first frame. Without a saved choice the Christmas theme
  // starts on by date.
  useEffect(() => {
    const saved = readStored(KEY);
    setSettings(saved === undefined ? {...DEFAULT_SETTINGS, season: new Date().getMonth() === 11} : normalizeSettings(saved));
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (hydrated) writeStored(KEY, settings);
  }, [settings, hydrated]);

  const set = (patch: Partial<SceneSettings>) => setSettings(s => ({...s, ...patch}));

  return {
    settings,
    eggs,
    set,
    toggle: (key: Toggle) => setSettings(s => ({...s, [key]: !s[key]})),
    scene: (id: string) => set(SCENES.find(s => s.id === id)?.settings ?? {}),
    /** Jumps between day and night (time-travel egg). */
    flipTime: () => setSettings(s => ({...s, hour: isDay(s.hour) ? HOUR_NIGHT : HOUR_DAY})),
    reset: () => {
      clearStored(KEY);
      setSettings({...DEFAULT_SETTINGS, season: new Date().getMonth() === 11});
    },
    discover: (key: string) => setEggs(old => (old.includes(key) ? old : [...old, key])),
  };
}

export type OfficeSettings = ReturnType<typeof useOfficeSettings>;
