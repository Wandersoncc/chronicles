"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ExternalLink, Swords } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/hooks/useReducedMotion";
import { useAudio } from "@/lib/audio/AudioProvider";

/**
 * Accessible modal that presents a project as an opening book (2.5D cover
 * swing + page reveal). Traps focus, closes on Escape / backdrop, and never
 * renders a link that doesn't exist (null URLs show an honest "not available"
 * note rather than a broken button).
 */
export function BookDetail({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const reduced = usePrefersReducedMotion();
  const { sfx } = useAudio();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Focus management + Escape + body scroll lock.
  useEffect(() => {
    if (!project) return;
    const prevActive = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevActive?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div
            className="absolute inset-0 bg-[var(--color-soft-black)]/80 backdrop-blur-sm"
            aria-hidden
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-title"
            className="relative z-10 w-full max-w-2xl"
            initial={reduced ? { opacity: 0 } : { rotateY: -90, opacity: 0 }}
            animate={reduced ? { opacity: 1 } : { rotateY: 0, opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { rotateY: 90, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 1400 }}
          >
            <div className="texture-parchment relative max-h-[85vh] overflow-y-auto rounded-md p-7 shadow-2xl sm:p-10">
              {/* central "spine" crease */}
              <div
                className="pointer-events-none absolute inset-y-4 left-1/2 w-px -translate-x-1/2 bg-[var(--color-wood)]/20"
                aria-hidden
              />

              <button
                ref={closeRef}
                type="button"
                onClick={() => {
                  sfx("select");
                  onClose();
                }}
                className="absolute right-4 top-4 rounded-full border border-[var(--color-wood)]/40 p-2 text-[var(--color-wood)] transition-colors hover:bg-[var(--color-wood)]/10"
                aria-label="Close project"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>

              <p className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.3em] text-[var(--color-gold-aged)]">
                {project.loreLabel}
              </p>
              <h2
                id="book-title"
                className="mt-2 text-3xl text-[var(--color-wood)]"
              >
                {project.title}
              </h2>

              {project.placeholder ? (
                <p className="mt-3 inline-block rounded border border-[var(--color-wood)]/40 bg-[var(--color-wood)]/5 px-3 py-1 text-xs text-[var(--color-wood)]">
                  Draft entry — details are placeholders awaiting the real
                  description.
                </p>
              ) : null}

              <div className="mt-5 space-y-4 text-[var(--color-wood)]">
                {project.description.map((d, i) => (
                  <p key={i}>{d}</p>
                ))}
              </div>

              {/* Tech */}
              <div className="mt-6">
                <h3 className="mb-2 text-sm uppercase tracking-[0.2em] text-[var(--color-wood)]/70">
                  Tools of the Craft
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-sm border border-[var(--color-wood)]/40 bg-[var(--color-wood)]/5 px-3 py-1 text-sm text-[var(--color-wood)]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Challenges */}
              {project.challenges && project.challenges.length > 0 ? (
                <div className="mt-6">
                  <h3 className="mb-2 flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-[var(--color-wood)]/70">
                    <Swords className="h-4 w-4" aria-hidden />
                    Trials Faced
                  </h3>
                  <ul className="list-inside list-disc space-y-1 text-[var(--color-wood)]">
                    {project.challenges.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Links — only real ones */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sfx("select")}
                    className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-wood)] px-4 py-2 text-sm text-[var(--color-wood)] transition-colors hover:bg-[var(--color-wood)] hover:text-[var(--color-parchment)]"
                  >
                    <GithubIcon className="h-4 w-4" />
                    Repository
                  </a>
                ) : null}
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sfx("select")}
                    className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-wood)] px-4 py-2 text-sm text-[var(--color-wood)] transition-colors hover:bg-[var(--color-wood)] hover:text-[var(--color-parchment)]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden />
                    Live Demo
                  </a>
                ) : null}
                {!project.repoUrl && !project.demoUrl ? (
                  <p className="text-sm italic text-[var(--color-wood)]/70">
                    No public repository or demo link yet.
                  </p>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
