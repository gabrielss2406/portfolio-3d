'use client';
import {useEffect, useRef, useState} from 'react';
import {profile} from '../content/profile';
import {HOUR_DAY, HOUR_NIGHT, SOLO_SECTIONS, type AmbientSection} from '../domain/ambient';
import {parentOf, presentationOf} from '../domain/presentation';
import type {Spot} from '../domain/sections';
import {isAmbientAction, isPanelAction, type PanelAction, type ServerKey} from '../domain/types';
import type {OfficeEngine} from '../experience/core/OfficeEngine';
import {ServerArrows} from '../features/architecture/ServerArrows';
import {useTerminal} from '../features/terminal/useTerminal';
import {dispatchAction} from '../state/dispatchAction';
import {useAmbientAudio} from '../state/useAmbientAudio';
import {useEngine} from '../state/useEngine';
import {useOfficeSettings} from '../state/useOfficeSettings';
import {useMediaQuery} from '../state/useMediaQuery';
import {useToast} from '../state/useToast';
import Classic from './Classic';
import {AmbientPanel} from './AmbientPanel';
import {BackButton, Footer, QuickNav} from './Hud';
import {Hotspots} from './Hotspots';
import {useScreenFocus} from '../state/useScreenFocus';
import {Dialog} from './Dialog';
import {EmbeddedScreen} from './EmbeddedScreen';
import {PanelContent} from './PanelContent';

const DEFAULT_HINT = 'Arraste para girar · Clique nos pontos roxos';
const RACK_HINT = 'Escolha um servidor no rack';

