import {useEffect, useId, useRef} from 'react';
import {CloseIcon} from './icons';

/** Native modal keeps keyboard focus inside and makes the office behind it inert. */
export function AboutDialog({title, onClose, children}: {
  title: string; onClose: () => void; children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog ref={ref} className="about-dialog" aria-labelledby={titleId}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
      }}>
      <div className="panel-head">
        <h2 id={titleId}>{title}</h2>
        <button onClick={onClose} aria-label="Fechar sobre"><CloseIcon /></button>
      </div>
      <div className="panel-body">{children}</div>
    </dialog>
  );
}
