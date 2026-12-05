import {useEffect, useState} from 'react';

/** Current time, refreshed every 15 s. Starts null so nothing differs between server and client render. */
export function useClock(): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, 15_000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

export const clockTime = (d: Date | null) => (d ? d.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'}) : '');

export const clockDate = (d: Date | null) =>
  d ? d.toLocaleDateString('pt-BR', {weekday: 'short', day: 'numeric', month: 'short'}).replace(/\./g, '') : '';
