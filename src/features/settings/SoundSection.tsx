import type {AmbientAudio} from '../../state/useAmbientAudio';
import {percent, Slider} from './Slider';

/** Ambient room tone and rain, each with its own volume. Sound only starts from this button (user gesture). */
export function SoundSection({audio}: {audio: AmbientAudio}) {
  return (
    <>
      <button className="btn" onClick={audio.toggle} aria-pressed={audio.playing}>
        {audio.playing ? 'Pausar som' : 'Ativar som'}
      </button>
      <Slider label="Som ambiente" value={audio.ambient} display={percent(audio.ambient)} onChange={audio.setAmbient} />
      <Slider label="Chuva" value={audio.rain} display={percent(audio.rain)} onChange={audio.setRain} />
      <p className="note">A chuva só toca com a chuva ligada; com a janela fechada ela fica abafada.</p>
    </>
  );
}
