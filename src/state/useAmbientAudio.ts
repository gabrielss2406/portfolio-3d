import {useEffect, useRef, useState} from 'react';
import {startMusic, type Music} from './music';
import {readStored, writeStored} from './storage';

const KEY = 'office.sound.v1';
const MUSIC_SCALE = 0.6;
const AMBIENT_SCALE = 0.12;
const RAIN_SCALE = 0.1;
const OPEN_CUTOFF = 9000;
const CLOSED_CUTOFF = 600;
const RAMP = 0.12;

type Graph = {ctx: AudioContext; music: GainNode; ambient: GainNode; rain: GainNode; rainFilter: BiquadFilterNode; player?: Music};

type Options = {
  onError: (message: string) => void;
  /** Rain is only heard while it is raining on screen. */
  rainOn: boolean;
  /** A closed window muffles the rain. */
  windowOpen: boolean;
};

const clamp01 = (v: unknown, fallback: number) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : fallback);

/** A looping noise source, already running (it is silent until its gain is raised). */
function noise(ctx: AudioContext, kind: 'brown' | 'white'): AudioBufferSourceNode {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = kind === 'brown' ? last * 3.5 : white;
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.start();
  return source;
}

/**
 * Three channels: music (see music.ts), room tone and rain (filtered white noise). Nothing starts without a user
 * gesture (toggle). Volumes are remembered; whether it is playing is not.
 */
export function useAmbientAudio({onError, rainOn, windowOpen}: Options) {
  const graph = useRef<Graph | null>(null);
  const [playing, setPlaying] = useState(false);
  const [music, setMusic] = useState(0.6);
  const [ambient, setAmbient] = useState(0.2);
  const [rain, setRain] = useState(0.5);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = readStored(KEY) as {music?: unknown; ambient?: unknown; rain?: unknown} | undefined;
    if (saved) {
      setMusic(clamp01(saved.music, 0.6));
      setAmbient(clamp01(saved.ambient, 0.2));
      setRain(clamp01(saved.rain, 0.5));
    }
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (hydrated) writeStored(KEY, {music, ambient, rain});
  }, [music, ambient, rain, hydrated]);

  // Push the current state into the audio graph (and again whenever it changes).
  useEffect(() => {
    const g = graph.current;
    if (!g) return;
    const now = g.ctx.currentTime;
    g.music.gain.setTargetAtTime(music * MUSIC_SCALE, now, RAMP);
    g.ambient.gain.setTargetAtTime(ambient * AMBIENT_SCALE, now, RAMP);
    g.rain.gain.setTargetAtTime(rainOn ? rain * RAIN_SCALE : 0, now, RAMP);
    g.rainFilter.frequency.setTargetAtTime(windowOpen ? OPEN_CUTOFF : CLOSED_CUTOFF, now, RAMP);
  }, [music, ambient, rain, rainOn, windowOpen, playing]);

  useEffect(
    () => () => {
      graph.current?.player?.stop();
      void graph.current?.ctx.close().catch(() => {});
    },
    [],
  );

  function build(): Graph {
    const ctx = new AudioContext();
    const musicGain = ctx.createGain();
    musicGain.gain.value = 0;
    musicGain.connect(ctx.destination);
    const ambientGain = ctx.createGain();
    ambientGain.gain.value = 0;
    noise(ctx, 'brown').connect(ambientGain).connect(ctx.destination);

    const rainHigh = ctx.createBiquadFilter();
    rainHigh.type = 'highpass';
    rainHigh.frequency.value = 600;
    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'lowpass';
    rainFilter.frequency.value = OPEN_CUTOFF;
    const rainGain = ctx.createGain();
    rainGain.gain.value = 0;
    noise(ctx, 'white').connect(rainHigh).connect(rainFilter).connect(rainGain).connect(ctx.destination);

    return {ctx, music: musicGain, ambient: ambientGain, rain: rainGain, rainFilter};
  }

  async function toggle() {
    if (playing) {
      graph.current?.player?.pause();
      await graph.current?.ctx.suspend();
      setPlaying(false);
      return;
    }
    try {
      graph.current ??= build();
      const g = graph.current;
      await g.ctx.resume();
      if (g.player) g.player.resume();
      else g.player = await startMusic(g.ctx, g.music);
      setPlaying(true);
    } catch {
      onError('Áudio indisponível neste navegador.');
    }
  }

  return {playing, music, ambient, rain, setMusic, setAmbient, setRain, toggle};
}

export type AmbientAudio = ReturnType<typeof useAmbientAudio>;
