import {useEffect, useRef, type CSSProperties} from 'react';
import {CloseIcon} from '../../components/icons';
import type {AmbientAudio} from '../../state/useAmbientAudio';
import {Fader} from './Fader';

type Props = {
  audio: AmbientAudio;
  /** Rain is only audible while the rain is on in the room. */
  rainOn: boolean;
  onClose: () => void;
  onMore: () => void;
};

const METER_SEGMENTS = 8;

/** The sound control: the desk speaker drawn at the side, big faders and a power button. Sound starts only from the power button (user gesture). */
export function SpeakerPanel({audio, rainOn, onClose, onMore}: Props) {
  const power = useRef<HTMLButtonElement>(null);
  useEffect(() => power.current?.focus({preventScroll: true}), []);
  const lit = audio.playing ? Math.round(audio.music * METER_SEGMENTS) : 0;

  return (
    <section className="solo speaker" role="group" aria-label="Controle de som">
      <div className="solo-head">
        <h2>Som</h2>
        <button onClick={onClose} aria-label="Fechar controle de som">
          <CloseIcon />
        </button>
      </div>
      <div className="speaker-body">
        <div className="cabinet" aria-hidden>
          <i className="led" data-on={audio.playing} />
          <i className="tweeter" />
          <i className="woofer" data-on={audio.playing} />
        </div>
        <div className="speaker-ctl">
          <button ref={power} className="power" onClick={audio.toggle} aria-pressed={audio.playing}>
            <i />
            {audio.playing ? 'Pausar' : 'Ligar'}
          </button>
          <Fader label="Música" value={audio.music} onChange={audio.setMusic} />
          <Fader label="Ambiente" value={audio.ambient} onChange={audio.setAmbient} />
          <Fader label="Chuva" value={audio.rain} onChange={audio.setRain} disabled={!rainOn} />
        </div>
      </div>
      <div className="meter" aria-hidden>
        {Array.from({length: METER_SEGMENTS}, (_, i) => (
          <i key={i} data-lit={i < lit || undefined} data-peak={i === lit - 1 || undefined} style={{'--i': i} as CSSProperties} />
        ))}
      </div>
      <p className="note">{rainOn ? 'Com a janela fechada a chuva fica abafada.' : 'A chuva só toca com a chuva ligada.'}</p>
      <button className="btn" onClick={onMore}>
        Mais ambiente
      </button>
    </section>
  );
}
