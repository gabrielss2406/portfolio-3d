import Office from '../components/Office';
import {profile} from '../content/profile';

const SITE = 'https://gabrielsiqueira.dev.br';

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  url: SITE,
  address: {'@type': 'PostalAddress', addressLocality: profile.location},
  sameAs: [profile.github, profile.linkedin],
};

/** Same text the classic mode shows, present in the server HTML so crawlers see it before the 3D app mounts. */
export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(personLd)}} />
      <Office />
      <section className="sr-only" style={{position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)'}}>
        <h1>{profile.name}</h1>
        <p>{profile.role}</p>
        <p>{profile.about}</p>
        <h2>Projetos</h2>
        <ul>
          {profile.projects.map(p => (
            <li key={p.name}>
              <a href={p.url}>{p.name}</a>: {p.description}
              {p.links?.map(l => (
                <a key={l.href} href={l.href}>
                  {' '}
                  {l.label}
                </a>
              ))}
            </li>
          ))}
        </ul>
        <h2>Contato</h2>
        <p>
          <a href={profile.github}>GitHub</a> · <a href={profile.linkedin}>LinkedIn</a>
        </p>
      </section>
    </>
  );
}
