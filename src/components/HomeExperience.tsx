"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useExperience } from "@/lib/ExperienceProvider";
import { Intro, CinematicWipe } from "@/components/scenes/Intro";
import { RealmMap } from "@/components/scenes/RealmMap";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * Orchestrates the first-visit flow: the optional cinematic intro, then a
 * transition into the interactive map. Returning visitors (intro already
 * done) land directly on the map. The map is always reachable regardless.
 */
export function HomeExperience() {
  const { introDone, completeIntro, replayIntro, hydrated } = useExperience();
  const reduced = usePrefersReducedMotion();
  const [showIntro, setShowIntro] = useState(false);
  const [wiping, setWiping] = useState(false);

  // Decide whether to show the intro once hydrated (avoids SSR flash).
  useEffect(() => {
    if (hydrated) setShowIntro(!introDone);
  }, [hydrated, introDone]);

  const finish = () => {
    completeIntro();
    if (reduced) {
      setShowIntro(false);
      return;
    }
    setWiping(true);
    window.setTimeout(() => {
      setShowIntro(false);
      window.setTimeout(() => setWiping(false), 700);
    }, 650);
  };

  // Avoid rendering anything until we know the intro state.
  if (!hydrated) {
    return (
      <main id="main" className="flex min-h-[100dvh] items-center justify-center texture-stone">
        <span className="sr-only">Loading The Realm…</span>
        <span
          className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-gold-aged)] border-t-transparent"
          aria-hidden
        />
      </main>
    );
  }

  return (
    <main id="main">
      <CinematicWipe show={wiping} />
      <AnimatePresence mode="wait">
        {showIntro ? (
          <Intro key="intro" onBegin={finish} onSkip={finish} />
        ) : (
          <RealmMap
            key="map"
            onReplayIntro={() => {
              replayIntro();
              setShowIntro(true);
            }}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
