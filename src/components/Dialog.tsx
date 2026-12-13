import {panelTitle} from '../domain/sections';
import {presentationOf} from '../domain/presentation';
import type {PanelAction, ServerKey} from '../domain/types';
import {ServerScreen} from '../features/architecture/ServerScreen';
import {Overlay} from './Overlay';
import {Panel} from './Panel';
import {AboutDialog} from './AboutDialog';
import {Reader} from './Reader';
import {PanelContent, type ContentProps} from './PanelContent';
import {ScreenWindow} from './ScreenWindow';

type Props = ContentProps & {
  action: PanelAction;
  onClose: () => void;
  onOpen: (action: PanelAction) => void;
  /** The camera is still flying to the object: nothing opens over it yet. */
  hold?: boolean;
  /** The camera zoomed onto the object (not a phone): the résumé waits a moment on the straight sheet before opening. */
  zoomed?: boolean;
  /** Opened from a seat, where the camera does not move: the reader comes up as if picked from the desk instead of zooming in. */
  fromSeat?: boolean;
  /** A full-screen reader opened or closed: the 3D scene behind it can pause. */
  onReader?: (open: boolean) => void;
};

/** Pause on the object, seen straight from above, before its reader opens. */
const LOOK_MS = 800;

/** Picks how a clicked object shows its content: drawer, computer screen or rack server. */
export function Dialog({action, onClose, onOpen, hold, zoomed, fromSeat, onReader, ...content}: Props) {
  const presentation = presentationOf(action);
  const title = panelTitle(action);
  const body = <PanelContent action={action} {...content} />;

  if (action === 'content.about') {
    if (hold) return null;
    return <AboutDialog title={title} onClose={onClose}>{body}</AboutDialog>;
  }

  if (action === 'content.resume' || action === 'content.contact') {
    if (hold) return null;
    const resume = action === 'content.resume';
    return (
      <Reader label={title} className={(resume ? 'resume-reader' : 'contact-reader') + (fromSeat ? ' from-seat' : '')} onClose={onClose} delay={zoomed ? LOOK_MS : 0} onOpenChange={onReader}>
        {body}
      </Reader>
    );
  }

  switch (presentation.kind) {
    case 'screen':
      if (action === 'content.projects') return <Overlay onClose={onClose}><div className="mobile-project-view"><button className="mobile-project-close btn" onClick={onClose}>Voltar ao escritório</button>{body}</div></Overlay>;
      return (
        <ScreenWindow variant={presentation.variant} title={title} onClose={onClose}>
          {body}
        </ScreenWindow>
      );
    case 'rack':
    case 'server':
      return (
        <ServerScreen
          active={action.startsWith('server.') ? (action.slice(7) as ServerKey) : 'front'}
          onSelect={onOpen}
          onClose={onClose}
        />
      );
    case 'drawer':
      return (
        <Panel title={title} onClose={onClose}>
          {body}
        </Panel>
      );
  }
}
