import {useState} from 'react';
import {Terminal} from '../terminal/Terminal';
import {BatteryIcon, FolderIcon, TerminalIcon, WifiIcon} from './icons';
import {LinuxFiles} from './LinuxFiles';
import {clockDate, clockTime, useClock} from './useClock';

type App = 'files' | 'terminal';
type Props = {
  terminal: React.ComponentProps<typeof Terminal>;
  /** Standalone (not mounted on the 3D monitor): drawn with its own bezel. */
  framed?: boolean;
};

const APPS: {id: App; label: string; Icon: typeof FolderIcon}[] = [
  {id: 'files', label: 'Arquivos', Icon: FolderIcon},
  {id: 'terminal', label: 'Terminal', Icon: TerminalIcon},
];

/** A GNOME-style Linux desktop: top bar, dock, and one window at a time (Files or Terminal). */
export function LinuxDesktop({terminal, framed}: Props) {
  const [app, setApp] = useState<App | null>('files');
  const [project, setProject] = useState<number | null>(null);
  const now = useClock();
  const title = APPS.find(a => a.id === app)?.label;

  return (
    <div className={'linux' + (framed ? ' framed' : '')}>
      <div className="lx-top">
        <button className="lx-act" onClick={() => setApp(null)}>
          Atividades
        </button>
        <span>
          {clockDate(now)} {clockTime(now)}
        </span>
        <span className="lx-tray">
          <WifiIcon />
          <BatteryIcon />
        </span>
      </div>
      <div className="lx-main">
        <div className="lx-dock" role="toolbar" aria-orientation="vertical" aria-label="Aplicativos">
          {APPS.map(({id, label, Icon}) => (
            <button key={id} className="lx-app" aria-pressed={app === id} aria-label={label} onClick={() => setApp(id)}>
              <Icon />
            </button>
          ))}
        </div>
        <div className="lx-desk">
          {app && (
            <section className="lx-win" aria-label={title}>
              <div className="lx-bar">
                <span />
                <h2>{title}</h2>
                <span className="lx-ctl">
                  <i aria-hidden />
                  <i aria-hidden />
                  <button onClick={() => setApp(null)} aria-label="Fechar janela" />
                </span>
              </div>
              {app === 'files' ? <LinuxFiles project={project} onOpen={setProject} /> : <Terminal {...terminal} />}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
