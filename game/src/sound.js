// sound.js — every noise the game makes, synthesised with WebAudio.
// No audio files: a find chimes higher as your streak grows, a mistake
// thuds, the last seconds tick, and clearing a scene plays a little fanfare.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16, slideTo = null) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t = ac.currentTime + at;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export const sound = {
  get muted() { return muted; },
  toggleMute() {
    muted = !muted;
    return muted;
  },
  unlock() { ensure(); },
  // A find: two notes, climbing a pentatonic ladder with the streak.
  found(streak) {
    const ladder = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5];
    const base = ladder[Math.min(streak, ladder.length - 1)];
    tone(base, 0, 0.22, 'sine', 0.18);
    tone(base * 1.5, 0.07, 0.3, 'sine', 0.14);
    tone(base * 2, 0.07, 0.18, 'triangle', 0.06);
  },
  mistake() {
    tone(160, 0, 0.25, 'triangle', 0.2, 90);
    tone(84, 0, 0.3, 'sine', 0.16, 60);
  },
  hint() {
    tone(1568, 0, 0.35, 'sine', 0.1);
    tone(2093, 0.09, 0.4, 'sine', 0.08);
    tone(2637, 0.18, 0.45, 'sine', 0.06);
  },
  tick() { tone(1174.7, 0, 0.07, 'square', 0.045); },
  click() { tone(740, 0, 0.08, 'triangle', 0.08); },
  clear() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.11, 0.42, 'triangle', 0.16));
    tone(1318.5, 0.46, 0.6, 'sine', 0.14);
  },
  over() {
    [392, 329.63, 261.63].forEach((f, i) => tone(f, i * 0.16, 0.4, 'triangle', 0.15));
  },
};
