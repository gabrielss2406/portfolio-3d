import {useEffect, useState} from 'react';
import {prefersReducedMotion} from '../experience/core/motion';
import {useDialogFocus} from '../state/useDialogFocus';
import {CloseIcon} from './icons';
import {Overlay} from './Overlay';

type Props = {
  /** Accessible name of the dialog. */
  label: string;
  /** Layout class: `resume-reader` or `contact-reader`. */
  className: string;
  onClose: () => void;
  /** Milliseconds to wait before opening, so the object the camera zoomed onto can be seen first. */
  delay?: number;
  children: React.ReactNode;
};

/** Full-screen reader (résumé, contact card); opens once the camera has zoomed straight onto the object on the table. */
export function Reader({label, className, onClose, delay = 0, children}: Props) {
  const wait = delay > 0 && !prefersReducedMotion();
  const [ready, setReady] = useState(!wait);
  const el = useDialogFocus<HTMLDivElement>(ready ? 'open' : 'wait');
  useEffect(() => {
    if (!wait) return;
    const t = setTimeout(() => setReady(true), delay);
    return () => clearTimeout(t);
  }, [wait, delay]);
  if (!ready) return null;
  return (
    <Overlay onClose={onClose}>
      <div className={className} ref={el} tabIndex={-1} role="dialog" aria-label={label}>
        <div className="rr-bar">
          <button className="rr-close" onClick={onClose} aria-label={`Fechar ${label.toLowerCase()}`}>
            <CloseIcon />
          </button>
        </div>
        {children}
      </div>
    </Overlay>
  );
}
