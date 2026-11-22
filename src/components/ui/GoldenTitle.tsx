"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * A premium, cinematic wordmark. The text is filled with a layered metallic
 * gold gradient, carries a soft gold glow and a faint engraved edge, and a
 * slow specular highlight sweeps across it as if catching ambient light. A
 * subtle mirrored reflection sits beneath, like polished metal on a dark
 * surface. Pure CSS/text — scalable, crisp, and far from a flat fill.
 *
 * Under reduced-motion the sweep is disabled; the static treatment remains.
 */
export function GoldenTitle({
  text,
  className = "",
  sizeClass = "text-6xl sm:text-7xl md:text-8xl",
}: {
  text: string;
  className?: string;
  sizeClass?: string;
}) {
  const reduced = usePrefersReducedMotion();

  const faceStyle: React.CSSProperties = {
    backgroundImage:
      "linear-gradient(180deg," +
      "#fbf3d2 0%," + // top sheen
      "#e7c877 18%," +
      "#c3a46a 38%," + // mid gold
      "#9c7f42 52%," + // core shadow band
      "#d8b86f 66%," +
      "#f3e2a6 82%," + // lower catch-light
      "#b2904f 100%)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
    // engraved edge + warm glow
    filter:
      "drop-shadow(0 1px 0 rgba(255,246,214,0.35)) drop-shadow(0 2px 2px rgba(60,40,12,0.55)) drop-shadow(0 0 22px rgba(195,164,106,0.35))",
  };

  return (
    <div className={`relative inline-block ${className}`}>
      {/* soft ambient halo behind the letters */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 blur-2xl"
        style={{
          background:
            "radial-gradient(60% 70% at 50% 45%, rgba(214,180,100,0.35), transparent 70%)",
        }}
      />

      {/* main face */}
      <h1
        className={`relative m-0 font-[family-name:var(--font-display)] font-bold leading-[1.02] tracking-[0.04em] ${sizeClass}`}
        style={faceStyle}
      >
        {text}

        {/* specular sweep — a bright band gliding across the glyphs */}
        {!reduced && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(105deg, transparent 38%, rgba(255,255,255,0.85) 50%, transparent 62%)",
              backgroundSize: "250% 100%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              mixBlendMode: "screen",
            }}
            initial={{ backgroundPositionX: "180%" }}
            animate={{ backgroundPositionX: ["180%", "-80%"] }}
            transition={{
              duration: 3.6,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 3.4,
            }}
          >
            {text}
          </motion.span>
        )}
      </h1>

      {/* mirrored reflection on the "polished surface" */}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-0 top-full block select-none font-[family-name:var(--font-display)] font-bold leading-[1.02] tracking-[0.04em] ${sizeClass}`}
        style={{
          ...faceStyle,
          filter: "none",
          transform: "scaleY(-1)",
          transformOrigin: "top",
          opacity: 0.22,
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.6), transparent 55%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.6), transparent 55%)",
        }}
      >
        {text}
      </span>
    </div>
  );
}
