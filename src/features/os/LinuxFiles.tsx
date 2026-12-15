import {useLayoutEffect, useRef} from 'react';
import {projects, projectLinkLabel} from '../projects/catalog';
import {profile} from '../../content/profile';
import {ArrowIcon} from '../../components/icons';
import {ChevronIcon, FolderIcon} from './icons';
import {ProjectIcon} from './ProjectIcon';
import {ProjectDetails} from '../projects/ProjectDetails';

type Props = {project: string | null; onOpen: (index: string | null) => void};

/** File manager on ~/projetos: one folder per project; opening it shows the project's README. */
export function LinuxFiles({project, onOpen}: Props) {
  const list = useRef<HTMLDivElement>(null);
  const previous = useRef<string | null>(null);
  const scroll = useRef(0);
  useLayoutEffect(() => {
    if (project === null && list.current) {
      list.current.scrollTop = scroll.current;
      if (previous.current) list.current.querySelector<HTMLButtonElement>('[data-project="' + previous.current + '"]')?.focus({preventScroll: true});
    }
  }, [project]);
  const open = (id: string) => {
    scroll.current = list.current?.scrollTop ?? 0;
    previous.current = id;
    onOpen(id);
  };
  const current = project === null ? null : projects.find(p => p.id === project);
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
          <button className="lx-path" onClick={() => onOpen(null)}>~/projetos{current ? `/${current.name}` : ''}</button>
        </div>
        {current ? (
          <article className="lx-readme">
            <ProjectIcon project={current} size={64} />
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
        ) : (
          <div className="project-browser" ref={list}>{[true, false].map(featured => <section key={String(featured)}><h3>{featured ? "Destaques" : "Mais projetos"}</h3><ul className="lx-grid">
            {projects.filter(p => !!p.featured === featured).map((p, i) => (
              <li key={p.id}>
                <button className="lx-folder" data-project={p.id} onClick={() => open(p.id)}>
                  <ProjectIcon project={p} size={52} fallback={<FolderIcon size={52} />} />
                  <span>{p.name}</span><small>{p.summary}</small><small className="project-tech">{p.stack?.flatMap(g => g.items).slice(0, 3).map(t => typeof t === "string" ? t : t.name).join(" · ")}</small>
                </button>
              </li>
            ))}
          </ul></section>)}</div>
        )}
      </div>
    </div>
  );
}
