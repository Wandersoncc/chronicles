/**
 * Tiny Web-Audio engine for subtle UI feedback blips (hover / select / page).
 *
 * Background music is handled by MusicPlayer (real looping tracks); this class
 * only synthesises the short interface tones, so there are no audio assets for
 * these micro-sounds and they stay perfectly in sync with interaction. The
 * context is created lazily on the first blip (always from a user gesture).
 */
export class BlipEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private _volume = 0.5;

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
      this.master.gain.value = Math.min(1, this._volume + 0.15);
      this.master.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  setVolume(v: number): void {
    this._volume = Math.max(0, Math.min(1, v));
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(
        Math.min(1, this._volume + 0.15),
        this.ctx.currentTime,
        0.1,
      );
    }
  }

  /** Short, gentle UI feedback tone. Lazily starts the context on first use. */
  blip(kind: "hover" | "select" | "page" = "hover"): void {
    if (typeof window === "undefined") return;
    const ctx = this.ensureContext();
    if (ctx.state === "suspended") void ctx.resume();
    if (!this.master) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const freq = kind === "select" ? 880 : kind === "page" ? 523.25 : 1174.66;
    osc.type = "sine";
    osc.frequency.value = freq;
    const peak = kind === "hover" ? 0.03 : 0.06;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.4);
  }
}

let singleton: BlipEngine | null = null;
export function getAudioEngine(): BlipEngine {
  if (!singleton) singleton = new BlipEngine();
  return singleton;
}
