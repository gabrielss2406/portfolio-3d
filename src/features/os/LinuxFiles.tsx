import {profile} from '../../content/profile';
import {ArrowIcon} from '../../components/icons';
import {ChevronIcon, FolderIcon} from './icons';
import {ProjectIcon} from './ProjectIcon';
import {ProjectDetails} from '../projects/ProjectDetails';

type Props = {project: number | null; onOpen: (index: number | null) => void};

/** File manager on ~/projetos: one folder per project; opening it shows the project's README. */
export function LinuxFiles({project, onOpen}: Props) {
  const current = project === null ? null : profile.projects[project];
  return (
    <div className="lx-files">
      <aside className="lx-side" aria-label="Locais">
        <span>Pasta pessoal</span>
        <span className="on">Projetos</span>
      </aside>
      <div className="lx-pane">
        <div className="lx-toolbar">
          <button className="lx-nav" onClick={() => onOpen(null)} disabled={project === null} aria-label="Voltar">
            <ChevronIcon />
          </button>
          <span className="lx-nav off" aria-hidden>
            <ChevronIcon dir="right" />
          </span>
          <span className="lx-path">~/projetos{current ? `/${current.name}` : ''}</span>
        </div>
        {current ? (
          <article className="lx-readme">
            <ProjectIcon project={current} size={64} />
            <h2>{current.name}</h2>
            <p>{current.description}</p>
            <ProjectDetails project={current} />
            {current.url ? (
              <a className="cta" href={current.url} target="_blank" rel="noreferrer">
                Visitar projeto <ArrowIcon />
              </a>
            ) : (
              <p className="soon">Link ainda não disponível</p>
            )}
          </article>
        ) : (
          <ul className="lx-grid">
            {profile.projects.map((p, i) => (
              <li key={p.name}>
                <button className="lx-folder" onClick={() => onOpen(i)}>
                  <ProjectIcon project={p} size={52} fallback={<FolderIcon size={52} />} />
                  <span>{p.name}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
