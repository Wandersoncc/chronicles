import type { AmbientTheme } from "@/content/audio";

/**
 * Procedural ambient-music engine built on the Web Audio API.
 *
 * Everything is synthesised in the browser — no sample files, no third-party
 * tracks — so the music is original and carries no licensing risk. Each region
 * supplies an `AmbientTheme` (root note, scale, pace, timbre, mood) and the
 * engine renders a slow pad chord plus a gentle, semi-random melodic motif.
 *
 * The engine never starts on its own: audio only begins after the user
 * explicitly enables it, satisfying browser autoplay policies.
 */

type TimbreOsc = OscillatorType;

const TIMBRE_MAP: Record<AmbientTheme["timbre"], TimbreOsc> = {
  harp: "triangle",
  flute: "sine",
  strings: "sawtooth",
  piano: "triangle",
  bells: "sine",
};

const COLOR_CHORD: Record<AmbientTheme["color"], number[]> = {
  warm: [0, 4, 7, 11], // maj7
  mysterious: [0, 3, 7, 10], // min7
  serene: [0, 4, 7, 9], // maj6
  hopeful: [0, 4, 7, 14], // add9
  industrious: [0, 3, 7, 12], // min oct
};

function midiRatio(semitones: number): number {
  return Math.pow(2, semitones / 12);
}

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private padGain: GainNode | null = null;
  private padOscs: OscillatorNode[] = [];
  private melodyTimer: ReturnType<typeof setTimeout> | null = null;
  private currentTheme: AmbientTheme | null = null;
  private _volume = 0.5;
  private _running = false;

  get running(): boolean {
    return this._running;
  }

  get volume(): number {
    return this._volume;
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = this._volume;
      this.master.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  /** Must be called from a user gesture (click/keydown). */
  async start(theme: AmbientTheme): Promise<void> {
    const ctx = this.ensureContext();
    if (ctx.state === "suspended") {
      await ctx.resume();
    }
    this._running = true;
    this.playTheme(theme);
  }

  setVolume(v: number): void {
    this._volume = Math.max(0, Math.min(1, v));
    if (this.master && this.ctx) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setTargetAtTime(
        this._volume,
        this.ctx.currentTime,
        0.1,
      );
    }
  }

  /** Crossfade to a new region theme. No-op if not running. */
  transitionTo(theme: AmbientTheme): void {
    if (!this._running || !this.ctx) {
      this.currentTheme = theme;
      return;
    }
    if (this.currentTheme?.id === theme.id) return;
    this.playTheme(theme);
  }

  stop(): void {
    this._running = false;
    this.clearMelody();
    this.fadeOutPad(0.6);
  }

  /** Short, gentle UI feedback tone (hover/click). Independent of music. */
  blip(kind: "hover" | "select" | "page" = "hover"): void {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const freq =
      kind === "select" ? 880 : kind === "page" ? 523.25 : 1174.66;
    osc.type = "sine";
    osc.frequency.value = freq;
    const peak = kind === "hover" ? 0.04 : 0.08;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  // ---- internals ------------------------------------------------------

  private playTheme(theme: AmbientTheme): void {
    this.currentTheme = theme;
    this.fadeOutPad(1.2);
    this.startPad(theme);
    this.clearMelody();
    this.scheduleMelody(theme);
  }

  private startPad(theme: AmbientTheme): void {
    const ctx = this.ensureContext();
    const pad = ctx.createGain();
    pad.gain.value = 0;
    pad.gain.setTargetAtTime(0.14, ctx.currentTime, 1.5);
    pad.connect(this.master!);

    const chord = COLOR_CHORD[theme.color];
    const oscType = TIMBRE_MAP[theme.timbre];
    const oscs: OscillatorNode[] = [];

    for (const semis of chord) {
      const osc = ctx.createOscillator();
      osc.type = oscType;
      osc.frequency.value = theme.root * midiRatio(semis);
      // slight detune for warmth
      osc.detune.value = (Math.random() - 0.5) * 6;
      const voiceGain = ctx.createGain();
      voiceGain.gain.value = 0.25;
      // gentle low-pass via a biquad for softness
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1400;
      osc.connect(voiceGain);
      voiceGain.connect(filter);
      filter.connect(pad);
      osc.start();
      oscs.push(osc);
    }

    this.padGain = pad;
    this.padOscs = oscs;
  }

  private fadeOutPad(seconds: number): void {
    if (!this.padGain || !this.ctx) return;
    const pad = this.padGain;
    const oscs = this.padOscs;
    const stopAt = this.ctx.currentTime + seconds;
    pad.gain.setTargetAtTime(0, this.ctx.currentTime, seconds / 3);
    oscs.forEach((o) => {
      try {
        o.stop(stopAt);
      } catch {
        /* already stopped */
      }
    });
    this.padGain = null;
    this.padOscs = [];
  }

  private scheduleMelody(theme: AmbientTheme): void {
    const interval = (60 / theme.pace) * 1000;
    const step = () => {
      if (!this._running || this.currentTheme?.id !== theme.id) return;
      // ~55% chance to sound a note; rests keep it sparse and calm.
      if (Math.random() < 0.55) {
        this.pluck(theme);
      }
      const jitter = interval * (0.7 + Math.random() * 0.6);
      this.melodyTimer = setTimeout(step, jitter);
    };
    this.melodyTimer = setTimeout(step, interval);
  }

  private pluck(theme: AmbientTheme): void {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const degree =
      theme.scale[Math.floor(Math.random() * theme.scale.length)];
    const octave = Math.random() < 0.3 ? 12 : 0;
    const freq = theme.root * 2 * midiRatio(degree + octave);

    const osc = ctx.createOscillator();
    osc.type = TIMBRE_MAP[theme.timbre];
    osc.frequency.value = freq;

    const gain = ctx.createGain();
    const attack = theme.timbre === "strings" ? 0.25 : 0.02;
    const release = theme.timbre === "bells" ? 2.4 : 1.4;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.1, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + release);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 2600;

    osc.connect(gain);
    gain.connect(filter);
    filter.connect(this.master);
    osc.start(now);
    osc.stop(now + release + 0.1);
  }

  private clearMelody(): void {
    if (this.melodyTimer) {
      clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
  }
}

let singleton: AudioEngine | null = null;
export function getAudioEngine(): AudioEngine {
  if (!singleton) singleton = new AudioEngine();
  return singleton;
}
