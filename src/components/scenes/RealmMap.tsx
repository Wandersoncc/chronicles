"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { ZoomIn, ZoomOut, Maximize } from "lucide-react";
import { regions } from "@/content/regions";
import type { Region } from "@/content/types";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";
import { useExperience } from "@/lib/ExperienceProvider";
import { discoveries } from "@/content/discoveries";

const MIN_SCALE = 0.75;
const MAX_SCALE = 2.4;

/**
 * The Realm — an interactive, pannable, zoomable fantasy map used as the
 * primary navigation. Markers reveal a region name + tagline on hover/focus
 * and route to the region on click. Fully keyboard accessible, with a visible
 * "you are here" indicator and a conventional fallback (QuickNav) elsewhere.
 */
export function RealmMap({
  activeRegion,
  onReplayIntro,
}: {
  activeRegion?: string;
  onReplayIntro?: () => void;
}) {
  const router = useRouter();
  const { sfx, setRegionTheme } = useAudio();
  const reduced = usePrefersReducedMotion();
  const { discover, found } = useExperience();

  const viewportRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const [hovered, setHovered] = useState<Region | null>(null);

  useEffect(() => {
    setRegionTheme("overworld");
  }, [setRegionTheme]);

  const clampScale = (s: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, s));

  const zoom = useCallback(
    (delta: number) => {
      setScale((s) => clampScale(s + delta));
      sfx("hover");
    },
    [sfx],
  );

  const reset = useCallback(() => {
    setScale(1);
    setPan({ x: 0, y: 0 });
    sfx("select");
  }, [sfx]);

  // Pointer drag to pan
  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("[data-marker]")) return;
    dragging.current = true;
    last.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    last.current = { x: e.clientX, y: e.clientY };
    setPan((p) => ({ x: p.x + dx, y: p.y + dy }));
  };
  const onPointerUp = (e: React.PointerEvent) => {
    dragging.current = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };

  // Wheel to zoom (with ctrl/meta or plain wheel over the map)
  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    zoom(e.deltaY > 0 ? -0.15 : 0.15);
  };

  const enter = useCallback(
    (r: Region) => {
      sfx("page");
      router.push(`/realm/${r.slug}`);
    },
    [router, sfx],
  );

  const mapDiscovery = discoveries.find((d) => d.location === "map");

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden texture-stone">
      {/* Zoom / reset controls */}
      <div className="absolute bottom-20 right-4 z-30 flex flex-col gap-2 sm:bottom-4 sm:right-20">
        <ControlBtn label="Zoom in" onClick={() => zoom(0.25)}>
          <ZoomIn className="h-5 w-5" aria-hidden />
        </ControlBtn>
        <ControlBtn label="Zoom out" onClick={() => zoom(-0.25)}>
          <ZoomOut className="h-5 w-5" aria-hidden />
        </ControlBtn>
        <ControlBtn label="Reset view" onClick={reset}>
          <Maximize className="h-5 w-5" aria-hidden />
        </ControlBtn>
      </div>

      {/* Title overlay */}
      <div className="pointer-events-none absolute left-1/2 top-6 z-20 -translate-x-1/2 text-center">
        <h1 className="gold-text text-3xl font-semibold tracking-[0.15em] sm:text-4xl">
          The Realm
        </h1>
        <p className="mt-1 text-sm text-[var(--color-ivory)]/70">
          Drag to explore · scroll to zoom · choose a region
        </p>
        {onReplayIntro ? (
          <button
            type="button"
            onClick={onReplayIntro}
            className="pointer-events-auto mt-2 text-xs uppercase tracking-[0.2em] text-[var(--color-gold-aged)]/80 underline-offset-4 hover:underline"
          >
            Replay the Awakening
          </button>
        ) : null}
      </div>

      {/* Pannable viewport */}
      <div
        ref={viewportRef}
        className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onWheel={onWheel}
        role="application"
        aria-label="Interactive map of The Realm. Use the region buttons to navigate, or the menu top-left."
      >
        <motion.div
          className="relative mx-auto my-auto flex h-full w-full items-center justify-center"
          animate={{ x: pan.x, y: pan.y, scale }}
          transition={
            reduced
              ? { duration: 0 }
              : { type: "spring", stiffness: 120, damping: 20 }
          }
          style={{ willChange: "transform" }}
        >
          <div className="relative aspect-[3/2] w-[min(96vw,1200px)]">
            <Image
              src="/mapa.png"
              alt="A hand-drawn medieval map of The Realm — forests, mountains, a river and roads linking five marked locations."
              fill
              priority
              sizes="(max-width: 768px) 96vw, 1200px"
              className="pointer-events-none select-none rounded-sm object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
              draggable={false}
            />

            {/* Region markers */}
            {regions.map((r) => {
              const isActive = activeRegion === r.slug;
              return (
                <button
                  key={r.id}
                  data-marker
                  type="button"
                  onClick={() => enter(r)}
                  onMouseEnter={() => {
                    setHovered(r);
                    sfx("hover");
                  }}
                  onMouseLeave={() => setHovered((h) => (h?.id === r.id ? null : h))}
                  onFocus={() => setHovered(r)}
                  onBlur={() => setHovered((h) => (h?.id === r.id ? null : h))}
                  className="group absolute z-10"
                  style={{
                    left: `${r.marker.x}%`,
                    top: `${r.marker.y}%`,
                    // The marker's own bottom-centre is the staff tip; place that
                    // exactly on the coordinate. Width is fixed so centring is exact.
                    width: 44,
                    height: 54,
                    transform: "translate(-50%, -100%)",
                  }}
                  aria-label={`${r.title} — ${r.plainName}. ${r.tagline}`}
                >
                  {/* tiny dot marking the exact clickable point (debug-friendly, subtle) */}
                  <span
                    className="absolute left-1/2 bottom-0 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full"
                    style={{ backgroundColor: r.mood, boxShadow: `0 0 6px ${r.mood}` }}
                    aria-hidden
                  />

                  {/* Integrated banner label above the pennant */}
                  <span
                    className={`absolute bottom-[46px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[2px] border px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] shadow transition-opacity ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                    }`}
                    style={{
                      fontFamily: "var(--font-cinzel), serif",
                      color: "#1a120a",
                      backgroundColor: r.mood,
                      borderColor: "rgba(0,0,0,0.35)",
                    }}
                  >
                    {r.title}
                  </span>

                  {/* Pennant on a staff. The SVG's bottom-centre (x=22,y=54) is the
                      staff tip and coincides with the button's bottom-centre, i.e.
                      the exact coordinate. Pennant flies to the right of the staff. */}
                  <svg
                    width="44"
                    height="54"
                    viewBox="0 0 44 54"
                    className="absolute inset-0 origin-bottom transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110 drop-shadow-[0_3px_4px_rgba(0,0,0,0.55)]"
                    aria-hidden
                  >
                    {isActive ? <circle cx="22" cy="12" r="11" fill={r.mood} opacity="0.35" /> : null}
                    {/* staff centred at x=22, tip at y=54 */}
                    <line x1="22" y1="8" x2="22" y2="54" stroke="#2c1d10" strokeWidth="2.6" strokeLinecap="round" />
                    {/* pennant */}
                    <path d="M22 5 L41 11 L22 18 Z" fill={r.mood} stroke="#2c1d10" strokeWidth="1.3" strokeLinejoin="round" />
                    {/* finial */}
                    <circle cx="22" cy="5" r="3.2" fill={r.mood} stroke="#2c1d10" strokeWidth="1.3" />
                  </svg>
                </button>
              );
            })}

            {/* Hidden discovery rune on the map */}
            {mapDiscovery ? (
              <button
                type="button"
                data-marker
                onClick={() => {
                  discover(mapDiscovery.id);
                  sfx("select");
                }}
                aria-label="A faint rune glimmers on the map. Examine it."
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2 text-[var(--color-gold-aged)] opacity-30 transition-opacity hover:opacity-90 focus-visible:opacity-90"
                style={{ left: "38%", top: "84%" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
                  <path
                    d="M12 2 L12 22 M6 6 L12 10 M18 6 L12 10 M6 18 L12 14 M18 18 L12 14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </button>
            ) : null}
          </div>
        </motion.div>
      </div>

      {/* Hover tooltip (fixed, follows selection) */}
      {hovered ? (
        <div className="pointer-events-none absolute bottom-6 left-1/2 z-30 w-[min(90vw,420px)] -translate-x-1/2 rounded-md border border-[var(--color-border)] bg-[var(--color-soft-black)]/92 p-4 text-center backdrop-blur">
          <p className="font-[family-name:var(--font-display)] text-lg text-[var(--color-gold-aged)]">
            {hovered.title}
          </p>
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-ivory)]/60">
            {hovered.plainName}
          </p>
          <p className="mt-1 text-sm text-[var(--color-parchment)]">
            {hovered.tagline}
          </p>
        </div>
      ) : null}

      {/* Discovery toast */}
      {mapDiscovery && found.has(mapDiscovery.id) ? (
        <p className="absolute left-4 bottom-4 z-20 max-w-xs rounded border border-[var(--color-border)] bg-[var(--color-soft-black)]/80 px-3 py-2 text-xs italic text-[var(--color-gold-aged)]">
          {mapDiscovery.message}
        </p>
      ) : null}
    </div>
  );
}

function ControlBtn({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-gold-aged)] bg-[var(--color-forest-deep)]/90 text-[var(--color-parchment)] backdrop-blur transition-all hover:shadow-[0_0_14px_rgba(195,164,106,0.4)]"
    >
      {children}
    </button>
  );
}
