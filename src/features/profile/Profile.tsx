import {useMemo, useState, type CSSProperties, type KeyboardEvent} from 'react';
import {profile} from '../../content/profile';

const slug = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** A stable colour per company, so the tabs of one employer look alike. */
const hue = (text: string) => [...text].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

export function About() {
  return (
    <>
      <p>{profile.about}</p>
      <p>{profile.interests}</p>
      <p>{profile.languages.join(' · ')}</p>
    </>
  );
}

/** The work history as a browser: each job is a tab (the company's initial is its favicon) and the page shows that job. */
export function Experience() {
  // The résumé keeps the PDF order; here the newest start comes first (current jobs can overlap).
  const jobs = useMemo(() => [...profile.experience].sort((a, b) => b.start.localeCompare(a.start)), []);
  const [active, setActive] = useState(0);
  const job = jobs[active];

  const go = (index: number) => {
    setActive(index);
    requestAnimationFrame(() => document.getElementById(`job-tab-${index}`)?.focus());
  };

  const onKeys = (e: KeyboardEvent) => {
    const next = e.key === 'ArrowRight' ? active + 1 : e.key === 'ArrowLeft' ? active - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? jobs.length - 1 : active;
    if (next === active) return;
    e.preventDefault();
    go((next + jobs.length) % jobs.length);
  };

  // The list runs from the newest job to the oldest, so "next" goes back in time.
  const newer = jobs[active - 1];
  const older = jobs[active + 1];

  return (
    <div className="browser">
      <div className="browser-tabs" role="tablist" aria-label="Experiências" onKeyDown={onKeys}>
        {jobs.map((j, i) => (
          <button
            key={`${j.company}/${j.role}`}
            id={`job-tab-${i}`}
            role="tab"
            aria-selected={i === active}
            aria-controls="job-page"
            tabIndex={i === active ? 0 : -1}
            title={`${j.role} · ${j.company}`}
            onClick={() => setActive(i)}
          >
            <span className={j.logo ? 'favicon logo' : 'favicon'} aria-hidden style={{'--h': hue(j.company)} as CSSProperties}>
              {j.logo ? <img src={j.logo} alt="" /> : j.company[0]}
            </span>
            <span className="tab-title">{j.role}</span>
          </button>
        ))}
      </div>
      <div className="browser-bar">
        <span className="browser-nav" aria-hidden>
          ‹ › ↻
        </span>
        <span className="address">portfolio / experiencia / {slug(job.company)}</span>
      </div>
      <article className="browser-page" id="job-page" role="tabpanel" aria-labelledby={`job-tab-${active}`} key={active}>
        <h3>{job.role}</h3>
        <p className="company">
          {job.logo && <img className="company-logo" src={job.logo} alt="" />}
          {job.company}
        </p>
        <p className="summary">{job.summary}</p>
        <p className="period">
          {job.period}
          {job.period.endsWith('atual') && <span className="now">atual</span>}
        </p>
        {job.metrics && (
          <dl className="metrics">
            {job.metrics.map(m => (
              <div key={m.label}>
                <dt>{m.value}</dt>
                <dd>{m.label}</dd>
              </div>
            ))}
          </dl>
        )}
        <ul>
          {(job.display ?? job.bullets).map(b => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        {job.stack && (
          <details className="stack">
            <summary>Tecnologias · {job.stack.reduce((n, g) => n + g.items.length, 0)}</summary>
            <dl>
              {job.stack.map(g => (
                <div key={g.label}>
                  <dt>{g.label}</dt>
                  <dd>
                    {g.items.map(it => {
                      const {name, hint} = typeof it === 'string' ? {name: it, hint: ''} : it;
                      return (
                        <span key={name} className={hint ? 'with-hint' : undefined}>
                          {name}
                          {hint && <small> - {hint}</small>}
                        </span>
                      );
                    })}
                  </dd>
                </div>
              ))}
            </dl>
          </details>
        )}
        <div className="browser-cta" role="group" aria-label="Outras experiências">
          {newer ? (
            <button className="prev" onClick={() => go(active - 1)}>
              ← <span>{newer.role}</span> <small>· {newer.company}</small>
            </button>
          ) : (
            <span />
          )}
          {older && (
            <button className="next" onClick={() => go(active + 1)}>
              <span>{older.role}</span> <small>· {older.company}</small> →
            </button>
          )}
        </div>
      </article>
    </div>
  );
}

export function Education() {
  return (
    <div className="education">
      {profile.education.map(d => (
        <article className="degree" key={d.school}>
          <span className={d.logo ? 'favicon logo' : 'favicon'} aria-hidden style={{'--h': hue(d.school)} as CSSProperties}>
            {d.logo ? <img src={d.logo} alt="" /> : d.school[0]}
          </span>
          <div>
            <h3>{d.course}</h3>
            <p className="school">{d.school}</p>
            <p className="period">
              {d.period}
              {d.status && <span className="now">{d.status}</span>}
            </p>
            {d.badge && <p className="badge">★ {d.badge}</p>}
            {d.summary && <p className="summary">{d.summary}</p>}
          </div>
        </article>
      ))}
      {profile.highlights.map(h => (
        <section key={h.label}>
          <h4>{h.label}</h4>
          <ul>
            {h.items.map(i => (
              <li key={`${i.title}/${i.year}`}>
                <span>{i.title}</span>
                {(i.issuer || i.year || i.url) && (
                  <span className="chips">
                    {i.issuer && <b>{i.issuer}</b>}
                    {i.year && <b>{i.year}</b>}
                    {i.url && (
                      <a href={i.url} target="_blank" rel="noopener noreferrer">
                        Material ↗
                      </a>
                    )}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
