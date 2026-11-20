"use client";

import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/content/profile";
import { Landscape } from "./Landscape";
import { GlyphButton } from "@/components/ui/GlyphButton";
import { Divider } from "@/components/ui/Ornament";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * The Awakening — a short, optional cinematic opening. It reveals the name,
 * role and a narrative line, then invites the visitor to begin. Skippable,
 * and respectful of reduced-motion (content appears immediately, no large
 * movement).
 */
export function Intro({
  onBegin,
  onSkip,
}: {
  onBegin: () => void;
  onSkip: () => void;
}) {
  const reduced = usePrefersReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduced ? 0 : 0.5, delayChildren: reduced ? 0 : 0.4 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: reduced ? 0 : 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0 : 1.2, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <motion.section
      aria-label="Introduction"
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: reduced ? 0 : 1 } }}
    >
      <Landscape dim />

      {/* Skip — always reachable, top of DOM order for keyboard users */}
      <button
        type="button"
        onClick={onSkip}
        className="absolute right-5 top-5 z-20 rounded-sm border border-[var(--color-border)] px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[var(--color-ivory)]/70 backdrop-blur transition-colors hover:border-[var(--color-gold-aged)] hover:text-[var(--color-parchment)]"
      >
        Skip intro
      </button>

      <motion.div
        className="relative z-10 flex max-w-2xl flex-col items-center px-6 text-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={item}
          className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.5em] text-[var(--color-gold-aged)]"
        >
          The Chronicles of a Developer
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-6 text-6xl font-semibold tracking-wide gold-text sm:text-7xl md:text-8xl"
          style={{ textShadow: "0 2px 30px rgba(0,0,0,0.5)" }}
        >
          {profile.name}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-4 text-lg text-[var(--color-parchment)] sm:text-xl"
        >
          {profile.role}
        </motion.p>

        <motion.div variants={item} className="my-8 w-56">
          <Divider />
        </motion.div>

        <motion.p
          variants={item}
          className="max-w-md font-[family-name:var(--font-serif)] text-xl italic text-[var(--color-ivory)]/90 sm:text-2xl"
        >
          &ldquo;{profile.tagline}&rdquo;
        </motion.p>

        <motion.div variants={item} className="mt-12">
          <GlyphButton onClick={onBegin} variant="primary">
            Begin the Journey
          </GlyphButton>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

/** Full-screen gold-wipe used when transitioning out of the intro. */
export function CinematicWipe({ show }: { show: boolean }) {
  const reduced = usePrefersReducedMotion();
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[120]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.6 }}
          aria-hidden
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scaleY: 0, originY: 1 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0, originY: 0 }}
            transition={{ duration: reduced ? 0 : 0.9, ease: [0.76, 0, 0.24, 1] }}
            style={{
              background:
                "linear-gradient(180deg, #101512, #142820 40%, #c3a46a 140%)",
            }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
