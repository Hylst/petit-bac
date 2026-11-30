// Petits sons synthétisés en Web Audio, sans fichier ni dépendance.
let ctx: AudioContext | null = null;
let muted = false;
const MUTE_KEY = "petitbac_sound_muted";

function context(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function loadMuted(): boolean {
  try {
    muted = localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    muted = false;
  }
  return muted;
}

export function isMuted(): boolean {
  return muted;
}

export function setMuted(value: boolean): void {
  muted = value;
  try {
    localStorage.setItem(MUTE_KEY, value ? "1" : "0");
  } catch {}
}

function tone(freq: number, duration: number, type: OscillatorType = "sine", gain = 0.04, delay = 0): void {
  const audio = context();
  if (!audio) return;
  const start = audio.currentTime + delay;
  const osc = audio.createOscillator();
  const amp = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(amp);
  amp.connect(audio.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export type SoundName = "reveal" | "tick" | "bac" | "submit" | "success" | "error" | "click";

export function playSound(name: SoundName): void {
  if (muted) return;
  switch (name) {
    case "reveal":
      tone(392, 0.12, "triangle", 0.045);
      tone(523, 0.12, "triangle", 0.045, 0.1);
      tone(659, 0.18, "triangle", 0.045, 0.2);
      break;
    case "tick":
      tone(880, 0.05, "square", 0.025);
      break;
    case "bac":
      tone(523, 0.1, "square", 0.04);
      tone(784, 0.16, "square", 0.04, 0.1);
      break;
    case "submit":
      tone(440, 0.06, "sine", 0.03);
      break;
    case "success":
      [523, 659, 784].forEach((f, i) => tone(f, 0.22, "sine", 0.04, i * 0.08));
      break;
    case "error":
      tone(196, 0.18, "sawtooth", 0.03);
      break;
    case "click":
      tone(660, 0.04, "sine", 0.02);
      break;
  }
}
