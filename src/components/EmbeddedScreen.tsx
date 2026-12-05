import {panelTitle} from '../domain/sections';
import {presentationOf} from '../domain/presentation';
import type {PanelAction, ServerKey} from '../domain/types';
import {ServerFrame} from '../features/architecture/ServerScreen';
import {ScreenFrame} from './ScreenWindow';

/** Logical resolution of the embedded screen; the engine maps this box onto the 3D screen every frame. The main monitor runs a full desktop, so it gets more room. */
const logicalWidth = (action: PanelAction) => (action === 'content.projects' ? 1280 : 1000);

type Props = {
  action: PanelAction;
  aspect: number;
  /** Camera has finished zooming in: the screen fades on. */
  arrived: boolean;
  bind: (el: HTMLElement | null) => void;
  onClose: () => void;
  onOpen: (action: PanelAction) => void;
  children: React.ReactNode;
};

/** Content shown inside the 3D monitor or rack unit the camera has zoomed into. */
export function EmbeddedScreen({action, aspect, arrived, bind, onClose, onOpen, children}: Props) {
  const presentation = presentationOf(action);
  return (
    <div
      className={'screen-layer' + (arrived ? ' on' : '')}
      ref={bind}
      style={{width: logicalWidth(action), height: Math.round(logicalWidth(action) / aspect)}}
    >
      {presentation.kind === 'server' ? (
        <ServerFrame
          embedded
          active={action.startsWith('server.') ? (action.slice(7) as ServerKey) : 'front'}
          onSelect={onOpen}
          onClose={onClose}
        />
      ) : action === 'content.projects' ? (
        children
      ) : presentation.kind === 'screen' ? (
        <ScreenFrame embedded variant={presentation.variant} title={panelTitle(action)} onClose={onClose}>
          {children}
        </ScreenFrame>
      ) : null}
    </div>
  );
}
