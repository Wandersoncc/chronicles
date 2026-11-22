"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Mist } from "@/components/atmosphere/Mist";
import { Particles } from "@/components/atmosphere/Particles";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * The opening vista: the owner's painted landscape (fantasia.png) with a gentle
 * pointer-driven parallax, drifting mist and floating motes layered over it,
 * plus a cinematic vignette and a dark gradient at the base so the title and
 * text stay legible. Falls back to a still image under reduced-motion.
 */
export function FantasyVista({ dim = true }: { dim?: boolean }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [off, setOff] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        setOff({
          x: (e.clientX - r.left) / r.width - 0.5,
          y: (e.clientY - r.top) / r.height - 0.5,
        });
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* Painted landscape, slightly over-scaled so parallax never reveals edges */}
      <div
        className="absolute inset-0"
        style={{
          transform: reduced
            ? undefined
            : `scale(1.08) translate3d(${off.x * -18}px, ${off.y * -12}px, 0)`,
          transition: "transform 0.5s var(--ease-cinematic)",
        }}
      >
        <Image
          src="/fantasia.png"
          alt="A lone traveller on a hilltop gazing over a fantasy kingdom of castle, river and mountains at dawn."
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Atmospheric layers above the painting */}
      <Mist className="opacity-70" />
      <Particles mode="motes" density="auto" color="244, 235, 215" />

      {/* Cinematic depth + legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 25%, transparent 42%, rgba(16,21,18,0.5) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(16,21,18,0.65) 75%, rgba(16,21,18,0.85))",
        }}
      />
      {dim ? <div className="absolute inset-0 bg-[var(--color-soft-black)]/25" /> : null}
      <div className="grain absolute inset-0" />
    </div>
  );
}
