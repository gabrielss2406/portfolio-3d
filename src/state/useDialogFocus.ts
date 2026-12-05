import {useEffect, useRef} from 'react';

/** Moves keyboard focus into a dialog when it opens (or its content changes) and returns it to the opener on close. */
export function useDialogFocus<T extends HTMLElement>(key: string) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    return () => opener?.focus?.();
  }, []);
  useEffect(() => ref.current?.focus(), [key]);
  return ref;
}
