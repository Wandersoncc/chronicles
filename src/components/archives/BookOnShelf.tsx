"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/content/types";
import { BookCover } from "./BookCover";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * A single book standing on the shelf, seen spine-on. On hover/focus it eases a
 * few millimetres out of the shelf in 3D (not a flat scale), with a shifting
 * highlight and a deepening contact shadow. Clicking reports the book's exact
 * on-screen rectangle to the parent, which then animates the staged book out
 * of that very spot (a FLIP), so the motion is continuous. While staged, this
 * slot stays in place (reserving its width) but is rendered invisible.
 */
export function BookOnShelf({
  project,
  index,
  onSelect,
  hidden,
}: {
  project: Project;
  index: number;
  onSelect: (rect: DOMRect) => void;
  hidden: boolean;
}) {
  const { sfx } = useAudio();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);

  // Deterministic per-book variety.
  const height = 188 + ((project.title.length * 7) % 5) * 10;
  const width = 40 + (index % 3) * 4;
  const lean = ((index * 37) % 5) - 2; // slight tilt in degrees

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={() => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        sfx("select");
        onSelect(rect);
      }}
      onMouseEnter={() => sfx("hover")}
      aria-label={`Open project: ${project.title}`}
      className="group relative shrink-0 rounded-[2px] focus-visible:outline-none"
      style={{
        width,
        height,
        transformStyle: "preserve-3d",
        transformOrigin: "bottom center",
        rotate: `${lean}deg`,
        // keep layout space but hide visuals while this book is staged
        opacity: hidden ? 0 : 1,
        pointerEvents: hidden ? "none" : undefined,
      }}
      whileHover={reduced ? undefined : { y: -10, rotateX: 6, z: 30 }}
      whileFocus={reduced ? undefined : { y: -10, rotateX: 6, z: 30 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
      {/* Spine face — shared identity component (same look as the open cover) */}
      <span
        className="absolute inset-0 overflow-hidden rounded-[2px]"
        style={{ boxShadow: "0 10px 14px rgba(0,0,0,0.5)" }}
        aria-hidden
      >
        <BookCover project={project} face="spine" titleMaxH={height * 0.36} />
      </span>

      {/* top edge: visible page block (thickness) */}
      <span
        className="absolute left-0 right-0 top-0 origin-top"
        style={{
          height: 10,
          transform: "rotateX(72deg) translateZ(1px)",
          transformOrigin: "top",
          background: "repeating-linear-gradient(90deg,#efe3c4,#efe3c4 1px,#d9c9a0 2px,#d9c9a0 3px)",
          borderTopLeftRadius: 2,
          borderTopRightRadius: 2,
        }}
        aria-hidden
      />

      {/* hover glow */}
      {!reduced && (
        <span
          className="pointer-events-none absolute -inset-1 rounded-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{ boxShadow: "0 0 22px 2px rgba(195,164,106,0.4)" }}
          aria-hidden
        />
      )}
    </motion.button>
  );
}
