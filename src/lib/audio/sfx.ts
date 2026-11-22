/**
 * File-based sound-effects manifest. These are short clips trimmed from the
 * owner's real recordings (public/*.ogg) into the mp3s referenced below.
 *
 * The SamplePlayer loads them lazily, reuses a small pool so rapid triggers
 * don't stack harshly, and throttles repeats (important for page turns during
 * fast dragging). If a file is missing or fails to decode, playback is skipped
 * silently — nothing breaks.
 */
export type SampleKey =
  | "page-turn"
  | "book-open"
  | "book-close"
  | "book-pull"
  | "book-place";

export const samplePaths: Record<SampleKey, string> = {
  "page-turn": "/page-turn.mp3",
  "book-open": "/book-open.mp3",
  "book-close": "/book-close.mp3",
  "book-pull": "/book-pull.mp3",
  "book-place": "/book-place.mp3",
};

export class SamplePlayer {
  private pools = new Map<SampleKey, HTMLAudioElement[]>();
  private lastPlayed = new Map<SampleKey, number>();
  private _volume = 0.7;
  private _enabled = true;

  get volume() {
    return this._volume;
  }
  get enabled() {
    return this._enabled;
  }

  setEnabled(on: boolean) {
    this._enabled = on;
  }

  setVolume(v: number) {
    this._volume = Math.max(0, Math.min(1, v));
    for (const pool of this.pools.values()) {
      for (const a of pool) a.volume = this._volume;
    }
  }

  /** Preload the clips so the first interaction isn't delayed. */
  preload(keys: SampleKey[] = Object.keys(samplePaths) as SampleKey[]) {
    if (typeof window === "undefined") return;
    for (const key of keys) this.ensurePool(key);
  }

  private ensurePool(key: SampleKey): HTMLAudioElement[] {
    let pool = this.pools.get(key);
    if (!pool) {
      pool = Array.from({ length: 3 }, () => {
        const a = new Audio(samplePaths[key]);
        a.preload = "auto";
        a.volume = this._volume;
        return a;
      });
      this.pools.set(key, pool);
    }
    return pool;
  }

  /**
   * Play a sample.
   * @param throttleMs minimum gap between repeats of the same key.
   * @param rate optional playbackRate for subtle variation.
   */
  play(key: SampleKey, throttleMs = 70, rate = 1): void {
    if (!this._enabled || typeof window === "undefined") return;
    const now = performance.now();
    const last = this.lastPlayed.get(key) ?? 0;
    if (now - last < throttleMs) return;
    this.lastPlayed.set(key, now);

    const pool = this.ensurePool(key);
    // pick a free (ended/paused) element, else the oldest.
    const el =
      pool.find((a) => a.paused || a.ended) ?? pool[0];
    try {
      el.currentTime = 0;
      el.volume = this._volume;
      el.playbackRate = rate;
      void el.play().catch(() => {
        /* autoplay/user-gesture guard — ignore */
      });
    } catch {
      /* ignore */
    }
  }
}

let singleton: SamplePlayer | null = null;
export function getSamplePlayer(): SamplePlayer {
  if (!singleton) singleton = new SamplePlayer();
  return singleton;
}
