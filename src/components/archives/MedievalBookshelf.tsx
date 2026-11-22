"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/content/types";
import { BookOnShelf } from "./BookOnShelf";
import { StagedBook } from "./StagedBook";
import type { BookPhase } from "./bookPhase";
import { isStaged } from "./bookPhase";
import { useAudio } from "@/lib/audio/AudioProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * A small interactive medieval library. The ornate shelf (estante.png) is the
 * scene; the books are independent 3D objects standing on its plank. Selecting
 * one runs a continuous cinematic sequence — pull out of the exact shelf gap,
 * travel to centre, rotate, open, read — then reverses it so the very same
 * book slots back into place. Continuity is achieved with a FLIP: the staged
 * book animates from the clicked book's real screen rectangle.
 *
 * Sounds (real MP3s in /public) fire precisely at each phase boundary.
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

  // Forward sequence: pull → centre → open → read, with synced sounds.
  const select = useCallback(
    (project: Project, rect: DOMRect) => {
      if (activeId) return; // ignore clicks mid-sequence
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

  // Reverse sequence: close → return → rest.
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

  return (
    <div className="relative">
      {/* ---- Shelf scene with books standing on the plank ------------- */}
      <div className="relative mx-auto w-full max-w-3xl" style={{ perspective: 1800 }}>
        <div className="relative aspect-[1923/818] w-full overflow-hidden rounded-md shadow-2xl">
          <Image
            src="/estante.png"
            alt="An ornate medieval bookshelf of dark carved wood, flanked by marble busts, ivy, a candle and an hourglass."
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
          {/* warm reading glow that dims while a book is staged */}
          <motion.div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(60% 50% at 50% 40%, rgba(255,210,140,0.12), transparent 70%)" }}
            animate={{ opacity: staged ? 0.3 : 1 }}
            transition={{ duration: 0.6 }}
            aria-hidden
          />

          {/* Books row, positioned over the shelf plank */}
          <div
            className="absolute left-[16%] right-[16%] flex items-end justify-center gap-[1.5%]"
            style={{ top: "26%", bottom: "26%", transformStyle: "preserve-3d" }}
          >
            {projects.map((project, i) => (
              <BookOnShelf
                key={project.id}
                project={project}
                index={i}
                onSelect={(rect) => select(project, rect)}
                hidden={activeId === project.id}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ---- Staged overlay ------------------------------------------- */}
      <AnimatePresence>
        {staged && active ? (
          <div className="fixed inset-0 z-[110]">
            {/* darkened ambience — shelf stays faintly visible behind */}
            <motion.button
              type="button"
              aria-label="Close the book"
              onClick={close}
              className="absolute inset-0 bg-[var(--color-soft-black)]/70 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <StagedBook
              project={active}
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
