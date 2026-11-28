"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/content/types";
import { type BookAsset, library, openBookLayout } from "@/content/assets";
import { ManuscriptPages } from "./ManuscriptPages";
import { buildPages } from "./pages";
import type { BookPhase } from "./bookPhase";
import { isOpen } from "./bookPhase";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * The selected book on centre stage, built from the real raster artwork — the
 * book's own cut-out while closed, cross-dissolving into livro-aberto.png when
 * it opens. Project text is laid over the open-book image's two page areas
 * (geometry from assets.openBookLayout), so the paper, leather and binding are
 * the photographed material, not CSS. Page turns animate a leaf; closing
 * reverses the sequence. One continuous object from shelf to reading.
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

        {/* OPEN book — the real open-book image + text overlay */}
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: open ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.6, delay: open && !reduced ? 0.25 : 0 }}
          style={{ pointerEvents: open ? "auto" : "none" }}
        >
          <Image
            src={library.openBook}
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 100vw, 720px"
            className="object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.6)]"
            draggable={false}
          />

          {/* LEFT page text */}
          <PageArea layout={openBookLayout.leftPage}>
            <ManuscriptPages page={pages[spread]} side="left" project={project} />
          </PageArea>

          {/* RIGHT page text */}
          <PageArea layout={openBookLayout.rightPage}>
            <ManuscriptPages
              page={pages[Math.min(spread + 1, pages.length - 1)]}
              side="right"
              project={project}
            />
          </PageArea>

          {/* Turning leaf */}
          {open && turning && !reduced && (
            <motion.div
              className="absolute z-20"
              style={{
                top: `${openBookLayout.leftPage.top}%`,
                height: `${openBookLayout.leftPage.height}%`,
                width: `${openBookLayout.leftPage.width}%`,
                left: turning === "next" ? "50%" : `${openBookLayout.leftPage.left}%`,
                transformStyle: "preserve-3d",
                transformOrigin: turning === "next" ? "left center" : "right center",
                backfaceVisibility: "hidden",
              }}
              initial={{ rotateY: 0 }}
              animate={{ rotateY: turning === "next" ? -168 : 168 }}
              transition={{ duration: 0.62, ease: [0.3, 0, 0.3, 1] }}
            >
              <div
                className="h-full w-full"
                style={{
                  backgroundImage: "url('/assets/textures/papel.png')",
                  backgroundSize: "cover",
                  boxShadow: "0 0 18px rgba(0,0,0,0.3)",
                }}
              />
            </motion.div>
          )}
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

/** Positions a text block over one page of the open-book image. */
function PageArea({
  layout,
  children,
}: {
  layout: { top: number; left: number; width: number; height: number };
  children: React.ReactNode;
}) {
  return (
    <div
      className="absolute overflow-hidden"
      style={{
        top: `${layout.top}%`,
        left: `${layout.left}%`,
        width: `${layout.width}%`,
        height: `${layout.height}%`,
      }}
    >
      {children}
    </div>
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
