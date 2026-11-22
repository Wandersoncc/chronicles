/**
 * Looping background-music player for the real tracks in /public.
 *
 * Crossfades between region themes with two HTMLAudioElements (A/B decks),
 * loops each track, and ramps volume smoothly. Music only ever starts from a
 * user gesture (the AudioProvider enforces that); this class just manages
 * playback once allowed.
 *
 * Tracks are the owner-provided fantasy pieces (see credits in README).
 */
export type MusicThemeKey =
  | "overworld"
  | "origins"
  | "forge"
  | "archives"
  | "academy"
  | "messengers-hall";

/** Map each region theme to a track file in /public. */
export const musicTracks: Record<MusicThemeKey, string> = {
  overworld: "/geoffharvey-finding-mithral-openworld-game-375527.mp3",
  origins: "/theojt-fantasy-classical-themes-132199.mp3",
  forge:
    "/luis_humanoide-middle-earth-fantasy-music-inspired-by-lord-of-the-rings-261464.mp3",
  archives: "/theojt-fantasy-classical-themes-132199.mp3",
  academy: "/mountaindweller-magical-sparkling-orchestral-music-192725.mp3",
  "messengers-hall":
    "/luis_humanoide-middle-earth-fantasy-music-inspired-by-lord-of-the-rings-261464.mp3",
};

const FADE_MS = 1400;

export class MusicPlayer {
  private decks: [HTMLAudioElement | null, HTMLAudioElement | null] = [null, null];
  private activeDeck = 0;
  private _volume = 0.5;
  private currentSrc: string | null = null;
  private fadeRaf = 0;

  get volume() {
    return this._volume;
  }
  get playing() {
    const d = this.decks[this.activeDeck];
    return !!d && !d.paused;
  }

  private makeDeck(): HTMLAudioElement {
    const a = new Audio();
    a.loop = true;
    a.preload = "auto";
    a.volume = 0;
    a.crossOrigin = "anonymous";
    return a;
  }

  /** Start (or switch to) a theme. Must be called from a user gesture first. */
  play(themeKey: MusicThemeKey): void {
    if (typeof window === "undefined") return;
    const src = musicTracks[themeKey] ?? musicTracks.overworld;
    if (src === this.currentSrc && this.playing) return;
    this.currentSrc = src;

    const nextIdx = this.activeDeck === 0 ? 1 : 0;
    let next = this.decks[nextIdx];
    if (!next) {
      next = this.makeDeck();
      this.decks[nextIdx] = next;
    }
    next.src = src;
    next.currentTime = 0;
    next.volume = 0;
    void next.play().catch(() => {
      /* blocked until gesture — ignored */
    });

    const prev = this.decks[this.activeDeck];
    this.activeDeck = nextIdx;
    this.crossfade(prev, next, this._volume);
  }

  setVolume(v: number): void {
    this._volume = Math.max(0, Math.min(1, v));
    const d = this.decks[this.activeDeck];
    if (d && !d.paused) d.volume = this._volume;
  }

  stop(): void {
    cancelAnimationFrame(this.fadeRaf);
    const d = this.decks[this.activeDeck];
    if (!d) return;
    this.fadeTo(d, 0, () => d.pause());
  }

  resume(themeKey: MusicThemeKey): void {
    this.play(themeKey);
  }

  // ---- internals ------------------------------------------------------

  private crossfade(
    from: HTMLAudioElement | null,
    to: HTMLAudioElement,
    target: number,
  ): void {
    cancelAnimationFrame(this.fadeRaf);
    const start = performance.now();
    const fromStart = from?.volume ?? 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / FADE_MS);
      to.volume = target * t;
      if (from) from.volume = fromStart * (1 - t);
      if (t < 1) {
        this.fadeRaf = requestAnimationFrame(step);
      } else if (from) {
        from.pause();
      }
    };
    this.fadeRaf = requestAnimationFrame(step);
  }

  private fadeTo(el: HTMLAudioElement, target: number, done?: () => void): void {
    cancelAnimationFrame(this.fadeRaf);
    const start = performance.now();
    const from = el.volume;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / FADE_MS);
      el.volume = from + (target - from) * t;
      if (t < 1) this.fadeRaf = requestAnimationFrame(step);
      else done?.();
    };
    this.fadeRaf = requestAnimationFrame(step);
  }
}

let singleton: MusicPlayer | null = null;
export function getMusicPlayer(): MusicPlayer {
  if (!singleton) singleton = new MusicPlayer();
  return singleton;
}
