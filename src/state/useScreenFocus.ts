import {useEffect, useState, type RefObject} from 'react';
import {screenTargetOf} from '../domain/presentation';
import type {PanelAction} from '../domain/types';
import type {OfficeEngine} from '../experience/core/OfficeEngine';

type State = {key: string; found: boolean; aspect: number; arrived: boolean};

/**
 * Zooms the camera into the monitor or rack unit that owns the open panel, so its content can be shown on that
 * screen. `embedded` is true while that is in effect; false means the caller should use the centred fallback.
 */
export function useScreenFocus(engineRef: RefObject<OfficeEngine | null>, panel: PanelAction | '', enabled: boolean) {
  // Sitting in a chair, a flat object (the résumé, the contact card) is not flown to: its reader just opens where the camera is.
  const flat = enabled && panel ? screenTargetOf(panel) : null;
  const inPlace = !!flat && flat.mesh === 'screen-top' && !!engineRef.current?.seated;
  const target = inPlace ? null : flat;
  const key = target ? `${target.assetId}/${target.mesh}` : '';
  const [state, setState] = useState<State>({key: '', found: false, aspect: 1, arrived: false});

  useEffect(() => {
    if (!target) {
      setState(s => (s.key ? {key: '', found: false, aspect: s.aspect, arrived: false} : s));
      return;
    }
    const info = engineRef.current?.focusScreen(target.assetId, target.mesh, {pull: target.pull, glow: target.glow, fill: target.fill});
    if (!info) {
      setState({key, found: false, aspect: 1, arrived: false});
      return;
    }
    setState({key, found: true, aspect: info.aspect, arrived: false});
    let live = true;
    info.done.then(() => live && setState(s => ({...s, arrived: true})));
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- target is derived from key
  }, [key]);

  // Until the effect has run for this key, assume the screen will embed so the fallback never flashes.
  const focused = !!target && (state.key !== key || state.found);
  return {focused, inPlace, embedded: focused && !!target?.embed, aspect: state.aspect, arrived: state.arrived && state.key === key};
}
