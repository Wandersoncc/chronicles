"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "@/content/types";
import { type BookAsset, activeBookArt } from "@/content/assets";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * A single physical book on the shelf, rendered from its transparent PNG
 * cut-out (never SVG/CSS shapes). It is positioned proportionally over the
 * empty-shelf image, so it stays aligned at any resolution. On hover/focus it
 * eases out of the shelf with a deepening contact shadow and a faint gold rim;
 * a small ornamental label shows the project name. Clicking reports the book's
 * real screen rectangle so the parent can animate the pull-out from this exact
 * spot (FLIP continuity).
 */
export function BookOnShelf({
  project,
  asset,
  onSelect,
  hidden,
}: {
  project: Project;
  asset: BookAsset;
  onSelect: (rect: DOMRect) => void;
  hidden: boolean;
}) {
  const { sfx } = useAudio();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const { cx, bottom, width, lean } = asset.pos;
  const aspect = asset.size.w / asset.size.h;

  return (
    <button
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
      className="group absolute focus-visible:outline-none"
      style={{
        left: `${cx}%`,
        bottom: `${100 - bottom}%`,
        width: `${width}%`,
        aspectRatio: `${aspect}`,
        transform: "translateX(-50%)",
        transformOrigin: "bottom center",
        opacity: hidden ? 0 : 1,
        pointerEvents: hidden ? "none" : undefined,
        perspective: 800,
      }}
    >
      <motion.span
        className="relative block h-full w-full"
        style={{ transformStyle: "preserve-3d", rotate: `${lean}deg` }}
        whileHover={reduced ? undefined : { y: "-8%", rotateX: 7, scale: 1.03 }}
        whileFocus={reduced ? undefined : { y: "-8%", rotateX: 7, scale: 1.03 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      >
        {/* contact shadow on the plank */}
        <span
          className="pointer-events-none absolute -bottom-[3%] left-1/2 h-[6%] w-[90%] -translate-x-1/2 rounded-[50%] opacity-70 transition-all duration-300 group-hover:w-[105%] group-hover:opacity-90"
          style={{ background: "radial-gradient(ellipse, rgba(0,0,0,0.55), transparent 70%)" }}
          aria-hidden
        />
        {/* the real book cut-out */}
        <Image
          src={activeBookArt(asset)}
          alt=""
          fill
          sizes="12vw"
          className="select-none object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.5)]"
          draggable={false}
        />
        {/* faint gold interactivity rim */}
        {!reduced && (
          <span
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
            style={{
              filter: "drop-shadow(0 0 10px rgba(214,180,100,0.55))",
            }}
            aria-hidden
          />
        )}
      </motion.span>

      {/* ornamental label on hover/focus */}
      <span
        className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-sm border border-[var(--color-gold-aged)]/60 bg-[var(--color-soft-black)]/90 px-2.5 py-1 text-[11px] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        style={{ fontFamily: "var(--font-cinzel), serif", color: "var(--color-parchment)" }}
      >
        {project.title}
      </span>
    </button>
  );
}
