"use client";

import type { Project } from "@/content/types";
import { leatherOf } from "./bookArt";

/**
 * The single source of truth for a book's visual identity. Both the book
 * standing on the shelf (seen as its spine) and the staged book's front cover
 * render through this component, so the open book is unmistakably the SAME
 * volume that was pulled from the shelf — same leather tone, gilt tooling,
 * raised bands and title. No per-surface SVG scene; the look is tooled leather.
 *
 * `face`:
 *   "spine" — narrow spine view for the shelf (vertical title, raised bands)
 *   "cover" — full front cover (gilt border frame, centred crest + title)
 */
export function BookCover({
  project,
  face,
  className = "",
  titleMaxH,
}: {
  project: Project;
  face: "spine" | "cover";
  className?: string;
  titleMaxH?: number;
}) {
  const l = leatherOf(project);

  // Tooled-leather fill with a soft specular band for a worn, waxed look.
  const leatherBg =
    face === "spine"
      ? `linear-gradient(90deg, ${l.edge} 0%, ${l.dark} 10%, ${l.base} 30%, ${l.light} 50%, ${l.base} 70%, ${l.dark} 90%, ${l.edge} 100%)`
      : `radial-gradient(130% 100% at 30% 20%, ${l.light} 0%, ${l.base} 45%, ${l.dark} 100%)`;

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{
        background: leatherBg,
        boxShadow:
          face === "spine"
            ? "inset 0 0 10px rgba(0,0,0,0.5)"
            : "inset 0 0 36px rgba(0,0,0,0.5)",
      }}
      aria-hidden
    >
      {/* grain overlay for leather texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.5) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(255,255,255,0.3) 0 1px, transparent 1px 4px)",
        }}
      />

      {face === "spine" ? (
        <>
          {/* raised bands across the spine */}
          {[0.14, 0.32, 0.68, 0.86].map((t) => (
            <span
              key={t}
              className="absolute left-0 right-0"
              style={{
                top: `${t * 100}%`,
                height: 6,
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.22), rgba(0,0,0,0.45))",
              }}
            />
          ))}
          {/* gilt title panel (vertical) */}
          <span
            className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 rounded-[1px] border px-0.5 py-1 text-center"
            style={{ borderColor: "rgba(195,164,106,0.6)" }}
          >
            <span
              className="block font-[family-name:var(--font-display)] text-[8px] uppercase leading-tight tracking-wide text-[#e8cf93]"
              style={{
                writingMode: "vertical-rl",
                textOrientation: "mixed",
                maxHeight: titleMaxH,
              }}
            >
              {project.loreLabel}
            </span>
          </span>
          <span className="absolute left-1/2 top-[7%] -translate-x-1/2 text-[#c3a46a]">✦</span>
          <span className="absolute left-1/2 bottom-[6%] -translate-x-1/2 text-[10px] text-[#c3a46a]">❧</span>
        </>
      ) : (
        <>
          {/* gilt border frames */}
          <div className="absolute inset-3 rounded-sm border-2" style={{ borderColor: "rgba(195,164,106,0.6)" }} />
          <div className="absolute inset-[18px] rounded-sm border" style={{ borderColor: "rgba(195,164,106,0.32)" }} />

          {/* centred gilt crest (tooled, not a painted scene) */}
          <div className="absolute inset-x-0 top-[22%] flex justify-center">
            <GiltCrest />
          </div>

          {/* embossed lore label + title */}
          <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 text-center">
            <p className="font-[family-name:var(--font-display)] text-[10px] uppercase tracking-[0.3em] text-[#c3a46a]">
              {project.loreLabel}
            </p>
            <div className="mx-auto my-2 h-px w-16" style={{ background: "rgba(195,164,106,0.55)" }} />
            <p
              className="font-[family-name:var(--font-display)] text-base uppercase leading-snug tracking-[0.08em] text-[#e8cf93]"
              style={{ textShadow: "0 1px 1px rgba(0,0,0,0.7), 0 0 1px rgba(255,240,200,0.4)" }}
            >
              {project.title}
            </p>
          </div>

          {/* corner bosses */}
          {["top-2 left-2", "top-2 right-2", "bottom-2 left-2", "bottom-2 right-2"].map(
            (pos) => (
              <span
                key={pos}
                className={`absolute ${pos} h-3 w-3 rounded-full`}
                style={{ background: "radial-gradient(circle,#e7cf8c,#8a6f3a)" }}
              />
            ),
          )}

          {/* raised bands near the spine edge (left) to echo the spine view */}
          <div className="absolute inset-y-0 left-0 w-3" style={{ background: `linear-gradient(90deg, ${l.edge}, transparent)` }} />
        </>
      )}
    </div>
  );
}

/** A small gold-tooled heraldic flourish embossed on the cover. */
function GiltCrest() {
  return (
    <svg width="46" height="46" viewBox="0 0 46 46" aria-hidden>
      <g fill="none" stroke="#c3a46a" strokeWidth="1.3">
        <path d="M23 4 C27 12 35 12 40 14 C35 16 27 16 23 24 C19 16 11 16 6 14 C11 12 19 12 23 4 Z" />
        <circle cx="23" cy="30" r="7" />
        <path d="M23 37 L23 43 M18 40 L28 40" strokeLinecap="round" />
      </g>
      <circle cx="23" cy="30" r="2" fill="#e7cf8c" />
    </svg>
  );
}
