import {useState} from 'react';

const DURATION_MS = 3500;

export function useToast() {
  const [toast, setToast] = useState('');
  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(t => (t === message ? '' : t)), DURATION_MS);
  };
  return {toast, notify};
}
