/**
 * Background music. Plays the files listed in /audio/playlist.json when there are any (put licensed or your own
 * tracks in public/audio); otherwise, or if a file fails, a lo-fi loop synthesised with Web Audio (no assets, no licence).
 */
export type Music = {stop: () => void; pause: () => void; resume: () => void};

const BPM = 72;
const BEAT = 60 / BPM;
// Cmaj7, Am7, Dm7, G7 as MIDI notes, and a C major pentatonic for the little melody.
const CHORDS = [
  [48, 52, 55, 59],
  [45, 48, 52, 55],
  [50, 53, 57, 60],
  [43, 47, 50, 53],
];
const SCALE = [60, 62, 64, 67, 69, 72];
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

async function loadPlaylist(): Promise<string[]> {
  try {
    const res = await fetch('/audio/playlist.json');
    if (!res.ok) return [];
    const list: unknown = await res.json();
    // Plain file names only, so the list can never point outside /audio.
    return Array.isArray(list) ? list.filter((t): t is string => typeof t === 'string' && /^[\w .()-]+\.(mp3|ogg|m4a|wav)$/i.test(t)) : [];
  } catch {
    return [];
  }
}

function lofi(ctx: AudioContext, out: AudioNode): Music {
  const bus = ctx.createGain();
  const tone = ctx.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 2200;
  bus.connect(tone).connect(out);
  const echo = ctx.createDelay(1);
  echo.delayTime.value = BEAT * 0.75;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.3;
  tone.connect(echo).connect(feedback).connect(echo);
  echo.connect(out);

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  noise.getChannelData(0).forEach((_, i, d) => (d[i] = Math.random() * 2 - 1));

  const envelope = (t: number, peak: number, attack: number, length: number) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + length);
    return g;
  };
  const note = (midi: number, t: number, length: number, type: OscillatorType, peak: number, attack = 0.02) => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = hz(midi);
    osc.detune.value = (Math.random() - 0.5) * 14;
    osc.connect(envelope(t, peak, attack, length)).connect(bus);
    osc.start(t);
    osc.stop(t + length + 0.05);
  };
  const hit = (t: number, filter: BiquadFilterType, freq: number, peak: number, length: number) => {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const f = ctx.createBiquadFilter();
    f.type = filter;
    f.frequency.value = freq;
    src.connect(f).connect(envelope(t, peak, 0.002, length)).connect(bus);
    src.start(t);
    src.stop(t + length + 0.05);
  };
  const kick = (t: number) => {
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(130, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    osc.connect(envelope(t, 0.55, 0.003, 0.28)).connect(bus);
    osc.start(t);
    osc.stop(t + 0.35);
  };

  // One step is an eighth note; the odd ones are pushed late for the lazy swing.
  const play = (step: number, t0: number) => {
    const t = t0 + (step % 2 ? BEAT * 0.08 : 0);
    const bar = step % 8;
    const chord = CHORDS[Math.floor(step / 8) % CHORDS.length];
    if (bar === 0) {
      chord.forEach(m => note(m + 12, t, BEAT * 4, 'triangle', 0.045, 0.25));
      note(chord[0] - 12, t, BEAT * 1.9, 'sine', 0.2);
    }
    if (bar === 0 || bar === 5) kick(t);
    if (bar === 2 || bar === 6) hit(t, 'bandpass', 1800, 0.16, 0.16);
    hit(t, 'highpass', 7000, step % 2 ? 0.025 : 0.05, 0.05);
    if (step % 2 === 0 && Math.random() < 0.35) note(SCALE[Math.floor(Math.random() * SCALE.length)], t, BEAT * 0.9, 'sine', 0.07);
  };

  let step = 0;
  let next = ctx.currentTime + 0.1;
  // Looks ahead a little; while the context is suspended its clock stands still, so the music pauses with it.
  const timer = setInterval(() => {
    while (next < ctx.currentTime + 0.3) {
      play(step++, next);
      next += BEAT / 2;
    }
  }, 100);
  return {stop: () => clearInterval(timer), pause: () => {}, resume: () => {}};
}

function files(ctx: AudioContext, out: AudioNode, tracks: string[], onFail: () => void): Music {
  const el = new Audio();
  let index = 0;
  const load = () => {
    el.src = `/audio/${encodeURIComponent(tracks[index % tracks.length])}`;
    return el.play();
  };
  el.addEventListener('ended', () => {
    index++;
    load().catch(onFail);
  });
  el.addEventListener('error', onFail);
  ctx.createMediaElementSource(el).connect(out);
  load().catch(onFail);
  return {
    stop: () => {
      el.pause();
      el.removeAttribute('src');
    },
    pause: () => el.pause(),
    resume: () => void el.play().catch(onFail),
  };
}

/** Starts the music into `out`: the playlist when there is one, the synthesised loop otherwise or when a file fails. */
export async function startMusic(ctx: AudioContext, out: AudioNode): Promise<Music> {
  const tracks = await loadPlaylist();
  if (!tracks.length) return lofi(ctx, out);
  let current: Music;
  let failed = false;
  const fallback = () => {
    if (failed) return;
    failed = true;
    current.stop();
    current = lofi(ctx, out);
  };
  current = files(ctx, out, tracks, fallback);
  return {stop: () => current.stop(), pause: () => current.pause(), resume: () => current.resume()};
}
