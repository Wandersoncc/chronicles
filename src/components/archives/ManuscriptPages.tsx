"use client";

import { ExternalLink } from "lucide-react";
import type { Project } from "@/content/types";
import type { PageData } from "./pages";
import { GithubIcon } from "@/components/ui/BrandIcons";

/**
 * Renders a single manuscript page on aged parchment: illuminated drop-caps,
 * ornamental dividers, legible body text and, on the final page, the project's
 * real links (or an honest note when none exist). Readability always wins over
 * ornament.
 */
export function ManuscriptPages({
  page,
  side,
  project,
}: {
  page: PageData;
  side: "left" | "right";
  project: Project;
}) {
  return (
    <div
      className="relative h-full w-full overflow-hidden texture-parchment"
      style={{
        boxShadow:
          side === "left"
            ? "inset -20px 0 30px -20px rgba(60,40,20,0.5)"
            : "inset 20px 0 30px -20px rgba(60,40,20,0.5)",
      }}
    >
      {/* faint ruling + edge wear */}
      <div className="grain pointer-events-none absolute inset-0 opacity-30" aria-hidden />

      <div className="relative flex h-full flex-col px-7 py-8">
        {page.kind === "blank" ? (
          <div className="flex h-full items-center justify-center opacity-30">
            <Ornament />
          </div>
        ) : (
          <>
            {page.kind === "title" ? (
              <TitlePage page={page} />
            ) : page.kind === "links" ? (
              <LinksPage project={project} heading={page.heading} />
            ) : page.kind === "tech" ? (
              <TechPage page={page} />
            ) : page.kind === "list" ? (
              <ListPage page={page} />
            ) : (
              <ProsePage page={page} />
            )}

            {page.folio ? (
              <p className="mt-auto pt-4 text-center font-[family-name:var(--font-display)] text-[10px] uppercase tracking-[0.3em] text-[var(--color-wood)]/55">
                {page.folio}
              </p>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}

function Ornament() {
  return (
    <svg viewBox="0 0 60 24" width="80" aria-hidden className="text-[var(--color-wood)]">
      <path d="M30 2 C36 10 50 10 58 12 C50 14 36 14 30 22 C24 14 10 14 2 12 C10 10 24 10 30 2 Z"
        fill="currentColor" opacity="0.7" />
    </svg>
  );
}

function Divider() {
  return (
    <div className="my-3 flex items-center justify-center gap-2 text-[var(--color-gold-aged)]">
      <span className="h-px w-10 bg-current opacity-50" />
      <Ornament />
      <span className="h-px w-10 bg-current opacity-50" />
    </div>
  );
}

function TitlePage({ page }: { page: PageData }) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <p className="font-[family-name:var(--font-display)] text-[10px] uppercase tracking-[0.35em] text-[var(--color-gold-aged)]">
        {page.folio}
      </p>
      <Divider />
      <h3 className="px-2 text-2xl leading-tight text-[var(--color-wood)]">
        {page.heading}
      </h3>
      <Divider />
      {page.body?.map((b, i) => (
        <p key={i} className="px-2 text-sm italic text-[var(--color-wood)]/80">
          {b}
        </p>
      ))}
    </div>
  );
}

function ProsePage({ page }: { page: PageData }) {
  return (
    <div>
      {page.heading ? (
        <h3 className="mb-2 text-lg text-[var(--color-wood)]">{page.heading}</h3>
      ) : null}
      <div className="space-y-3 text-sm leading-relaxed text-[var(--color-wood)]">
        {page.body?.map((b, i) => (
          <p
            key={i}
            className={
              page.dropCap && i === 0
                ? "first-letter:float-left first-letter:mr-2 first-letter:font-[family-name:var(--font-display)] first-letter:text-5xl first-letter:leading-[0.8] first-letter:text-[var(--color-gold-aged)]"
                : ""
            }
          >
            {b}
          </p>
        ))}
      </div>
    </div>
  );
}

function ListPage({ page }: { page: PageData }) {
  return (
    <div>
      <h3 className="mb-3 text-lg text-[var(--color-wood)]">{page.heading}</h3>
      <ul className="space-y-2.5 text-sm text-[var(--color-wood)]">
        {page.items?.map((it, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-1 text-[var(--color-gold-aged)]" aria-hidden>
              ❧
            </span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TechPage({ page }: { page: PageData }) {
  return (
    <div>
      <h3 className="mb-3 text-lg text-[var(--color-wood)]">{page.heading}</h3>
      <ul className="flex flex-wrap gap-2">
        {page.items?.map((t) => (
          <li
            key={t}
            className="rounded-sm border border-[var(--color-wood)]/40 bg-[var(--color-wood)]/5 px-3 py-1 text-xs text-[var(--color-wood)]"
          >
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function LinksPage({
  project,
  heading,
}: {
  project: Project;
  heading?: string;
}) {
  const hasLinks = project.repoUrl || project.demoUrl;
  return (
    <div className="flex h-full flex-col">
      <h3 className="mb-3 text-lg text-[var(--color-wood)]">{heading}</h3>
      <div className="flex flex-col gap-3">
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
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
            className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-wood)] px-4 py-2 text-sm text-[var(--color-wood)] transition-colors hover:bg-[var(--color-wood)] hover:text-[var(--color-parchment)]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            Live Demo
          </a>
        ) : null}
        {!hasLinks ? (
          <p className="text-sm italic text-[var(--color-wood)]/70">
            No public repository or demo link yet. These will be inscribed here
            once available.
          </p>
        ) : null}
      </div>
      {project.placeholder ? (
        <p className="mt-auto rounded border border-[var(--color-wood)]/40 bg-[var(--color-wood)]/5 px-3 py-2 text-[11px] text-[var(--color-wood)]/70">
          Draft entry — details are placeholders awaiting the real description.
        </p>
      ) : null}
    </div>
  );
}
