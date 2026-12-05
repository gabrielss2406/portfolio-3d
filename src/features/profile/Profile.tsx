import {profile} from '../../content/profile';

export function About() {
  return (
    <>
      <p>{profile.about}</p>
      <p>{profile.interests}</p>
      <p>{profile.languages.join(' · ')}</p>
    </>
  );
}

export function Experience() {
  return (
    <div className="timeline">
      {profile.experience.map(job => (
        <article key={`${job.company}/${job.role}`}>
          <h3>
            {job.role} <span>· {job.company}</span>
          </h3>
          <p className="period">{job.period}</p>
          <ul>
            {job.bullets.map(b => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function Education() {
  return (
    <div className="timeline">
      {profile.education.map(d => (
        <article key={d.school}>
          <h3>
            {d.course} <span>· {d.school}</span>
          </h3>
          <p className="period">{d.period}</p>
        </article>
      ))}
      {profile.highlights.map(h => (
        <article key={h.label}>
          <h3>{h.label}</h3>
          <ul>
            {h.items.map(i => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
