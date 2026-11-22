"use client";

import { useState } from "react";
import { Volume2, VolumeX, Music, Bell, BellOff } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useAudio } from "@/lib/audio/AudioProvider";

/**
 * Persistent, accessible audio controls: a music toggle, an expandable volume
 * slider, and a separate on/off for sound effects. Music never plays until the
 * user enables it here; sound effects (file samples) are controlled
 * independently of the ambient music.
 */
export function AudioControls() {
  const { enabled, volume, toggle, setVolume, ready, sfxEnabled, toggleSfx } =
    useAudio();
  const [open, setOpen] = useState(false);

  if (!ready) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[90] flex items-center gap-2">
      <AnimatePresence>
        {open && enabled ? (
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            className="flex items-center gap-2 overflow-hidden rounded-full border border-[var(--color-border)] bg-[var(--color-soft-black)]/90 px-4 py-2 backdrop-blur"
          >
            <VolumeX className="h-4 w-4 text-[var(--color-gold-aged)]" aria-hidden />
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Music volume"
              className="h-1 w-28 cursor-pointer accent-[var(--color-gold-aged)]"
            />
            <Volume2 className="h-4 w-4 text-[var(--color-gold-aged)]" aria-hidden />
            <span className="mx-1 h-5 w-px bg-[var(--color-border)]" aria-hidden />
            <button
              type="button"
              onClick={toggleSfx}
              aria-pressed={sfxEnabled}
              aria-label={sfxEnabled ? "Sound effects on" : "Sound effects off"}
              title={sfxEnabled ? "Sound effects on" : "Sound effects off"}
              className="text-[var(--color-gold-aged)] transition-opacity hover:opacity-80"
            >
              {sfxEnabled ? (
                <Bell className="h-4 w-4" aria-hidden />
              ) : (
                <BellOff className="h-4 w-4 opacity-50" aria-hidden />
              )}
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => {
          if (!enabled) {
            toggle();
            setOpen(true);
          } else {
            setOpen((o) => !o);
          }
        }}
        onDoubleClick={toggle}
        aria-pressed={enabled}
        aria-label={
          enabled ? "Music on — open volume controls (double-click to mute)" : "Enable ambient music"
        }
        title={enabled ? "Music on" : "Enable music"}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-gold-aged)] bg-[var(--color-forest-deep)]/90 text-[var(--color-parchment)] backdrop-blur transition-all hover:shadow-[0_0_18px_rgba(195,164,106,0.4)]"
      >
        {enabled ? (
          <Music className="h-5 w-5 animate-flicker text-[var(--color-gold-aged)]" aria-hidden />
        ) : (
          <VolumeX className="h-5 w-5" aria-hidden />
        )}
        <span
          className={`absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full ${
            enabled ? "bg-[var(--color-gold-aged)]" : "bg-[var(--color-border)]"
          }`}
          aria-hidden
        />
      </button>
    </div>
  );
}
