import {useDialogFocus} from '../state/useDialogFocus';
import {CloseIcon} from './icons';

type Props = {title: string; onClose: () => void; children: React.ReactNode};

/** Side drawer (bottom sheet on mobile) for plain text content: about, education, contact, résumé. */
export function Panel({title, onClose, children}: Props) {
  const el = useDialogFocus<HTMLElement>(title);
  return (
    <section className="panel" ref={el} tabIndex={-1} role="dialog" aria-label={title}>
      <div className="panel-head">
        <h2>{title}</h2>
        <button onClick={onClose} aria-label="Fechar">
          <CloseIcon />
        </button>
      </div>
      <div className="panel-body">{children}</div>
    </section>
  );
}
