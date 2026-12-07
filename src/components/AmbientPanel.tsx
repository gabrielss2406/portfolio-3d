import {useEffect, useRef, useState, type KeyboardEvent} from 'react';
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
  /** Section the panel was opened on (from an object in the room); its tab is selected. */
  section?: AmbientSection;
  onOpenChange: (open: boolean) => void;
  /** Opens the full panel (undefined) or a single section. */
  onSection: (section?: AmbientSection) => void;
  office: OfficeSettings;
  audio: AmbientAudio;
  onOverview: () => void;
  /** A content view is open: it has its own back button, so the overview/ambient buttons go away. */
  hideButtons?: boolean;
};

type Tab = Exclude<AmbientSection, 'rgb'>;
const TABS: {id: Tab; label: string}[] = [
  {id: 'scenes', label: 'Cenas'},
  {id: 'light', label: 'Luz'},
  {id: 'time', label: 'Tempo'},
  {id: 'sound', label: 'Som'},
];

/** Compact, always-reachable control panel for the room's scenes, light, time/weather and sound, one tab at a time. */
export function AmbientPanel({open, section, onOpenChange, onSection, office, audio, onOverview, hideButtons}: Props) {
  const [tab, setTab] = useState<Tab>('scenes');
  const tabs = useRef<HTMLDivElement>(null);
  const {settings, set, toggle} = office;
  // The speaker and the RGB strip open only their own control; "Ambiente" opens the tabbed panel.
  const speaker = open && section === 'sound';
  const rgb = open && section === 'rgb';
  const full = open && !speaker && !rgb;

  useEffect(() => {
    if (!open || !section || section === 'rgb') return;
    setTab(section);
    tabs.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus({preventScroll: true});
  }, [open, section]);

  const onKeys = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = TABS[(TABS.findIndex(t => t.id === tab) + step + TABS.length) % TABS.length].id;
    setTab(next);
    requestAnimationFrame(() => tabs.current?.querySelector<HTMLElement>(`#ambient-tab-${next}`)?.focus());
  };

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
          <div className="ambient-tabs" role="tablist" aria-label="Seções do ambiente" ref={tabs} onKeyDown={onKeys}>
            {TABS.map(t => (
              <button key={t.id} id={`ambient-tab-${t.id}`} role="tab" aria-selected={tab === t.id} aria-controls="ambient-tabpanel" tabIndex={tab === t.id ? 0 : -1} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
          <div className="ambient-body" id="ambient-tabpanel" role="tabpanel" aria-labelledby={`ambient-tab-${tab}`}>
            {tab === 'scenes' && <ScenesSection onScene={office.scene} />}
            {tab === 'light' && <LightSection settings={settings} set={set} toggle={toggle} />}
            {tab === 'time' && <TimeSection settings={settings} set={set} toggle={toggle} />}
            {tab === 'sound' && <SoundSection audio={audio} />}
          </div>
          <button className="ambient-reset" onClick={office.reset}>
            Restaurar padrão
          </button>
        </section>
      )}
      {!hideButtons && (
        <div className="ambient-row">
          <button className="btn" onClick={onOverview}>
            Visão geral
          </button>
          <button className="btn" aria-expanded={full} onClick={() => (full ? onOpenChange(false) : onSection())}>
            Ambiente
          </button>
        </div>
      )}
    </div>
  );
}
