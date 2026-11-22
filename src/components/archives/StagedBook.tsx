"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/content/types";
import { leatherOf } from "./bookArt";
import { BookCover } from "./BookCover";
import { ManuscriptPages } from "./ManuscriptPages";
import { buildPages } from "./pages";
import type { BookPhase } from "./bookPhase";
import { isOpen } from "./bookPhase";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * The selected book on centre stage. The same element that left the shelf
 * (shared layoutId) travels here, rotates to show its cover, then the cover
 * swings open around the spine to reveal two manuscript pages. Page turns
 * rotate a leaf around the central binding. Closing reverses everything.
 *
 * The book is one continuous object across every phase — no element appears or
 * disappears to fake the motion.
 */
export function StagedBook({
  project,
  phase,
  originRect,
  onClose,
}: {
  project: Project;
  phase: BookPhase;
  originRect: DOMRect | null;
  onClose: () => void;
}) {
  const reduced = usePrefersReducedMotion();
  const { playSample } = useAudio();
  const l = leatherOf(project);
  const pages = buildPages(project);
  const [spread, setSpread] = useState(0); // index of the left page of the visible spread
  const [turning, setTurning] = useState<null | "next" | "prev">(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const open = isOpen(phase);
  const reading = phase === "reading";
  const returning = phase === "returning";

  // Book geometry (half = one page width).
  const PAGE_W = 300;
  const PAGE_H = 420;

  // FLIP: compute the transform that places the closed book exactly over the
  // shelf gap it came from, so "pulling"/"returning" start/end there and the
  // book travels continuously to/from centre. Falls back to a gentle rise if
  // the origin rect is unavailable.
  const atOrigin = (() => {
    if (typeof window === "undefined" || !originRect) {
      return { x: 0, y: 40, scale: 0.4, rotateY: -25, opacity: 0 };
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const originCx = originRect.left + originRect.width / 2;
    const originCy = originRect.top + originRect.height / 2;
    return {
      x: originCx - vw / 2,
      y: originCy - vh / 2,
      scale: originRect.width / PAGE_W, // shrink closed book to spine width
      rotateY: -72, // seen nearly edge-on, like a spine
      opacity: 1,
    };
  })();

  const centered = { x: 0, y: 0, scale: 1, rotateY: open ? 0 : -18, opacity: 1 };
  const wrapperAnim =
    phase === "pulling" || returning ? atOrigin : centered;

  // Focus the close button when reading begins.
  useEffect(() => {
    if (reading) closeRef.current?.focus();
  }, [reading]);

  // Keyboard: arrows to turn, Escape to close.
  useEffect(() => {
    if (!reading) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reading, spread]);

  const maxSpread = Math.max(0, pages.length - 2);

  function goNext() {
    if (turning || spread >= maxSpread) return;
    playSample("page-turn", 120, 0.95 + Math.random() * 0.12);
    setTurning("next");
    window.setTimeout(() => {
      setSpread((s) => Math.min(maxSpread, s + 2));
      setTurning(null);
    }, reduced ? 0 : 620);
  }
  function goPrev() {
    if (turning || spread <= 0) return;
    playSample("page-turn", 120, 0.95 + Math.random() * 0.12);
    setTurning("prev");
    window.setTimeout(() => {
      setSpread((s) => Math.max(0, s - 2));
      setTurning(null);
    }, reduced ? 0 : 620);
  }

  // Cover rotation by phase: closed (0deg) → open (-160deg around left edge).
  const coverRotate = open ? -160 : 0;

  return (
    <motion.div
      // Fixed, centred positioning container. The book's own width grows when
      // it opens; the wrapper animates the FLIP from the shelf gap to centre.
      className="pointer-events-none fixed left-1/2 top-1/2 z-[1] flex items-center justify-center"
      style={{ transformStyle: "preserve-3d", perspective: 1600 }}
      initial={atOrigin}
      animate={reduced ? { x: 0, y: 0, scale: 1, rotateY: 0, opacity: 1 } : wrapperAnim}
      transition={{ type: "spring", stiffness: 70, damping: 16, mass: 0.9 }}
    >
    <motion.div
      className="pointer-events-auto relative"
      style={{
        width: open ? PAGE_W * 2 : PAGE_W,
        height: PAGE_H,
        marginLeft: open ? -PAGE_W : -PAGE_W / 2,
        marginTop: -PAGE_H / 2,
        transformStyle: "preserve-3d",
      }}
      animate={{ width: open ? PAGE_W * 2 : PAGE_W }}
      transition={{ duration: reduced ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Close control */}
      {reading && (
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close the book and return it to the shelf"
          className="absolute -top-5 -right-5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-gold-aged)] bg-[var(--color-forest-deep)]/95 text-[var(--color-parchment)] shadow-lg transition-all hover:shadow-[0_0_16px_rgba(195,164,106,0.5)]"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      )}

      {/* Back cover / base slab of the open book (leather, behind the pages) */}
      <div
        className="absolute inset-y-0 right-0 rounded-r-md"
        style={{
          width: PAGE_W,
          background: `linear-gradient(135deg, ${l.light}, ${l.base} 60%, ${l.dark})`,
          boxShadow: "0 34px 60px rgba(0,0,0,0.6)",
        }}
        aria-hidden
      />
      {/* back cover slab (left) so both halves rest on leather */}
      <div
        className="absolute inset-y-0 left-0 rounded-l-md"
        style={{
          width: PAGE_W,
          background: `linear-gradient(225deg, ${l.light}, ${l.base} 60%, ${l.dark})`,
        }}
        aria-hidden
      />

      {open && (
        <>
          {/* visible page-stack thickness on the outer edges */}
          <div
            className="pointer-events-none absolute left-[2px] top-2 bottom-2 w-2 rounded-l-[2px]"
            style={{ background: "repeating-linear-gradient(0deg,#efe3c4 0 1px,#d8c6a0 1px 2px)" }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute right-[2px] top-2 bottom-2 w-2 rounded-r-[2px]"
            style={{ background: "repeating-linear-gradient(0deg,#efe3c4 0 1px,#d8c6a0 1px 2px)" }}
            aria-hidden
          />

          {/* Right-hand page */}
          <div
            className="absolute inset-y-2 overflow-hidden rounded-r-[3px]"
            style={{ right: 10, width: PAGE_W - 16 }}
          >
            <ManuscriptPages
              page={pages[Math.min(spread + 1, pages.length - 1)]}
              side="right"
              project={project}
            />
          </div>

          {/* Left-hand page */}
          <div
            className="absolute inset-y-2 overflow-hidden rounded-l-[3px]"
            style={{ left: 10, width: PAGE_W - 16 }}
          >
            <ManuscriptPages page={pages[spread]} side="left" project={project} />
          </div>

          {/* Central binding gutter — the natural crease/shadow at the spine */}
          <div
            className="pointer-events-none absolute inset-y-2 left-1/2 z-10 w-16 -translate-x-1/2"
            style={{
              background:
                "linear-gradient(90deg, rgba(40,26,10,0) 0%, rgba(40,26,10,0.42) 44%, rgba(30,18,6,0.6) 50%, rgba(40,26,10,0.42) 56%, rgba(40,26,10,0) 100%)",
            }}
            aria-hidden
          />
          {/* thin highlight on the crease to suggest the fold */}
          <div
            className="pointer-events-none absolute inset-y-2 left-1/2 z-10 w-px -translate-x-1/2"
            style={{ background: "rgba(255,248,225,0.25)" }}
            aria-hidden
          />
        </>
      )}

      {/* Turning leaf — a real page rotating around the central binding */}
      {open && turning && !reduced && (
        <motion.div
          className="absolute inset-y-2 z-20"
          style={{
            width: PAGE_W - 16,
            left: turning === "next" ? "50%" : undefined,
            right: turning === "prev" ? "50%" : undefined,
            transformStyle: "preserve-3d",
            transformOrigin: turning === "next" ? "left center" : "right center",
            backfaceVisibility: "hidden",
          }}
          initial={{ rotateY: 0 }}
          animate={{ rotateY: turning === "next" ? -172 : 172 }}
          transition={{ duration: 0.62, ease: [0.3, 0, 0.3, 1] }}
        >
          <div className="h-full w-full overflow-hidden rounded-[3px]">
            <ManuscriptPages
              page={pages[turning === "next" ? spread + 1 : spread]}
              side={turning === "next" ? "right" : "left"}
              project={project}
            />
          </div>
          {/* moving shadow that follows the curl */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                turning === "next"
                  ? "linear-gradient(90deg, rgba(0,0,0,0.3), transparent 35%)"
                  : "linear-gradient(270deg, rgba(0,0,0,0.3), transparent 35%)",
            }}
            aria-hidden
          />
        </motion.div>
      )}

      {/* FRONT COVER — swings open around the spine (left edge) */}
      <motion.div
        className="absolute inset-y-0 left-0 z-10 origin-left rounded-l-md"
        style={{
          width: PAGE_W,
          transformStyle: "preserve-3d",
          transformOrigin: "left center",
          backfaceVisibility: "hidden",
        }}
        animate={reduced ? { rotateY: open ? -160 : 0 } : { rotateY: coverRotate }}
        transition={{ duration: reduced ? 0 : 1.0, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* outer leather face — SAME identity component as the shelf spine */}
        <div
          className="absolute inset-0 overflow-hidden rounded-l-md rounded-r-sm"
          style={{
            boxShadow: "0 20px 36px rgba(0,0,0,0.55)",
            backfaceVisibility: "hidden",
          }}
        >
          <BookCover project={project} face="cover" className="rounded-l-md rounded-r-sm" />
        </div>
        {/* inner cover (visible when open) — leather edge + marbled endpaper */}
        <div
          className="absolute inset-0 overflow-hidden rounded-l-md"
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            background:
              "radial-gradient(120% 100% at 80% 20%, #efe3c6, #d8c49a 70%, #c3ad80)",
            boxShadow: "inset 0 0 30px rgba(120,90,50,0.35)",
          }}
          aria-hidden
        >
          <div className="absolute inset-y-0 right-0 w-3" style={{ background: `linear-gradient(270deg, ${l.edge}, transparent)` }} />
          <div className="grain absolute inset-0 opacity-[0.08]" />
        </div>
      </motion.div>

      {/* Reading controls */}
      {reading && (
        <div className="absolute -bottom-14 left-1/2 flex -translate-x-1/2 items-center gap-4">
          <PageBtn label="Previous page" disabled={spread <= 0} onClick={goPrev}>
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </PageBtn>
          <span className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.2em] text-[var(--color-ivory)]/70">
            {Math.floor(spread / 2) + 1} / {Math.ceil(pages.length / 2)}
          </span>
          <PageBtn label="Next page" disabled={spread >= maxSpread} onClick={goNext}>
            <ChevronRight className="h-5 w-5" aria-hidden />
          </PageBtn>
        </div>
      )}
    </motion.div>
    </motion.div>
  );
}

function PageBtn({
  children,
  label,
  disabled,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-gold-aged)] bg-[var(--color-forest-deep)]/90 text-[var(--color-parchment)] transition-all hover:shadow-[0_0_14px_rgba(195,164,106,0.45)] disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
}
