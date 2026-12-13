import {DesktopNotice} from './DesktopNotice';
import {profile} from '../content/profile';
import {Projects} from '../features/projects/Projects';
import {Stack} from '../features/architecture/Stack';
import Github from '../features/github/Github';
import {Contact, Resume} from '../features/contact/Contact';
import {About, Education, Experience} from '../features/profile/Profile';

const SECTIONS = [
  ['sobre', 'Sobre'],
  ['projetos', 'Projetos'],
  ['experiencia', 'Experiência'],
  ['stack', 'Stack'],
  ['github', 'GitHub'],
  ['formacao', 'Formação'],
  ['contato', 'Contato'],
];

/** Plain-HTML version of the portfolio: same content as the panels, no 3D engine. */
export default function Classic({onExit}: {onExit: () => void}) {
  return (
    <div className="classic">
      <nav className="c-bar" aria-label="Seções">
        <span className="c-brand">{profile.name}</span>
        <div className="c-links">
          {SECTIONS.map(([id, label]) => (
            <a key={id} href={'#' + id}>
              {label}
            </a>
          ))}
        </div>
        <button className="btn" onClick={onExit}>
          Explorar em 3D
        </button>
      </nav>
      <header id="sobre" className="c-hero">
        <h1>
          {profile.name}
          <span>.</span>
        </h1>
        <p className="c-role">{profile.role}</p>
        <div className="c-hero-actions">
          <a className="btn" href="#projetos">Ver projetos</a>
          <a className="btn" href="#contato">Entrar em contato</a>
          <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">Currículo PDF</a>
        </div>
        <DesktopNotice />
        <About />
      </header>
      <section id="projetos">
        <h2>Projetos</h2>
        <div>
          <Projects />
        </div>
      </section>
      <section id="experiencia">
        <h2>Experiência</h2>
        <div>
          <Experience />
        </div>
      </section>
      <section id="stack">
        <h2>Stack</h2>
        <div>
          <Stack />
        </div>
      </section>
      <section id="github">
        <h2>GitHub</h2>
        <div>
          <Github />
        </div>
      </section>
      <section id="formacao">
        <h2>Formação</h2>
        <div>
          <Education />
        </div>
      </section>
      <section id="contato">
        <h2>Contato</h2>
        <div>
          <Contact />
          <div id="curriculo"><Resume /></div>
        </div>
      </section>
    </div>
  );
}
