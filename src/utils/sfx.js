let sfxEnabled = false;
let audioCtx = null;

export function isSfxEnabled() {
  return sfxEnabled;
}

export function setSfxEnabled(next) {
  sfxEnabled = Boolean(next);
  if (sfxEnabled) sfx.open();
}

function playTone(freq, dur = 0.06, type = 'square', vol = 0.032, delay = 0) {
  if (!sfxEnabled) return;
  try {
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioContextCtor();
    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + dur);
  } catch {
    // Ignore autoplay lock errors before user interaction
  }
}

export const sfx = {
  click: () => playTone(620, 0.045, 'square', 0.026),
  open: () => {
    playTone(440, 0.06, 'triangle', 0.038, 0);
    playTone(660, 0.08, 'triangle', 0.038, 0.055);
  },
  close: () => playTone(280, 0.06, 'square', 0.024),
  parryPerfect: () => {
    playTone(587.3, 0.08, 'triangle', 0.048, 0);
    playTone(880, 0.12, 'triangle', 0.048, 0.06);
    playTone(1174.6, 0.18, 'sine', 0.048, 0.12);
  },
  parryMiss: () => playTone(145, 0.14, 'sawtooth', 0.032),
  dex: () => {
    playTone(520, 0.04, 'square', 0.024, 0);
    playTone(780, 0.05, 'square', 0.024, 0.045);
  },
};
