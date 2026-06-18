/**
 * Lightweight synthesized sound effects via the Web Audio API — no asset files.
 * Volume is gated by the SFX setting (call `setSfxVolume` when settings change).
 * The AudioContext is created lazily on first play (after a user gesture).
 */
let ctx: AudioContext | null = null;
let sfxVolume = 0.7;

export function setSfxVolume(v: number) {
  sfxVolume = Math.max(0, Math.min(1, v));
}

function ac(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  return ctx;
}

/** Play a short tone with a percussive envelope. */
function tone(freq: number, durMs: number, type: OscillatorType, vol: number, slideTo?: number) {
  const a = ac();
  if (!a || sfxVolume <= 0) return;
  const now = a.currentTime;
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(1, slideTo), now + durMs / 1000);
  const peak = vol * sfxVolume;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durMs / 1000);
  osc.connect(gain).connect(a.destination);
  osc.start(now);
  osc.stop(now + durMs / 1000 + 0.02);
}

export const sfx = {
  click: () => tone(420, 70, 'triangle', 0.18),
  gain: () => {
    tone(660, 120, 'sine', 0.22);
    setTimeout(() => tone(880, 140, 'sine', 0.2), 90);
  },
  loss: () => tone(300, 200, 'sawtooth', 0.18, 150),
  /** Dramatic low sting for the daily major decision / big hits. */
  sting: () => {
    tone(180, 300, 'sawtooth', 0.16, 90);
    setTimeout(() => tone(120, 360, 'sine', 0.18, 70), 60);
  },
  win: () => {
    [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 200, 'sine', 0.2), i * 110));
  },
  lose: () => tone(220, 600, 'sawtooth', 0.2, 70),
};
