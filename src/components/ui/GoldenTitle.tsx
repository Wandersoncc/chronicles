"use client";

import { motion } from "framer-motion";
import { textures, decorations } from "@/content/assets";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * Cinematic metallic wordmark. Several layers combine so the letters read as
 * real tooled gold rather than a flat yellow gradient:
 *   1. a multi-stop gold gradient fill (light sheen → aged core → catch-light)
 *   2. the ouro.png metal texture clipped to the glyphs (grain + reflections)
 *   3. an engraved relief via stacked light/dark text-shadows
 *   4. a slow specular sweep that glides across the letters
 *   5. a soft ambient halo and a faint mirrored reflection on the "surface"
 *   6. small ornamental flourishes integrated either side of the name
 *
 * Uses Cinzel Decorative (var(--font-decorative)). Reduced-motion disables the
 * sweep; the static metal treatment remains.
 */
export function GoldenTitle({
  text,
  className = "",
  sizeClass = "text-[clamp(3rem,10vw,7rem)]",
}: {
  text: string;
  className?: string;
  sizeClass?: string;
}) {
  const reduced = usePrefersReducedMotion();

  const goldGradient =
    "linear-gradient(176deg," +
    "#fff6da 0%," +
    "#f0d58e 16%," +
    "#cdaa63 34%," +
    "#a8884a 50%," + // aged core
    "#8a6c38 56%," +
    "#d8b86f 72%," +
    "#f6e6b0 86%," +
    "#b89552 100%)";

  // engraved relief: bright top bevel + dark bottom bevel + ambient glow
  const relief =
    "0 1px 0 rgba(255,248,222,0.45), 0 -1px 0 rgba(120,92,40,0.5)," +
    "0 2px 3px rgba(40,26,8,0.55), 0 0 26px rgba(214,180,100,0.3)";

  const baseText =
    `relative m-0 font-[family-name:var(--font-decorative)] font-bold leading-[1.04] ` +
    `tracking-[0.06em] ${sizeClass}`;

  return (
    <div className={`relative inline-flex items-center gap-[0.4em] ${className}`}>
      <Flourish side="left" />

      <div className="relative inline-block">
        {/* ambient halo */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 blur-2xl"
          style={{ background: "radial-gradient(60% 70% at 50% 45%, rgba(214,180,100,0.4), transparent 70%)" }}
        />

        {/* 1+3: gradient fill with engraved relief */}
        <h1
          className={baseText}
          style={{
            backgroundImage: goldGradient,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            textShadow: relief,
          }}
        >
          {text}

          {/* 2: metallic texture clipped to the glyphs */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `url('${textures.gold}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              mixBlendMode: "overlay",
              opacity: 0.55,
            }}
          >
            {text}
          </span>

          {/* 4: specular sweep */}
          {!reduced && (
            <motion.span
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(100deg, transparent 40%, rgba(255,255,255,0.9) 50%, transparent 60%)",
                backgroundSize: "250% 100%",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                mixBlendMode: "screen",
              }}
              initial={{ backgroundPositionX: "190%" }}
              animate={{ backgroundPositionX: ["190%", "-90%"] }}
              transition={{ duration: 3.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 3.8 }}
            >
              {text}
            </motion.span>
          )}
        </h1>

        {/* 5: mirrored reflection */}
        <span
          aria-hidden
          className={`pointer-events-none absolute left-0 top-full block select-none ${baseText}`}
          style={{
            backgroundImage: goldGradient,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            transform: "scaleY(-1)",
            transformOrigin: "top",
            opacity: 0.2,
            WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.55), transparent 55%)",
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.55), transparent 55%)",
          }}
        >
          {text}
        </span>
      </div>

      <Flourish side="right" />
    </div>
  );
}

/** Small ornamental corner flourish integrated beside the name. */
function Flourish({ side }: { side: "left" | "right" }) {
  return (
    <span
      aria-hidden
      className="hidden h-[0.9em] w-[0.9em] shrink-0 opacity-80 sm:block"
      style={{
        backgroundColor: "var(--color-gold-aged)",
        WebkitMaskImage: `url('${decorations.corner}')`,
        maskImage: `url('${decorations.corner}')`,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        transform: side === "right" ? "scaleX(-1)" : undefined,
      }}
    />
  );
}
