"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/content/types";
import {
  bookAssets,
  library,
  activeShelf,
  booksIllustratedReady,
} from "@/content/assets";
import { BookOnShelf } from "./BookOnShelf";
import { StagedBook } from "./StagedBook";
import type { BookPhase } from "./bookPhase";
import { isStaged } from "./bookPhase";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * The interactive medieval library. The empty-shelf photograph is the scene;
 * the eight provided book cut-outs are positioned over the plank by
 * proportional coordinates (so they stay aligned at any width). Selecting a
 * book runs a continuous sequence — pull from its exact spot (FLIP), travel to
 * centre, open the real open-book image with the project's pages — then
 * reverses back into the same gap. Real sound samples fire per phase.
 */
export function MedievalBookshelf({ projects }: { projects: Project[] }) {
  const reduced = usePrefersReducedMotion();
  const { playSample } = useAudio();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [phase, setPhase] = useState<BookPhase>("rest");
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);
  const timers = useRef<number[]>([]);

  const active = projects.find((p) => p.id === activeId) ?? null;

  const clearTimers = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };
  const after = (ms: number, fn: () => void) => {
    const t = window.setTimeout(fn, reduced ? 0 : ms);
    timers.current.push(t);
  };
  useEffect(() => () => clearTimers(), []);

  const select = useCallback(
    (project: Project, rect: DOMRect) => {
      if (activeId) return;
      clearTimers();
      setOriginRect(rect);
      setActiveId(project.id);
      setPhase("pulling");
      playSample("book-pull", 0, 1);
      after(560, () => setPhase("centering"));
      after(1240, () => {
        setPhase("opening");
        playSample("book-open", 0, 1);
      });
      after(2300, () => setPhase("reading"));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeId, playSample],
  );

  const close = useCallback(() => {
    clearTimers();
    setPhase("closing");
    playSample("book-close", 0, 1);
    after(1050, () => {
      setPhase("returning");
      playSample("book-place", 0, 1);
    });
    after(1850, () => {
      setPhase("rest");
      setActiveId(null);
      setOriginRect(null);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playSample]);

  const staged = isStaged(phase);

  // Pair each project with its bound book asset.
  const shelf = projects
    .map((p) => ({ project: p, asset: bookAssets[p.bookIndex] }))
    .filter((e) => e.asset);

  return (
    <div className="relative">
      <div
        className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-md shadow-2xl"
        style={{ aspectRatio: `${library.shelfSize.w} / ${library.shelfSize.h}` }}
      >
        {/* Shelf scene (illustrated when ready, else the placeholder) */}
        <Image
          src={activeShelf}
          alt="An ornate medieval bookshelf flanked by busts, ivy, a candle and an hourglass."
          fill
          priority
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover"
        />

        {/* warm candle glow that dims while a book is staged */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(70% 60% at 50% 45%, rgba(255,210,140,0.10), transparent 72%)" }}
          animate={{ opacity: staged ? 0.35 : 1 }}
          transition={{ duration: 0.6 }}
          aria-hidden
        />

        {/* The eight physical books */}
        {shelf.map(({ project, asset }) => (
          <BookOnShelf
            key={project.id}
            project={project}
            asset={asset}
            onSelect={(rect) => select(project, rect)}
            hidden={activeId === project.id}
          />
        ))}
      </div>

      {/* Honest notice while the shelf/book art is still the mismatched,
          semi-realistic placeholder (the open book is illustrated). Removed
          automatically once the illustrated assets are flagged ready. */}
      {!(library.shelfIllustratedReady && booksIllustratedReady) ? (
        <p
          className="mx-auto mt-4 max-w-2xl rounded-sm border border-[var(--color-gold-aged)]/40 bg-[var(--color-soft-black)]/55 px-4 py-2 text-center text-xs text-[var(--color-ivory)]/70"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Note: the shelf and closed books are placeholder art in a different
          (semi-realistic) style. Illustrated versions matching the open book
          are pending — drop them in and they replace these automatically.
        </p>
      ) : null}

      {/* Staged overlay */}
      <AnimatePresence>
        {staged && active ? (
          <div className="fixed inset-0 z-[110]">
            <motion.button
              type="button"
              aria-label="Close the book"
              onClick={close}
              className="absolute inset-0 bg-[var(--color-soft-black)]/75 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <StagedBook
              project={active}
              asset={bookAssets[active.bookIndex]}
              phase={phase}
              originRect={originRect}
              onClose={close}
            />
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
