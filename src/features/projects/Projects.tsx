import {profile} from '../../content/profile';
import {ArrowIcon} from '../../components/icons';
import {ProjectIcon} from '../os/ProjectIcon';
import {ProjectDetails} from './ProjectDetails';

export function Projects() {
  return (
    <ul className="projects">
      {profile.projects.map(p => (
        <li key={p.name}>
          <ProjectIcon project={p} size={48} />
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <ProjectDetails project={p} />
          {p.url ? (
            <a href={p.url} target="_blank" rel="noreferrer">
              Visitar projeto <ArrowIcon />
            </a>
          ) : (
            <span className="soon">Link ainda não disponível</span>
          )}
        </li>
      ))}
    </ul>
  );
}
