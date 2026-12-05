import {profile} from '../../content/profile';
import {SERVERS} from '../../domain/sections';

/** Whole stack grouped by area; used by classic mode (the 3D view shows one server at a time). */
export function Stack() {
  return (
    <div className="stack-groups">
      {SERVERS.map(s => (
        <div key={s.key}>
          <h3>{s.label}</h3>
          <ul className="tags">
            {profile.stack[s.key].map(t => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
