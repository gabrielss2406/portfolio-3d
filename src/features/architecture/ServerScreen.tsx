import {profile} from '../../content/profile';
import {SERVERS} from '../../domain/sections';
import type {PanelAction, ServerKey} from '../../domain/types';
import {CloseIcon} from '../../components/icons';
import {Overlay} from '../../components/Overlay';
import {useDialogFocus} from '../../state/useDialogFocus';

type Props = {
  active: ServerKey;
  onSelect: (action: PanelAction) => void;
  onClose: () => void;
  /** Mounted on a rack unit: shown as that server's front-panel display (the rack itself is where you pick a server). */
  embedded?: boolean;
};

/** One rack server per stack area. Standalone it has tabs to jump between servers; embedded it is just the front display. */
export function ServerFrame({active, onSelect, onClose, embedded}: Props) {
  const server = SERVERS.find(s => s.key === active) ?? SERVERS[0];
  const el = useDialogFocus<HTMLElement>(active);
  const services = profile.stack[server.key];

  if (embedded)
    return (
      <section className="server lcd" ref={el} tabIndex={-1} role="dialog" aria-label={`Servidor ${server.label}`}>
        <div className="lcd-head">
          <span>{server.host}</span>
          <span className="leds" aria-hidden>
            <i />
            <i />
            <i />
          </span>
        </div>
        <h2>{server.label}</h2>
        <ul className="lcd-services">
          {services.map(tech => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </section>
    );

  return (
    <section className="server" ref={el} tabIndex={-1} role="dialog" aria-label={`Servidor ${server.label}`}>
      <div className="server-bar">
        <div role="tablist" aria-label="Servidores">
          {SERVERS.map(s => (
            <button key={s.key} role="tab" aria-selected={s.key === active} onClick={() => onSelect(`server.${s.key}`)}>
              {s.label}
            </button>
          ))}
        </div>
        <button onClick={onClose} aria-label="Fechar" className="server-close">
          <CloseIcon />
        </button>
      </div>
      <div className="server-unit">
        <div className="leds" aria-hidden>
          <i />
          <i />
          <i />
        </div>
        <div className="server-id">
          <p className="host">{server.host}</p>
          <h2>{server.label}</h2>
        </div>
        <ul className="services">
          {services.map(tech => (
            <li key={tech}>
              <i aria-hidden />
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Fallback for small viewports: the server card centred over a dimmed scene. */
export function ServerScreen(props: Omit<Props, 'embedded'>) {
  return (
    <Overlay onClose={props.onClose}>
      <ServerFrame {...props} />
    </Overlay>
  );
}
