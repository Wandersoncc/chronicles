"use client";

import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * Soft atmospheric mist built from layered CSS radial gradients.
 * Pure CSS — cheap, GPU-composited, and static under reduced motion.
 */
export function Mist({ className = "" }: { className?: string }) {
  const reduced = usePrefersReducedMotion();
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="absolute -inset-x-1/4 bottom-0 h-2/3"
        style={{
          background:
            "radial-gradient(60% 80% at 30% 100%, rgba(232,217,181,0.10), transparent 70%)," +
            "radial-gradient(50% 70% at 70% 100%, rgba(195,164,106,0.08), transparent 70%)",
          animation: reduced ? undefined : "drift 26s ease-in-out infinite alternate",
        }}
      />
      <div
        className="absolute inset-x-0 top-1/3 h-1/3 opacity-60"
        style={{
          background:
            "radial-gradient(70% 50% at 50% 50%, rgba(180,200,185,0.06), transparent 75%)",
          animation: reduced ? undefined : "drift 34s ease-in-out infinite alternate-reverse",
        }}
      />
    </div>
  );
}
