import {useEffect, useRef, useState, type RefObject} from 'react';
import type {SceneSettings} from '../domain/types';
import type {OfficeEngine} from '../experience/core/OfficeEngine';

type Options = {
  /** Filled with the live engine (or null) so callers can drive it from event handlers. */
  engineRef: RefObject<OfficeEngine | null>;
  host: RefObject<HTMLElement | null>;
  hotspotLayer: RefObject<HTMLElement | null>;
  enabled: boolean;
  settings: SceneSettings;
  onAction: (action: string, id: string) => void;
  onHover: (name: string) => void;
  onFail: (message: string) => void;
};

/** Loads the 3D engine on the client only, mirrors settings into it, and tears it down on unmount or mode switch. */
export function useEngine({engineRef, host, hotspotLayer, enabled, settings, onAction, onHover, onFail}: Options) {
  const [ready, setReady] = useState(false);
  // Latest callbacks, so the engine is not rebuilt when handlers change identity.
  const callbacks = useRef({onAction, onHover, onFail});
  callbacks.current = {onAction, onHover, onFail};

  useEffect(() => {
    if (!enabled || !host.current) return;
    let cancelled = false;
    setReady(false);
    import('../experience/core/OfficeEngine')
      .then(({OfficeEngine}) => {
        if (cancelled || !host.current) return;
        try {
          const engine = new OfficeEngine(host.current, (a, id) => callbacks.current.onAction(a, id), n => callbacks.current.onHover(n));
          engine.setHotspotLayer(hotspotLayer.current ?? undefined);
          engineRef.current = engine;
          setReady(true);
        } catch {
          callbacks.current.onFail('Seu navegador não conseguiu iniciar o WebGL.');
        }
      })
      .catch(() => callbacks.current.onFail('Não foi possível carregar o motor 3D.'));
    return () => {
      cancelled = true;
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, [enabled, host, hotspotLayer, engineRef]);

  useEffect(() => {
    if (ready) engineRef.current?.apply(settings);
  }, [settings, ready, engineRef]);

  return {ready};
}
