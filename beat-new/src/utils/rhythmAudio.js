// Real synthesized acoustic Djembe rhythm loop (zero external MP3 dependencies)
// Plays authentic Bass / Tone / Slap percussion pattern when user toggles Sound ON.

let audioCtx = null;
let intervalId = null;
let step = 0;

function playDjembeHit(ctx, type, time) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  if (type === 'bass') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, time);
    osc.frequency.exponentialRampToValueAtTime(52, time + 0.14);
    gain.gain.setValueAtTime(0.32, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.25);
  } else if (type === 'tone') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, time);
    osc.frequency.exponentialRampToValueAtTime(145, time + 0.08);
    gain.gain.setValueAtTime(0.22, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.13);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.14);
  } else if (type === 'slap') {
    // Filtered noise burst for crisp hand slap
    const bufferSize = Math.floor(ctx.sampleRate * 0.07);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1450, time);
    filter.Q.setValueAtTime(1.8, time);

    const ngain = ctx.createGain();
    ngain.gain.setValueAtTime(0.24, time);
    ngain.gain.exponentialRampToValueAtTime(0.001, time + 0.08);

    noise.connect(filter);
    filter.connect(ngain);
    ngain.connect(ctx.destination);
    noise.start(time);
  } else if (type === 'shaker') {
    const bufferSize = Math.floor(ctx.sampleRate * 0.035);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(5200, time);

    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.06, time);
    sg.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

    noise.connect(filter);
    filter.connect(sg);
    sg.connect(ctx.destination);
    noise.start(time);
  }
}

// 16-step West African / Fusion Djembe groove @ 112 BPM
const PATTERN = [
  ['bass', 'shaker'],
  ['shaker'],
  ['tone'],
  ['slap', 'shaker'],
  ['bass'],
  ['shaker'],
  ['tone', 'shaker'],
  ['tone'],
  ['bass', 'shaker'],
  ['slap'],
  ['shaker'],
  ['tone', 'shaker'],
  ['bass'],
  ['shaker'],
  ['slap', 'shaker'],
  ['tone'],
];

export function startBeatLoop() {
  if (intervalId !== null) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const sixteenthMs = (60 / 112 / 4) * 1000;
  step = 0;

  const tick = () => {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const hits = PATTERN[step % PATTERN.length];
    hits.forEach((h) => playDjembeHit(audioCtx, h, now));
    step = (step + 1) % PATTERN.length;
  };

  tick();
  intervalId = window.setInterval(tick, sixteenthMs);
}

export function stopBeatLoop() {
  if (intervalId !== null) {
    window.clearInterval(intervalId);
    intervalId = null;
  }
}

export function playClickTick() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) return; // only play tick once audio unlocked
    if (audioCtx.state !== 'running') return;
    playDjembeHit(audioCtx, 'tone', audioCtx.currentTime);
  } catch {
    // ignore
  }
}
