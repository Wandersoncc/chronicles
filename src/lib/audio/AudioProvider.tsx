"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { getAudioEngine } from "./engine";
import { getSamplePlayer, type SampleKey } from "./sfx";
import { getMusicPlayer, type MusicThemeKey } from "./music";

interface AudioContextValue {
  enabled: boolean;
  volume: number;
  ready: boolean;
  /** Toggle music on/off. Enabling counts as the user gesture to start audio. */
  toggle: () => void;
  setVolume: (v: number) => void;
  /** Switch the background track for a region (crossfades if playing). */
  setRegionTheme: (themeKey: string) => void;
  /** Play a subtle UI feedback sound (synthesised blip, SFX channel). */
  sfx: (kind?: "hover" | "select" | "page") => void;
  /** Separate sound-effects (file samples) controls. */
  sfxEnabled: boolean;
  toggleSfx: () => void;
  /** Play a file-based sound effect (leather, pages, etc.). */
  playSample: (key: SampleKey, throttleMs?: number, rate?: number) => void;
}

const Ctx = createContext<AudioContextValue | null>(null);

const LS_ENABLED = "chronicles.audio.enabled";
const LS_VOLUME = "chronicles.audio.volume";
const LS_SFX = "chronicles.audio.sfx";

const asTheme = (k: string): MusicThemeKey =>
  (
    [
      "overworld",
      "origins",
      "forge",
      "archives",
      "academy",
      "messengers-hall",
    ] as const
  ).includes(k as MusicThemeKey)
    ? (k as MusicThemeKey)
    : "overworld";

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const [volume, setVolumeState] = useState(0.5);
  const [ready, setReady] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const themeKeyRef = useRef<MusicThemeKey>("overworld");

  // Load persisted preferences (but never auto-start sound).
  useEffect(() => {
    try {
      const v = localStorage.getItem(LS_VOLUME);
      if (v !== null) {
        const parsed = parseFloat(v);
        setVolumeState(parsed);
        getMusicPlayer().setVolume(parsed);
        getAudioEngine().setVolume(parsed);
      }
      const sfxPref = localStorage.getItem(LS_SFX);
      const sfxOn = sfxPref === null ? true : sfxPref === "true";
      setSfxEnabled(sfxOn);
      getSamplePlayer().setEnabled(sfxOn);
      getSamplePlayer().setVolume(
        Math.min(1, (v !== null ? parseFloat(v) : 0.5) + 0.2),
      );
      getSamplePlayer().preload();
      // We intentionally do NOT auto-enable from storage: browsers block
      // audio without a gesture, and the brief must never play sound
      // without interaction. We remember the *preference* and resume on
      // the first user gesture instead.
      const e = localStorage.getItem(LS_ENABLED);
      if (e === "true") {
        const resume = () => {
          enableAudio();
          window.removeEventListener("pointerdown", resume);
          window.removeEventListener("keydown", resume);
        };
        window.addEventListener("pointerdown", resume, { once: true });
        window.addEventListener("keydown", resume, { once: true });
      }
    } catch {
      /* storage unavailable */
    }
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const enableAudio = useCallback(() => {
    // Real looping music tracks (replaces the synthesised ambient bed).
    const music = getMusicPlayer();
    music.setVolume(volume);
    music.play(themeKeyRef.current);
    getSamplePlayer().setVolume(Math.min(1, volume + 0.2));
    setEnabled(true);
    try {
      localStorage.setItem(LS_ENABLED, "true");
    } catch {
      /* ignore */
    }
  }, [volume]);

  const toggle = useCallback(() => {
    const music = getMusicPlayer();
    if (music.playing) {
      music.stop();
      setEnabled(false);
      try {
        localStorage.setItem(LS_ENABLED, "false");
      } catch {
        /* ignore */
      }
    } else {
      enableAudio();
    }
  }, [enableAudio]);

  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    getMusicPlayer().setVolume(v);
    getAudioEngine().setVolume(v);
    // Keep file SFX a touch above the music bed so they read clearly.
    getSamplePlayer().setVolume(Math.min(1, v + 0.2));
    try {
      localStorage.setItem(LS_VOLUME, String(v));
    } catch {
      /* ignore */
    }
  }, []);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      getSamplePlayer().setEnabled(next);
      try {
        localStorage.setItem(LS_SFX, String(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const playSample = useCallback(
    (key: SampleKey, throttleMs?: number, rate?: number) => {
      getSamplePlayer().play(key, throttleMs, rate);
    },
    [],
  );

  const setRegionTheme = useCallback((themeKey: string) => {
    const theme = asTheme(themeKey);
    themeKeyRef.current = theme;
    const music = getMusicPlayer();
    if (music.playing) music.play(theme);
  }, []);

  const sfx = useCallback(
    (kind: "hover" | "select" | "page" = "hover") => {
      // UI blips belong to the SFX channel; respect its on/off.
      if (!sfxEnabled) return;
      const engine = getAudioEngine();
      // The blip engine lazily creates its own context on first use.
      engine.blip(kind);
    },
    [sfxEnabled],
  );

  return (
    <Ctx.Provider
      value={{
        enabled,
        volume,
        ready,
        toggle,
        setVolume,
        setRegionTheme,
        sfx,
        sfxEnabled,
        toggleSfx,
        playSample,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useAudio(): AudioContextValue {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAudio must be used within AudioProvider");
  return ctx;
}
