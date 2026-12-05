import {useEffect, useState} from 'react';
import {panelTitle} from '../domain/sections';
import {prefersReducedMotion} from '../experience/core/motion';
import {useDialogFocus} from '../state/useDialogFocus';
import {CloseIcon} from './icons';
import {Overlay} from './Overlay';

/** Full-screen reader for the résumé; opens once the camera has zoomed onto the sheet on the table, after `delay` ms to look at it. */
export function ResumeReader({onClose, delay = 0, children}: {onClose: () => void; delay?: number; children: React.ReactNode}) {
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
      <div className="resume-reader" ref={el} tabIndex={-1} role="dialog" aria-label={panelTitle('content.resume')}>
        <div className="rr-bar">
          <button className="rr-close" onClick={onClose} aria-label="Fechar currículo">
            <CloseIcon />
          </button>
        </div>
        {children}
      </div>
    </Overlay>
  );
}
