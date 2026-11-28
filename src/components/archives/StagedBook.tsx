"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/content/types";
import { type BookAsset, library } from "@/content/assets";
import { OpenBook } from "./OpenBook";
import { buildPages } from "./pages";
import type { BookPhase } from "./bookPhase";
import { isOpen } from "./bookPhase";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * The selected book on centre stage. While closed it is the book's own cut-out
 * image; opening cross-dissolves into OpenBook, which reconstructs the open
 * book from sharp tiled textures (crisp at any size — no upscaled PNG). Page
 * turns animate a leaf; closing reverses the sequence. One continuous object
 * from shelf to reading.
 */
export function StagedBook({
  project,
  asset,
  phase,
  originRect,
  onClose,
}: {
  project: Project;
  asset: BookAsset;
  phase: BookPhase;
  originRect: DOMRect | null;
  onClose: () => void;
}) {
  const reduced = usePrefersReducedMotion();
  const { playSample } = useAudio();
  const pages = buildPages(project);
  const [spread, setSpread] = useState(0);
  const [turning, setTurning] = useState<null | "next" | "prev">(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const open = isOpen(phase);
  const reading = phase === "reading";
  const returning = phase === "returning";

  // Open-book display size (keeps the art's aspect ratio).
  const OPEN_W = 720;
  const OPEN_H = Math.round((OPEN_W * library.openBookSize.h) / library.openBookSize.w);
  const closedAspect = asset.size.w / asset.size.h;
  const CLOSED_H = OPEN_H * 0.96;
  const CLOSED_W = CLOSED_H * closedAspect;

  useEffect(() => {
    if (reading) closeRef.current?.focus();
  }, [reading]);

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

  // FLIP: start/end the closed book over the shelf gap it came from.
  const atOrigin = (() => {
    if (typeof window === "undefined" || !originRect) {
      return { x: 0, y: 60, scale: 0.4, rotateY: -20, opacity: 0 };
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cx = originRect.left + originRect.width / 2;
    const cy = originRect.top + originRect.height / 2;
    return {
      x: cx - vw / 2,
      y: cy - vh / 2,
      scale: originRect.height / CLOSED_H,
      rotateY: 0,
      opacity: 1,
    };
  })();
  const centered = { x: 0, y: 0, scale: 1, rotateY: 0, opacity: 1 };
  const wrapperAnim = phase === "pulling" || returning ? atOrigin : centered;

  return (
    <motion.div
      className="pointer-events-none fixed left-1/2 top-1/2 z-[1] flex items-center justify-center"
      style={{ transformStyle: "preserve-3d", perspective: 1800 }}
      initial={atOrigin}
      animate={reduced ? centered : wrapperAnim}
      transition={{ type: "spring", stiffness: 70, damping: 16, mass: 0.9 }}
    >
      <div
        className="pointer-events-auto relative"
        style={{ width: OPEN_W, height: OPEN_H, marginLeft: -OPEN_W / 2, marginTop: -OPEN_H / 2 }}
      >
        {/* Close control */}
        {reading && (
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close the book and return it to the shelf"
            className="absolute -top-6 right-2 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-gold-aged)] bg-[var(--color-forest-deep)]/95 text-[var(--color-parchment)] shadow-lg transition-all hover:shadow-[0_0_16px_rgba(195,164,106,0.5)]"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        )}

        {/* CLOSED book (its own cut-out) — visible until it opens */}
        <motion.div
          className="absolute left-1/2 top-1/2"
          style={{ width: CLOSED_W, height: CLOSED_H, x: "-50%", y: "-50%" }}
          animate={{ opacity: open ? 0 : 1, rotateY: open ? -20 : 0 }}
          transition={{ duration: reduced ? 0 : 0.5 }}
          aria-hidden={open}
        >
          <Image
            src={asset.art}
            alt={open ? "" : `The cover of ${project.title}`}
            fill
            sizes="40vw"
            className="object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.6)]"
            draggable={false}
          />
        </motion.div>

        {/* OPEN book — reconstructed in sharp texture layers (not a blurry PNG) */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={false}
          animate={{ opacity: open ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.6, delay: open && !reduced ? 0.25 : 0 }}
          style={{ pointerEvents: open ? "auto" : "none" }}
        >
          <OpenBook
            width={OPEN_W}
            height={OPEN_H}
            pages={pages}
            spread={spread}
            turning={turning}
            project={project}
            reduced={reduced}
          />
        </motion.div>

        {/* Reading controls */}
        {reading && (
          <div className="absolute -bottom-16 left-1/2 flex -translate-x-1/2 items-center gap-4">
            <PageBtn label="Previous page" disabled={spread <= 0} onClick={goPrev}>
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </PageBtn>
            <span
              className="text-xs uppercase tracking-[0.2em] text-[var(--color-ivory)]/70"
              style={{ fontFamily: "var(--font-cinzel), serif" }}
            >
              {Math.floor(spread / 2) + 1} / {Math.ceil(pages.length / 2)}
            </span>
            <PageBtn label="Next page" disabled={spread >= maxSpread} onClick={goNext}>
              <ChevronRight className="h-5 w-5" aria-hidden />
            </PageBtn>
          </div>
        )}
      </div>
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
