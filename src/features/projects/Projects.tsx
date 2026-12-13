import {projects, projectLinkLabel} from '../projects/catalog';
import {profile} from '../../content/profile';
import {ArrowIcon} from '../../components/icons';
import {ProjectIcon} from '../os/ProjectIcon';
import {ProjectDetails} from './ProjectDetails';

export function Projects() {
  return (
    <ul className="projects">
      {projects.map(p => (
        <li key={p.id}>
          <ProjectIcon project={p} size={48} />
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <details><summary>Explorar projeto</summary><ProjectDetails project={p} /></details>
          {p.url ? (
            <a href={p.url} target="_blank" rel="noreferrer">
              {projectLinkLabel(p.url)} <ArrowIcon />
            </a>
          ) : (
            <span className="soon">Link ainda não disponível</span>
          )}
        </li>
      ))}
    </ul>
  );
}
