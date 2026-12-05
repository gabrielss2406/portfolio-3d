import {panelTitle} from '../domain/sections';
import {presentationOf} from '../domain/presentation';
import type {PanelAction, ServerKey} from '../domain/types';
import {ServerScreen} from '../features/architecture/ServerScreen';
import {Overlay} from './Overlay';
import {Panel} from './Panel';
import {ResumeReader} from './ResumeReader';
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
};

const RESUME_LOOK_MS = 800;

/** Picks how a clicked object shows its content: drawer, computer screen or rack server. */
export function Dialog({action, onClose, onOpen, hold, zoomed, ...content}: Props) {
  const presentation = presentationOf(action);
  const title = panelTitle(action);
  const body = <PanelContent action={action} {...content} />;

  if (action === 'content.resume') return hold ? null : (
      <ResumeReader onClose={onClose} delay={zoomed ? RESUME_LOOK_MS : 0}>
        {body}
      </ResumeReader>
    );

  switch (presentation.kind) {
    case 'screen':
      if (action === 'content.projects') return <Overlay onClose={onClose}>{body}</Overlay>;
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
