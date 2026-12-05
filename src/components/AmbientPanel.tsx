import {useEffect, useRef} from 'react';
import type {AmbientSection} from '../domain/ambient';
import {LightSection} from '../features/settings/LightSection';
import {ScenesSection} from '../features/settings/ScenesSection';
import {SoundSection} from '../features/settings/SoundSection';
import {RgbPanel} from '../features/settings/RgbPanel';
import {SpeakerPanel} from '../features/settings/SpeakerPanel';
import {TimeSection} from '../features/settings/TimeSection';
import type {AmbientAudio} from '../state/useAmbientAudio';
import type {OfficeSettings} from '../state/useOfficeSettings';
import {CloseIcon} from './icons';

type Props = {
  open: boolean;
  /** Section the panel was opened on (from an object in the room); scrolled into view. */
  section?: AmbientSection;
  onOpenChange: (open: boolean) => void;
  /** Opens the full panel (undefined) or a single section. */
  onSection: (section?: AmbientSection) => void;
  office: OfficeSettings;
  audio: AmbientAudio;
  onOverview: () => void;
};

const TITLES: Record<AmbientSection, string> = {scenes: 'Cenas', light: 'Luz', time: 'Janela, horário e clima', sound: 'Som', rgb: 'Luz RGB'};

/** Compact, always-reachable control panel for the room's light, window, time, weather and sound. */
export function AmbientPanel({open, section, onOpenChange, onSection, office, audio, onOverview}: Props) {
  const body = useRef<HTMLDivElement>(null);
  const {settings, set, toggle} = office;
  // The speaker and the RGB strip open only their own control; "Ambiente" opens everything.
  const speaker = open && section === 'sound';
  const rgb = open && section === 'rgb';
  const full = open && !speaker && !rgb;

  useEffect(() => {
    if (!open || !section) return;
    const el = body.current?.querySelector<HTMLElement>(`[data-section="${section}"]`);
    el?.scrollIntoView({block: 'start'});
    el?.querySelector<HTMLElement>('input, button')?.focus({preventScroll: true});
  }, [open, section]);

  return (
    <div className="ambient">
      {speaker && <SpeakerPanel audio={audio} rainOn={settings.rain} onClose={() => onOpenChange(false)} onMore={() => onSection()} />}
      {rgb && <RgbPanel office={office} onClose={() => onOpenChange(false)} onMore={() => onSection()} />}
      {full && (
        <section className="ambient-panel" role="group" aria-label="Controles de ambiente">
          <div className="ambient-head">
            <h2>Ambiente</h2>
            <button onClick={() => onOpenChange(false)} aria-label="Fechar controles de ambiente">
              <CloseIcon />
            </button>
          </div>
          <div className="ambient-body" ref={body}>
            <section data-section="scenes">
              <h3>{TITLES.scenes}</h3>
              <ScenesSection onScene={office.scene} />
            </section>
            <section data-section="light">
              <h3>{TITLES.light}</h3>
              <LightSection settings={settings} set={set} toggle={toggle} />
            </section>
            <section data-section="time">
              <h3>{TITLES.time}</h3>
              <TimeSection settings={settings} set={set} toggle={toggle} />
            </section>
            <section data-section="sound">
              <h3>{TITLES.sound}</h3>
              <SoundSection audio={audio} />
            </section>
            <button className="btn reset" onClick={office.reset}>
              Restaurar padrão
            </button>
          </div>
        </section>
      )}
      <div className="ambient-row">
        <button className="btn" onClick={onOverview}>
          Visão geral
        </button>
        <button className="btn" aria-expanded={full} onClick={() => (full ? onOpenChange(false) : onSection())}>
          Ambiente
        </button>
      </div>
    </div>
  );
}
