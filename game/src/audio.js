// Synthesized WebAudio: paper, brass and moonlight. No audio files.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.08, slide = 0) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur);
}

function noise(dur, gain = 0.05, freq = 1800) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const len = Math.floor(ac.sampleRate * dur);
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  const amp = ac.createGain();
  amp.gain.value = gain;
  src.connect(filter).connect(amp).connect(ac.destination);
  src.start();
}

export const sfx = {
  card: () => noise(0.12, 0.06, 2400),
  hit: () => { tone(160, 0.16, 'triangle', 0.12, -90); noise(0.08, 0.05, 900); },
  block: () => tone(520, 0.14, 'sine', 0.07, 160),
  hurt: () => tone(110, 0.25, 'sawtooth', 0.06, -50),
  coin: () => { tone(1180, 0.1, 'square', 0.035); setTimeout(() => tone(1560, 0.16, 'square', 0.03), 70); },
  bell: () => tone(880, 0.5, 'sine', 0.06, -40),
  turn: () => tone(392, 0.18, 'triangle', 0.06, 60),
  win: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.4, 'triangle', 0.07), i * 140)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => setTimeout(() => tone(f, 0.45, 'triangle', 0.07), i * 170)),
};
