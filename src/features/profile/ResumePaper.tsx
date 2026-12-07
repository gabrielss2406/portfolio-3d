import {highlightText, profile, type Job} from '../../content/profile';

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '');

/** The first four jobs fit on page 1 of the PDF; the rest continue on page 2. */
const PAGE_1_JOBS = 4;

const Entry = ({job}: {job: Job}) => (
  <div className="rp-entry">
    <p className="rp-line">
      <b>
        {job.company} | {job.role}
      </b>
      <span> | </span>
      <i>{job.period}</i>
    </p>
    <ul>
      {job.bullets.map(b => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  </div>
);

const Section = ({title, children}: {title: string; children: React.ReactNode}) => (
  <section className="rp-section">
    <h3>{title}</h3>
    {children}
  </section>
);

/** The résumé drawn like the PDF (two sheets, same sections and order), as paper on the office's dark UI. */
export function ResumePaper() {
  const p = profile;
  const contact = [
    p.location,
    <a key="mail" href={`mailto:${p.email}`}>
      {p.email}
    </a>,
    <a key="in" href={p.linkedin} target="_blank" rel="noreferrer">
      {bare(p.linkedin)}
    </a>,
    <a key="gh" href={p.github} target="_blank" rel="noreferrer">
      {bare(p.github)}
    </a>,
    <a key="site" href={p.website} target="_blank" rel="noreferrer">
      {bare(p.website)}
    </a>,
  ];
  const projects = p.projects.filter(x => x.resume);

  return (
    <div className="resume-paper">
      <article className="rp-sheet" aria-label="Currículo, página 1">
        <header className="rp-head">
          <h2>{p.name}</h2>
          <p className="rp-headline">{p.headline}</p>
          <p className="rp-contact">
            {contact.map((c, i) => (
              <span key={i}>
                {i > 0 && ' | '}
                {c}
              </span>
            ))}
          </p>
        </header>
        <Section title="Resumo profissional">
          <p>{p.about}</p>
        </Section>
        <Section title="Competências técnicas">
          {p.skills.map(s => (
            <p key={s.label} className="rp-skill">
              <b>{s.label}:</b> {s.items}
            </p>
          ))}
        </Section>
        <Section title="Experiência profissional">
          {p.experience.slice(0, PAGE_1_JOBS).map(j => (
            <Entry key={`${j.company}/${j.role}`} job={j} />
          ))}
        </Section>
        <footer className="rp-foot">{p.name} | 1</footer>
      </article>

      <article className="rp-sheet" aria-label="Currículo, página 2">
        <div className="rp-entries">
          {p.experience.slice(PAGE_1_JOBS).map(j => (
            <Entry key={`${j.company}/${j.role}`} job={j} />
          ))}
        </div>
        <Section title="Projetos selecionados">
          {projects.map(x => (
            <div className="rp-entry" key={x.name}>
              <p className="rp-line">
                <b>{x.resume!.title}</b>
              </p>
              <ul>
                {x.resume!.bullets.map(b => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
        <Section title="Formação acadêmica">
          {p.education.map(d => (
            <p key={d.school} className="rp-skill">
              <b>{d.school}</b> | {d.course} | {d.period}
            </p>
          ))}
        </Section>
        <Section title="Certificações e destaques">
          {p.highlights.map(h => (
            <p key={h.label} className="rp-skill">
              <b>{h.label}:</b> {h.items.map(highlightText).join('; ')}.
            </p>
          ))}
        </Section>
        <Section title="Idiomas">
          {p.languages.map(l => {
            const [name, level] = l.split(': ');
            return (
              <p key={l} className="rp-skill">
                <b>{name}:</b> {level}
              </p>
            );
          })}
        </Section>
        <footer className="rp-foot">{p.name} | 2</footer>
      </article>
    </div>
  );
}
