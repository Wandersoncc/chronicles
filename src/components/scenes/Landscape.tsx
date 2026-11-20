"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";
import { Mist } from "@/components/atmosphere/Mist";
import { Particles } from "@/components/atmosphere/Particles";

/**
 * A layered, parallax fantasy landscape rendered entirely with SVG and CSS
 * gradients — mountains, an ancient forest, ruins and a dawn sky. No WebGL
 * required, so it works everywhere and degrades to a static image under
 * reduced-motion. The pointer drives a gentle multi-layer parallax.
 */
export function Landscape({ dim = false }: { dim?: boolean }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setOffset({ x: nx, y: ny });
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  const layer = (depth: number) =>
    reduced
      ? undefined
      : {
          transform: `translate3d(${offset.x * depth}px, ${offset.y * depth}px, 0)`,
          transition: "transform 0.4s var(--ease-cinematic)",
        };

  return (
    <div
      ref={ref}
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Dawn sky */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #1a2c33 0%, #2a3f3a 32%, #4b5a44 55%, #8a7a52 78%, #c3a46a 100%)",
        }}
      />
      {/* Rising sun glow */}
      <div
        className="absolute left-1/2 top-[52%] h-[46vmax] w-[46vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(244,235,215,0.55) 0%, rgba(195,164,106,0.28) 28%, transparent 62%)",
          ...layer(-8),
        }}
      />

      {/* Far mountains */}
      <svg
        className="absolute inset-x-0 bottom-0 h-[70%] w-full"
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMax slice"
        style={layer(6)}
      >
        <polygon
          points="0,600 0,360 180,200 320,320 520,150 720,300 900,180 1120,330 1280,230 1440,340 1440,600"
          fill="#2b3b36"
          opacity="0.85"
        />
      </svg>

      {/* Mid mountains with ruins silhouette */}
      <svg
        className="absolute inset-x-0 bottom-0 h-[64%] w-full"
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMax slice"
        style={layer(14)}
      >
        <polygon
          points="0,600 0,440 220,300 420,420 640,260 860,420 1080,300 1300,430 1440,360 1440,600"
          fill="#223029"
        />
        {/* distant ruined tower */}
        <g fill="#1a241f" opacity="0.9">
          <rect x="1180" y="300" width="34" height="130" />
          <rect x="1176" y="292" width="42" height="12" />
          <rect x="1188" y="276" width="8" height="18" />
          <rect x="1202" y="276" width="8" height="18" />
        </g>
      </svg>

      {/* Ancient forest foreground */}
      <svg
        className="absolute inset-x-0 bottom-0 h-[42%] w-full"
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMax slice"
        style={layer(26)}
      >
        <rect x="0" y="300" width="1440" height="120" fill="#142820" />
        <g fill="#142820">
          {Array.from({ length: 26 }).map((_, i) => {
            const x = i * 58 + (i % 2) * 14;
            const h = 150 + ((i * 37) % 90);
            return (
              <g key={i}>
                <rect x={x + 10} y={420 - h * 0.5} width="7" height={h * 0.5} fill="#0f1d16" />
                <polygon
                  points={`${x},${420 - h} ${x + 26},${420 - h + 70} ${x - 12},${420 - h + 70}`}
                  fill="#17291f"
                />
                <polygon
                  points={`${x},${420 - h + 46} ${x + 30},${420 - h + 130} ${x - 16},${420 - h + 130}`}
                  fill="#132419"
                />
                <polygon
                  points={`${x},${420 - h + 96} ${x + 34},${420 - h + 190} ${x - 20},${420 - h + 190}`}
                  fill="#0f1d14"
                />
              </g>
            );
          })}
        </g>
      </svg>

      <Mist className="opacity-80" />
      <Particles mode="motes" density="auto" color="232, 217, 181" />

      {/* Cinematic vignette + optional dim for readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 20%, transparent 40%, rgba(16,21,18,0.55) 100%)",
        }}
      />
      {dim ? (
        <div className="absolute inset-0 bg-[var(--color-soft-black)]/55" />
      ) : null}
      <div className="grain absolute inset-0" />
    </div>
  );
}
