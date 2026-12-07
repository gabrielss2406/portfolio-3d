import type {Project} from '../../content/profile';

/** Sections, technologies and extra links of a project; each block is omitted when the project has none. */
export function ProjectDetails({project}: {project: Project}) {
  const {sections, stack, links} = project;
  return (
    <>
      {sections?.map(sec => (
        <section key={sec.title} className="proj-section">
          <h4>{sec.title}</h4>
          <ul>
            {sec.items.map(it => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </section>
      ))}
      {stack && (
        <dl className="proj-stack">
          {stack.map(g => (
            <div key={g.label}>
              <dt>{g.label}</dt>
              <dd>{g.items.map(it => (typeof it === 'string' ? it : it.name)).join(' · ')}</dd>
            </div>
          ))}
        </dl>
      )}
      {links && (
        <p className="proj-links">
          {links.map(l => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </p>
      )}
    </>
  );
}
