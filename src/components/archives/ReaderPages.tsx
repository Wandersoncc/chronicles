"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/content/types";
import type { PageData } from "./pages";
import { GithubIcon } from "@/components/ui/BrandIcons";

/**
 * Text content laid over ONE page of the illustrated open-book PNG. Renders
 * only HTML/CSS text — it never draws page/paper/book shapes (the art provides
 * those). Sépia-dark ink, serif throughout, sized with clamp() so it stays
 * within the safe zone across widths. A gentle fade plays on page turn; the
 * underlying art is never distorted.
 */
const INK_DARK = "#43301a";
const INK_SOFT = "#6a4f2c";
const GOLD = "#9a7a34";

export function ReaderPages({
  page,
  side,
  project,
  turning,
  reduced,
}: {
  page: PageData;
  side: "left" | "right";
  project: Project;
  turning: null | "next" | "prev";
  reduced: boolean;
}) {
  const content =
    side === "left" ? (
      <LeftContent page={page} />
    ) : (
      <RightContent page={page} project={project} />
    );

  return (
    <motion.div
      key={`${side}-${page.kind}-${page.heading ?? ""}`}
      className="flex h-full w-full flex-col"
      initial={reduced ? false : { opacity: 0, y: turning ? 6 : 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.35 }}
      style={{ color: INK_DARK, fontFamily: "var(--font-book), Georgia, serif" }}
    >
      {content}
    </motion.div>
  );
}

function Chapter({ label }: { label?: string }) {
  if (!label) return null;
  return (
    <p
      className="text-[clamp(8px,1vw,11px)] uppercase tracking-[0.3em]"
      style={{ color: GOLD, fontFamily: "var(--font-cinzel), serif" }}
    >
      {label}
    </p>
  );
}

function LeftContent({ page }: { page: PageData }) {
  // The left page always carries the volume's title/identity.
  return (
    <div className="flex h-full flex-col justify-center text-center">
      <Chapter label={page.folio ?? "Volume"} />
      <h2
        className="mt-2 text-[clamp(16px,2.4vw,30px)] leading-tight"
        style={{ fontFamily: "var(--font-cinzel-decorative), var(--font-cinzel), serif", color: INK_DARK, fontWeight: 700 }}
      >
        {page.heading}
      </h2>
      <div className="mx-auto my-3 flex items-center gap-2" style={{ color: GOLD }} aria-hidden>
        <span className="h-px w-8 bg-current opacity-50" />
        <span>✦</span>
        <span className="h-px w-8 bg-current opacity-50" />
      </div>
      {page.body?.map((b, i) => (
        <p key={i} className="text-[clamp(10px,1.4vw,15px)] italic leading-snug" style={{ color: INK_SOFT }}>
          {b}
        </p>
      ))}
    </div>
  );
}

function RightContent({ page, project }: { page: PageData; project: Project }) {
  if (page.kind === "links") {
    const hasLinks = project.repoUrl || project.demoUrl;
    return (
      <div className="flex h-full flex-col">
        <Chapter label={page.chapter} />
        <h3 className="mb-2 text-[clamp(13px,1.9vw,20px)]" style={{ fontFamily: "var(--font-cinzel), serif", color: INK_DARK }}>
          {page.heading}
        </h3>
        <div className="flex flex-col gap-2 text-[clamp(10px,1.4vw,14px)]">
          {project.repoUrl ? (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline-offset-2 hover:underline" style={{ color: INK_DARK }}>
              <GithubIcon className="h-4 w-4" /> Repository
            </a>
          ) : null}
          {project.demoUrl ? (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline-offset-2 hover:underline" style={{ color: INK_DARK }}>
              <ExternalLink className="h-4 w-4" aria-hidden /> Live Demo
            </a>
          ) : null}
          {!hasLinks ? (
            <p className="italic" style={{ color: INK_SOFT }}>
              No public repository or demo link yet — it will be inscribed here once available.
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <Chapter label={page.chapter} />
      {page.heading ? (
        <h3 className="mb-1.5 text-[clamp(13px,1.9vw,20px)] leading-tight" style={{ fontFamily: "var(--font-cinzel), serif", color: INK_DARK }}>
          {page.heading}
        </h3>
      ) : null}

      {page.body ? (
        <div className="space-y-1.5 text-[clamp(10px,1.4vw,14px)] leading-snug">
          {page.body.map((b, i) => (
            <p
              key={i}
              className={
                page.dropCap && i === 0
                  ? "first-letter:float-left first-letter:mr-1 first-letter:text-[clamp(22px,3.4vw,38px)] first-letter:leading-[0.8] first-letter:font-[family-name:var(--font-cinzel-decorative)]"
                  : ""
              }
            >
              {b}
            </p>
          ))}
        </div>
      ) : null}

      {page.items ? (
        <ul className="space-y-1 text-[clamp(10px,1.3vw,13px)] leading-snug">
          {page.items.map((it, i) => (
            <li key={i} className="flex gap-1.5">
              <span style={{ color: GOLD }} aria-hidden>❧</span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
