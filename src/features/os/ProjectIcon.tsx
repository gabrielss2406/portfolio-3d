import {useState} from 'react';
import type {Project} from '../../content/profile';

type Props = {
  project: Project;
  size: number;
  /** Shown when the project has no icon or its image fails to load. */
  fallback?: React.ReactNode;
};

/** The project's own icon when `profile.ts` provides one; otherwise the fallback (nothing by default). */
export function ProjectIcon({project, size, fallback = null}: Props) {
  const [failed, setFailed] = useState(false);
  if (!project.icon || failed) return <>{fallback}</>;
  return <img className="proj-icon" src={project.icon} alt="" width={size} height={size} onError={() => setFailed(true)} />;
}