/** Composition root: wires the engine, shared state and the dispatcher to the 3D HUD or classic mode. */
export default function Office() {
  const host = useRef<HTMLDivElement>(null);
  const hotspotLayer = useRef<HTMLDivElement>(null);
  const engineRef = useRef<OfficeEngine | null>(null);

  const [classic, setClassic] = useState(false);
  const [panel, setPanel] = useState<PanelAction | ''>('');
  const [focus, setFocus] = useState(false);
  const [hover, setHover] = useState('');
  const [error, setError] = useState('');
  const [ambient, setAmbient] = useState<{open: boolean; section?: AmbientSection}>({open: false});

  const office = useOfficeSettings();
  const {settings} = office;
  const {toast, notify} = useToast();
  const audio = useAmbientAudio({onError: notify, rainOn: settings.rain, windowOpen: settings.window});

  const dispatch = (action: string, id: string) => {
    // Sound and RGB open their own small control with the camera on the object: any other action closes it first, so it never stays
    // open behind the new panel. Actions that fly the camera themselves (panels, seats) do not need the camera sent home first.
    if (ambient.open && ambient.section && SOLO_SECTIONS.includes(ambient.section) && !isAmbientAction(action)) {
      setAmbient({open: false});
      if (!isPanelAction(action) && !action.startsWith('seat.')) engineRef.current?.home();
    }
    dispatchAction(
      {engine: engineRef.current, classic, openPanel: setPanel, openAmbient: section => setAmbient({open: true, section}), settings: office, notify},
      action,
      id,
    );
  };

  const terminal = useTerminal({
    open: item => dispatch(item.action, item.assetId),
    setTime: mode => office.set({hour: mode === 'day' ? HOUR_DAY : HOUR_NIGHT}),
    discover: office.discover,
  });

  const wide = useMediaQuery('(min-width: 900px)');
  const {ready} = useEngine({
    engineRef,
    host,
    hotspotLayer,
    enabled: !classic,
    settings,
    onAction: dispatch,
    onHover: setHover,
    onFail: message => {
      setError(message);
      setClassic(true);
    },
  });

  const screen = useScreenFocus(engineRef, panel, ready && wide);
  const rackView = panel === 'content.architecture' && screen.embedded;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') backRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function closePanel() {
    setPanel('');
    // Opened from a seat without moving the camera: closing leaves it there too.
    if (!screen.inPlace) engineRef.current?.home();
  }

  /** A solo control (sound, RGB) has the camera zoomed onto its object: leaving it brings the camera back. */
  function leaveSolo() {
    if (ambient.open && ambient.section && SOLO_SECTIONS.includes(ambient.section)) engineRef.current?.home();
  }

  /** One step back: close the ambient panel first, then from a server to the rack, from anything else to the room. */
  function back() {
    if (ambient.open) {
      leaveSolo();
      setAmbient({open: false});
      return;
    }
    const parent = panel ? parentOf(panel) : '';
    if (parent && screen.embedded) setPanel(parent);
    else closePanel();
  }
  const backRef = useRef(back);
  backRef.current = back;

  function toggleClassic() {
    setClassic(v => !v);
    setFocus(false);
    setPanel('');
  }

  function selectSpot(spot: Spot) {
    const action = spot.action ?? engineRef.current?.object(spot.assetId)?.userData.interaction;
    if (action) dispatch(action, spot.assetId);
  }

  if (classic) {
    return (
      <main className="classic-main">
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        <Classic
          onExit={() => {
            setError('');
            toggleClassic();
          }}
        />
      </main>
    );
  }

  return (
    <main className={(focus ? 'focus-mode ' : '') + (panel && presentationOf(panel).kind === 'drawer' ? 'has-panel' : '')}>
      <header>
        <h1>
          {profile.name}
          <span>.</span>
        </h1>
        <p>{profile.role}</p>
        <div className="top-actions">
          <button className="btn" onClick={toggleClassic}>
            Modo clássico
          </button>
          <button
            className="btn"
            onClick={() => {
              setFocus(v => !v);
              closePanel();
            }}
          >
            {focus ? 'Sair do foco' : 'Modo foco'}
          </button>
        </div>
      </header>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      <div className="scene" ref={host} aria-label="Escritório virtual 3D; use a navegação abaixo para acessar o conteúdo" />
      <Hotspots
        layerRef={hotspotLayer}
        hidden={(!!panel && !rackView) || focus || !ready}
        scope={rackView ? 'rack' : 'room'}
        onSelect={selectSpot}
        onGlow={id => engineRef.current?.highlight(id)}
      />
      {!ready && <div className="loading">Montando escritório…</div>}
      {!focus && !panel && <aside className="hint">{hover || DEFAULT_HINT}</aside>}
      <AmbientPanel
        open={ambient.open}
        section={ambient.section}
        onOpenChange={open => {
          if (!open) leaveSolo();
          setAmbient(a => ({open, section: open ? a.section : undefined}));
        }}
        onSection={section => {
          if (!section) leaveSolo();
          setAmbient({open: true, section});
        }}
        office={office}
        audio={audio}
        onOverview={closePanel}
        hideButtons={!!panel}
      />
      {!focus && <QuickNav onSelect={item => dispatch(item.action, item.assetId)} />}
      {!focus && <Footer eggs={office.eggs.length} />}
      {panel?.startsWith('server.') && screen.embedded && <ServerArrows active={panel.slice(7) as ServerKey} onSelect={setPanel} />}
      {panel && screen.focused && (
        <div className="zoom-nav">
          <BackButton label={panel.startsWith('server.') ? 'Voltar ao rack' : 'Voltar ao escritório'} onClick={back} />
          {rackView && <p>{RACK_HINT}</p>}
        </div>
      )}
      {panel &&
        !rackView &&
        (screen.embedded ? (
          <EmbeddedScreen
            action={panel}
            aspect={screen.aspect}
            arrived={screen.arrived}
            bind={el => engineRef.current?.bindScreenLayer(el ?? undefined)}
            onClose={closePanel}
            onOpen={setPanel}
          >
            <PanelContent embedded action={panel} terminal={terminal} />
          </EmbeddedScreen>
        ) : (
          <Dialog
            action={panel}
            onClose={closePanel}
            onOpen={setPanel}
            terminal={terminal}
            hold={screen.focused && !screen.arrived}
            zoomed={screen.focused}
            fromSeat={screen.inPlace}
            onReader={open => engineRef.current?.setPaused(open)}
          />
        ))}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </main>
  );
}
