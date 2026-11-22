"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/content/types";
import { leatherOf } from "./bookArt";
import { CoverArt } from "./CoverArt";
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

      {/* Back cover / base of the open book (right side stays put) */}
      <div
        className="absolute inset-y-0 right-0 rounded-r-md"
        style={{
          width: open ? PAGE_W : PAGE_W,
          background: `linear-gradient(135deg, ${l.light}, ${l.base} 60%, ${l.dark})`,
          boxShadow: "0 30px 50px rgba(0,0,0,0.6)",
          transform: open ? "translateX(0)" : "translateX(0)",
        }}
        aria-hidden
      />

      {/* Right-hand page block (thickness) */}
      {open && (
        <div
          className="absolute inset-y-1 right-1 overflow-hidden rounded-r-sm"
          style={{ width: PAGE_W - 8 }}
        >
          <ManuscriptPages
            page={pages[Math.min(spread + 1, pages.length - 1)]}
            side="right"
            project={project}
          />
          {/* binding shadow */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-16"
            style={{ background: "linear-gradient(90deg, rgba(40,26,10,0.5), transparent)" }}
            aria-hidden
          />
        </div>
      )}

      {/* Left-hand page block, revealed under the cover */}
      {open && (
        <div
          className="absolute inset-y-1 left-1 overflow-hidden rounded-l-sm"
          style={{ width: PAGE_W - 8 }}
        >
          <ManuscriptPages
            page={pages[spread]}
            side="left"
            project={project}
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-16"
            style={{ background: "linear-gradient(270deg, rgba(40,26,10,0.5), transparent)" }}
            aria-hidden
          />
        </div>
      )}

      {/* Turning leaf */}
      {open && turning && !reduced && (
        <motion.div
          className="absolute inset-y-1 z-20"
          style={{
            width: PAGE_W - 8,
            left: turning === "next" ? PAGE_W : 4,
            transformStyle: "preserve-3d",
            transformOrigin: turning === "next" ? "left center" : "right center",
            backfaceVisibility: "hidden",
          }}
          initial={{ rotateY: turning === "next" ? 0 : 0 }}
          animate={{ rotateY: turning === "next" ? -175 : 175 }}
          transition={{ duration: 0.62, ease: [0.3, 0, 0.3, 1] }}
        >
          <div className="h-full w-full overflow-hidden rounded-sm">
            <ManuscriptPages
              page={pages[turning === "next" ? spread + 1 : spread]}
              side={turning === "next" ? "right" : "left"}
              project={project}
            />
          </div>
          {/* page curl shadow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.25), transparent 30%)" }}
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
        {/* outer leather face */}
        <div
          className="absolute inset-0 overflow-hidden rounded-l-md rounded-r-sm"
          style={{
            background: `linear-gradient(135deg, ${l.light}, ${l.base} 55%, ${l.dark})`,
            boxShadow: "inset 0 0 30px rgba(0,0,0,0.5), 0 20px 36px rgba(0,0,0,0.55)",
            backfaceVisibility: "hidden",
          }}
        >
          {/* gilt frame */}
          <div className="absolute inset-3 rounded-sm border-2" style={{ borderColor: "rgba(195,164,106,0.55)" }} />
          <div className="absolute inset-5 rounded-sm border" style={{ borderColor: "rgba(195,164,106,0.3)" }} />
          {/* inset painted scene */}
          <div className="absolute inset-x-6 top-10 bottom-20 overflow-hidden rounded-sm border" style={{ borderColor: "rgba(195,164,106,0.4)" }}>
            <CoverArt scene={project.coverScene ?? "castle"} className="h-full w-full" />
          </div>
          {/* embossed title */}
          <div className="absolute inset-x-4 bottom-5 text-center">
            <p className="font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.12em] text-[#e8cf93]" style={{ textShadow: "0 1px 1px rgba(0,0,0,0.6)" }}>
              {project.title}
            </p>
          </div>
          {/* corner bosses */}
          {["top-2 left-2", "top-2 right-2", "bottom-2 left-2", "bottom-2 right-2"].map((pos) => (
            <span key={pos} className={`absolute ${pos} h-3 w-3 rounded-full`} style={{ background: "radial-gradient(circle,#d8bd82,#8a6f3a)" }} aria-hidden />
          ))}
        </div>
        {/* inner cover (visible when open) */}
        <div
          className="absolute inset-0 rounded-l-md"
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            background: "linear-gradient(135deg,#e8dcbe,#d6c49c)",
            boxShadow: "inset 0 0 30px rgba(120,90,50,0.3)",
          }}
          aria-hidden
        />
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
