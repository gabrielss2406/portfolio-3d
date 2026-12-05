import {panelTitle} from '../domain/sections';
import {presentationOf} from '../domain/presentation';
import type {PanelAction, ServerKey} from '../domain/types';
import {ServerScreen} from '../features/architecture/ServerScreen';
import {Overlay} from './Overlay';
import {Panel} from './Panel';
import {PanelContent, type ContentProps} from './PanelContent';
import {ScreenWindow} from './ScreenWindow';

type Props = ContentProps & {action: PanelAction; onClose: () => void; onOpen: (action: PanelAction) => void};

/** Picks how a clicked object shows its content: drawer, computer screen or rack server. */
export function Dialog({action, onClose, onOpen, ...content}: Props) {
  const presentation = presentationOf(action);
  const title = panelTitle(action);
  const body = <PanelContent action={action} {...content} />;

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
