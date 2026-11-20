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
import { ambientThemes } from "@/content/audio";

interface AudioContextValue {
  enabled: boolean;
  volume: number;
  ready: boolean;
  /** Toggle music on/off. Enabling counts as the user gesture to start audio. */
  toggle: () => void;
  setVolume: (v: number) => void;
  /** Switch the ambient theme for a region (crossfades if playing). */
  setRegionTheme: (themeKey: string) => void;
  /** Play a subtle UI feedback sound (only if enabled). */
  sfx: (kind?: "hover" | "select" | "page") => void;
}

const Ctx = createContext<AudioContextValue | null>(null);

const LS_ENABLED = "chronicles.audio.enabled";
const LS_VOLUME = "chronicles.audio.volume";

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const [volume, setVolumeState] = useState(0.5);
  const [ready, setReady] = useState(false);
  const themeKeyRef = useRef<string>("overworld");

  // Load persisted preferences (but never auto-start sound).
  useEffect(() => {
    try {
      const v = localStorage.getItem(LS_VOLUME);
      if (v !== null) {
        const parsed = parseFloat(v);
        setVolumeState(parsed);
        getAudioEngine().setVolume(parsed);
      }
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
    const engine = getAudioEngine();
    const theme =
      ambientThemes[themeKeyRef.current] ?? ambientThemes.overworld;
    void engine.start(theme);
    engine.setVolume(volume);
    setEnabled(true);
    try {
      localStorage.setItem(LS_ENABLED, "true");
    } catch {
      /* ignore */
    }
  }, [volume]);

  const toggle = useCallback(() => {
    const engine = getAudioEngine();
    if (engine.running) {
      engine.stop();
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
    getAudioEngine().setVolume(v);
    try {
      localStorage.setItem(LS_VOLUME, String(v));
    } catch {
      /* ignore */
    }
  }, []);

  const setRegionTheme = useCallback((themeKey: string) => {
    themeKeyRef.current = themeKey;
    const engine = getAudioEngine();
    const theme = ambientThemes[themeKey] ?? ambientThemes.overworld;
    if (engine.running) engine.transitionTo(theme);
  }, []);

  const sfx = useCallback(
    (kind: "hover" | "select" | "page" = "hover") => {
      const engine = getAudioEngine();
      if (engine.running) engine.blip(kind);
    },
    [],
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
