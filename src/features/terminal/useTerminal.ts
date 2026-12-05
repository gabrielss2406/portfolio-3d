import {useState} from 'react';
import type {NavItem} from '../../domain/sections';
import {runCommand, TERMINAL_GREETING} from './commands';

type Effects = {
  open: (item: NavItem) => void;
  setTime: (mode: 'day' | 'night') => void;
  discover: (key: string) => void;
};

/** Terminal history lives above the panel so it survives closing and reopening it. */
export function useTerminal({open, setTime, discover}: Effects) {
  const [history, setHistory] = useState([TERMINAL_GREETING]);

  function run(raw: string) {
    const result = runCommand(raw);
    if (result.clear) {
      setHistory([]);
      return;
    }
    if (result.open) open(result.open);
    if (result.time) setTime(result.time);
    if (result.egg) discover(result.egg);
    setHistory(h => [...h, `> ${raw.trim().toLowerCase()}`, result.out]);
  }

  return {history, run};
}
