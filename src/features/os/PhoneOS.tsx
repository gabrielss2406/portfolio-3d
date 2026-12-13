import {projects, projectLinkLabel} from '../projects/catalog';
import {useState} from 'react';
import {profile} from '../../content/profile';
import {ArrowIcon} from '../../components/icons';
import {Contact} from '../contact/Contact';
import {BatteryIcon, ChevronIcon, FolderIcon, MailIcon, SignalIcon, UserIcon, WifiIcon} from './icons';
import {ProjectIcon} from './ProjectIcon';
import {ProjectDetails} from '../projects/ProjectDetails';
import {clockTime, useClock} from './useClock';

type App = 'projects' | 'about' | 'contact';

const APPS: {id: App; label: string; Icon: typeof FolderIcon}[] = [
  {id: 'projects', label: 'Projetos', Icon: FolderIcon},
  {id: 'about', label: 'Sobre', Icon: UserIcon},
  {id: 'contact', label: 'Contato', Icon: MailIcon},
];

function ProjectList({project, onOpen}: {project: string | null; onOpen: (i: string) => void}) {
  const current = project === null ? null : projects.find(p => p.id === project);
  if (current)
    return (
      <article className="ph-detail">
        <ProjectIcon project={current} size={72} />
        <h2>{current.name}</h2>
        <p>{current.description}</p>
        <ProjectDetails project={current} />
        {current.url ? (
          <a className="cta" href={current.url} target="_blank" rel="noreferrer">
            {projectLinkLabel(current.url)} <ArrowIcon />
          </a>
        ) : (
          <p className="soon">Link ainda não disponível</p>
        )}
      </article>
    );
  return (
    <ul className="ph-list">
      {projects.map((p, i) => (
        <li key={p.id}>
          <button onClick={() => onOpen(p.id)}>
            <ProjectIcon project={p} size={44} />
            <span>
              <strong>{p.name}</strong>
              <small>{p.summary}</small>
            </span>
            <ChevronIcon dir="right" />
          </button>
        </li>
      ))}
    </ul>
  );
}

/** A phone: home screen with apps, each with an app bar and a back button; the bottom pill goes home. */
export function PhoneOS() {
  const [app, setApp] = useState<App | null>('projects');
  const [project, setProject] = useState<string | null>(null);
  const now = useClock();
  const current = APPS.find(a => a.id === app);

  const back = () => (app === 'projects' && project !== null ? setProject(null) : setApp(null));
  const home = () => {
    setApp(null);
    setProject(null);
  };

  return (
    <div className="phone" role="dialog" aria-label="Celular">
      <div className="ph-screen">
        <div className="ph-status">
          <span>{clockTime(now)}</span>
          <span className="ph-icons">
            <SignalIcon />
            <WifiIcon />
            <BatteryIcon />
          </span>
        </div>
        {current ? (
          <div className="ph-app" key={`${app}-${project}`}>
            <div className="ph-bar">
              <button onClick={back} aria-label="Voltar">
                <ChevronIcon size={22} />
              </button>
              <h2>{current.label}</h2>
            </div>
            <div className="ph-body">
              {app === 'projects' && <ProjectList project={project} onOpen={setProject} />}
              {app === 'about' && <p>{profile.about}</p>}
              {app === 'contact' && <Contact />}
            </div>
          </div>
        ) : (
          <div className="ph-home">
            {APPS.map(({id, label, Icon}) => (
              <button key={id} className="ph-icon" onClick={() => setApp(id)}>
                <i>
                  <Icon size={28} />
                </i>
                {label}
              </button>
            ))}
          </div>
        )}
        <button className="ph-nav" onClick={home} aria-label="Início">
          <span />
        </button>
      </div>
    </div>
  );
}
