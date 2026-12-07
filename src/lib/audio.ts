import type { TileMilestone } from '../types';

let ctx: AudioContext | null = null;
let pianoTone: PeriodicWave | null = null;
let lastMergeAt = -Infinity;

// Do mayor pentatónica, en la tonalidad de Petal Chill.
const PLUCK_NOTES = [261.63, 293.66, 329.63, 392, 440, 523.25];
const MERGE_INTERVALS = [1100, 720, 460, 300, 185];
const pluckBuffers = new Map<number, AudioBuffer>();

const getContext = (): AudioContext | null => {
  if (ctx) return ctx;
  const AudioCtx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  ctx = new AudioCtx();
  return ctx;
};

const playNotes = (notes: number[], duration: number, volume: number, spacing: number): void => {
  try {
    const audio = getContext();
    if (!audio) return;
    if (audio.state === 'suspended') void audio.resume().catch(() => {});

    const tone = (pianoTone ??= audio.createPeriodicWave(
      new Float32Array(4),
      new Float32Array([0, 1, 0.22, 0.07])
    ));
    const now = audio.currentTime;
    notes.forEach((frequency, index) => {
      const start = now + index * spacing;
      const end = start + duration;
      const osc = audio.createOscillator();
      const gain = audio.createGain();

      osc.setPeriodicWave(tone);
      osc.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(volume, start + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);

      osc.connect(gain);
      gain.connect(audio.destination);
      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };
      osc.start(start);
      osc.stop(end);
    });
  } catch {
    // restricciones de autoplay: se ignoran
  }
};

const playPluck = (frequency: number, volume: number): void => {
  const audio = getContext();
  if (!audio) return;
  if (audio.state === 'suspended') void audio.resume().catch(() => {});

  let buffer = pluckBuffers.get(frequency);
  if (!buffer) {
    const duration = 0.42;
    buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * duration), audio.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) {
      const time = i / audio.sampleRate;
      const phase = 2 * Math.PI * frequency * time;
      const envelope = (1 - Math.exp(-time * 210)) * Math.exp(-time * 8) * Math.min(1, (duration - time) / 0.08);
      const string = 0.74 * Math.sin(phase)
        + 0.22 * Math.exp(-time * 11) * Math.sin(phase * 2.002)
        + 0.12 * Math.exp(-time * 22) * Math.sin(phase * 3.007)
        + 0.06 * Math.exp(-time * 38) * Math.sin(phase * 4.016);
      samples[i] = envelope * string;
    }
    pluckBuffers.set(frequency, buffer);
  }

  const source = audio.createBufferSource();
  const gain = audio.createGain();
  source.buffer = buffer;
  gain.gain.value = volume;
  source.connect(gain);
  gain.connect(audio.destination);
  source.onended = () => {
    source.disconnect();
    gain.disconnect();
  };
  source.start();
};

export const resetMergeRhythm = (): void => {
  lastMergeAt = -Infinity;
};

/** Las fusiones próximas entre sí suben por una escala pentatónica. */
export const playTileSound = (isMerge = false): void => {
  let noteIndex = 0;
  if (isMerge) {
    const now = performance.now();
    const interval = now - lastMergeAt;
    lastMergeAt = now;
    noteIndex = MERGE_INTERVALS.filter((threshold) => interval <= threshold).length;
  }
  try {
    playPluck(PLUCK_NOTES[noteIndex], isMerge ? 0.12 : 0.035);
  } catch {
    // restricciones de autoplay: se ignoran
  }
};

const MILESTONE_NOTES: Record<TileMilestone, number[]> = {
  512: [392, 493.88, 587.33],
  1024: [392, 493.88, 587.33, 659.25],
  2048: [392, 523.25, 659.25, 783.99, 1046.5],
};

export const playMilestoneSound = (milestone: TileMilestone): void => {
  lastMergeAt = performance.now();
  playNotes(MILESTONE_NOTES[milestone], 0.48, 0.065, 0.075);
};
