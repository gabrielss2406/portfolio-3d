import {SCENES} from '../../domain/ambient';

/** One-click moods that set light, window and time together. */
export function ScenesSection({onScene}: {onScene: (id: string) => void}) {
  return (
    <div className="scenes">
      {SCENES.map(s => (
        <button key={s.id} className="btn" onClick={() => onScene(s.id)}>
          {s.label}
        </button>
      ))}
    </div>
  );
}
