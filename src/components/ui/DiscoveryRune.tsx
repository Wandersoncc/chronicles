"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { discoveries } from "@/content/discoveries";
import { useExperience } from "@/lib/ExperienceProvider";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * An optional, discoverable secret. Rendered as a faint rune until found;
 * activating it reveals a short message and records the discovery. Secrets
 * never gate professional content — they simply reward exploration.
 */
export function DiscoveryRune({
  discoveryId,
  label,
}: {
  discoveryId: string;
  label: string;
}) {
  const discovery = discoveries.find((d) => d.id === discoveryId);
  const { found, discover } = useExperience();
  const { sfx } = useAudio();
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);

  if (!discovery) return null;
  const isFound = found.has(discoveryId);

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={() => {
          discover(discoveryId);
          setOpen((o) => !o);
          sfx("select");
        }}
        aria-label={isFound ? `Discovery: ${discovery.title}` : label}
        aria-expanded={open}
        className={`group inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all ${
          isFound
            ? "border-[var(--color-gold-aged)] text-[var(--color-gold-aged)] shadow-[0_0_16px_rgba(195,164,106,0.4)]"
            : "border-[var(--color-border)] text-[var(--color-ivory)]/30 hover:text-[var(--color-gold-aged)]"
        }`}
      >
        <Sparkles
          className={`h-5 w-5 ${!reduced && isFound ? "animate-flicker" : ""}`}
          aria-hidden
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: reduced ? 0 : -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 max-w-sm rounded-md border border-[var(--color-gold-aged)]/50 bg-[var(--color-soft-black)]/90 px-5 py-3 text-center"
          >
            <p className="font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.2em] text-[var(--color-gold-aged)]">
              {discovery.title}
            </p>
            <p className="mt-1 text-sm italic text-[var(--color-parchment)]">
              {discovery.message}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
