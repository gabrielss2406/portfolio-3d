import {SCENES} from '../../domain/ambient';

/** One-click moods that set light, window and time together. */
export function ScenesSection({onScene}: {onScene: (id: string) => void}) {
  return (
    <div className="scene-grid">
      {SCENES.map(s => (
        <button key={s.id} className="scene-card" onClick={() => onScene(s.id)}>
          <strong>{s.label}</strong>
          <span>{s.hint}</span>
        </button>
      ))}
    </div>
  );
}
