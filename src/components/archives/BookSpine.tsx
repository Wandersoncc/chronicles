"use client";

import { motion } from "framer-motion";
import type { Project } from "@/content/types";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * A single book on the shelf. On hover/focus it slides outward; activating it
 * opens the full detail view. The spine shows the project's lore label running
 * vertically, like a real book.
 */
export function BookSpine({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const { sfx } = useAudio();
  const reduced = usePrefersReducedMotion();

  // Deterministic slight height variation for a lived-in shelf.
  const height = 150 + (project.title.length % 5) * 8;

  return (
    <motion.button
      type="button"
      onClick={() => {
        sfx("select");
        onOpen();
      }}
      onMouseEnter={() => sfx("hover")}
      whileHover={reduced ? undefined : { y: -16, rotateZ: -2 }}
      whileFocus={reduced ? undefined : { y: -16 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative flex w-11 flex-col items-center justify-between rounded-sm px-1 py-3 text-left shadow-[inset_-4px_0_8px_rgba(0,0,0,0.4),inset_4px_0_6px_rgba(255,255,255,0.08)] focus-visible:outline-none"
      style={{
        height,
        background: `linear-gradient(90deg, ${project.spine}, ${shade(project.spine, -24)})`,
      }}
      aria-label={`Open project: ${project.title}`}
    >
      {/* gilt bands */}
      <span className="h-0.5 w-full rounded bg-[var(--color-gold-aged)]/60" aria-hidden />
      <span
        className="font-[family-name:var(--font-display)] text-[10px] uppercase tracking-wider text-[var(--color-parchment)]"
        style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
      >
        {project.loreLabel}
      </span>
      <span className="h-0.5 w-full rounded bg-[var(--color-gold-aged)]/60" aria-hidden />
    </motion.button>
  );
}

/** Lighten/darken a hex colour by a percentage amount. */
function shade(hex: string, percent: number): string {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + percent));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 0xff) + percent));
  const b = Math.max(0, Math.min(255, (n & 0xff) + percent));
  return `rgb(${r},${g},${b})`;
}
