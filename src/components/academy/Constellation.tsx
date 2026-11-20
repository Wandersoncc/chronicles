"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { discoveries } from "@/content/discoveries";
import { useExperience } from "@/lib/ExperienceProvider";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/** Stars to light, in order. Coordinates are within a 0–100 viewbox. */
const STARS = [
  { x: 12, y: 60 },
  { x: 28, y: 32 },
  { x: 42, y: 55 },
  { x: 55, y: 24 },
  { x: 68, y: 50 },
  { x: 82, y: 28 },
];

/**
 * An interactive constellation. Light each star to trace the figure; once all
 * are lit, the hidden message is revealed and the discovery recorded.
 * Optional — it never blocks any academic information above it.
 */
export function Constellation() {
  const discovery = discoveries.find((d) => d.id === "constellation");
  const { discover, found } = useExperience();
  const { sfx } = useAudio();
  const reduced = usePrefersReducedMotion();
  const [lit, setLit] = useState<Set<number>>(new Set());

  const alreadyFound = discovery ? found.has(discovery.id) : false;
  const allLit = lit.size === STARS.length || alreadyFound;

  const toggle = (i: number) => {
    sfx("hover");
    setLit((prev) => {
      const next = new Set(prev);
      next.add(i);
      if (next.size === STARS.length && discovery) {
        discover(discovery.id);
        sfx("select");
      }
      return next;
    });
  };

  return (
    <figure className="rounded-md border border-[var(--color-border)] bg-[var(--color-soft-black)]/60 p-6 text-center">
      <figcaption className="mb-4 font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.25em] text-[var(--color-ivory)]/60">
        The Observatory — trace the stars
      </figcaption>
      <svg
        viewBox="0 0 100 70"
        className="mx-auto h-40 w-full max-w-md"
        role="group"
        aria-label="Interactive constellation. Activate each star to reveal a hidden message."
      >
        {/* connecting lines appear as stars light up */}
        {STARS.map((s, i) => {
          if (i === 0) return null;
          const prev = STARS[i - 1];
          const show = (lit.has(i) && lit.has(i - 1)) || alreadyFound;
          return (
            <line
              key={`l${i}`}
              x1={prev.x}
              y1={prev.y}
              x2={s.x}
              y2={s.y}
              stroke="var(--color-gold-aged)"
              strokeWidth="0.5"
              opacity={show ? 0.8 : 0}
              style={{ transition: "opacity 0.6s" }}
            />
          );
        })}
        {STARS.map((s, i) => {
          const isLit = lit.has(i) || alreadyFound;
          return (
            <g key={`s${i}`}>
              <motion.circle
                cx={s.x}
                cy={s.y}
                r={isLit ? 2.2 : 1.4}
                fill={isLit ? "var(--color-gold-aged)" : "var(--color-ivory)"}
                opacity={isLit ? 1 : 0.4}
                style={{
                  filter: isLit
                    ? "drop-shadow(0 0 4px var(--color-gold-aged))"
                    : "none",
                }}
                animate={
                  reduced || isLit ? {} : { opacity: [0.3, 0.6, 0.3] }
                }
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
              />
              {/* generous hit target */}
              <circle
                cx={s.x}
                cy={s.y}
                r={5}
                fill="transparent"
                className="cursor-pointer"
                tabIndex={0}
                role="button"
                aria-label={`Star ${i + 1}${isLit ? " (lit)" : ""}`}
                onClick={() => toggle(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggle(i);
                  }
                }}
              />
            </g>
          );
        })}
      </svg>

      {allLit && discovery ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-3 text-sm italic text-[var(--color-gold-aged)]"
        >
          {discovery.message}
        </motion.p>
      ) : (
        <p className="mt-3 text-xs text-[var(--color-ivory)]/50">
          {lit.size}/{STARS.length} stars lit
        </p>
      )}
    </figure>
  );
}
