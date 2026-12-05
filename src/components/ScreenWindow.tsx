import type {ScreenVariant} from '../domain/presentation';
import {useDialogFocus} from '../state/useDialogFocus';
import {CloseIcon} from './icons';
import {Overlay} from './Overlay';

type Props = {
  variant: ScreenVariant;
  title: string;
  onClose: () => void;
  /** Mounted on a 3D screen: drawn as the object's own OS, with no window chrome or close button. */
  embedded?: boolean;
  children: React.ReactNode;
};

const fileName = (title: string) => title.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase() + '.md';

/** What each object's screen shows around its content when it is embedded in the 3D model. */
function EmbeddedChrome({variant, title}: {variant: ScreenVariant; title: string}) {
  if (variant === 'laptop')
    return (
      <div className="os-tabs">
        <span>{fileName(title)}</span>
      </div>
    );
  if (variant === 'dashboard')
    return (
      <div className="os-top">
        <span>github / activity</span>
        <span className="live" aria-hidden />
      </div>
    );
  return null;
}

/** The OS-style window itself: desktop (main monitor), laptop, terminal or dashboard (wall display). */
export function ScreenFrame({variant, title, onClose, embedded, children}: Props) {
  const el = useDialogFocus<HTMLElement>(title);
  return (
    <section className={`screen screen-${variant}${embedded ? ' embedded' : ''}`} ref={el} tabIndex={-1} role="dialog" aria-label={title}>
      {embedded ? (
        <EmbeddedChrome variant={variant} title={title} />
      ) : (
        <div className="titlebar">
          <span className="dots" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <h2>{title}</h2>
          <button onClick={onClose} aria-label="Fechar">
            <CloseIcon />
          </button>
        </div>
      )}
      <div className="screen-body">{children}</div>
    </section>
  );
}

/** Fallback for small viewports: the same window, centred over a dimmed scene. */
export function ScreenWindow(props: Omit<Props, 'embedded'>) {
  return (
    <Overlay onClose={props.onClose}>
      <ScreenFrame {...props} />
    </Overlay>
  );
}
