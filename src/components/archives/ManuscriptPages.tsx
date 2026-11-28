"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/content/types";
import type { PageData } from "./pages";
import { decorations } from "@/content/assets";
import { GithubIcon } from "@/components/ui/BrandIcons";

/**
 * Renders one page's text, laid transparently over the open-book image's paper
 * (the photographed page provides the material; this adds only ink). Ink is
 * dark brown for strong contrast on aged paper; gold is reserved for small
 * ornaments that have enough contrast. Readability wins over decoration.
 */

const INK = "#3a2a16";
const INK_SOFT = "#5a4428";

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
      className="relative flex h-full w-full flex-col px-[8%] py-[7%]"
      style={{
        color: INK,
        fontFamily: "var(--font-eb-garamond), Georgia, serif",
        // subtle curvature shading toward the central binding
        maskImage:
          side === "left"
            ? "linear-gradient(90deg, #000 86%, rgba(0,0,0,0.82))"
            : "linear-gradient(270deg, #000 86%, rgba(0,0,0,0.82))",
      }}
    >
      {page.kind === "blank" ? (
        <div className="flex h-full items-center justify-center opacity-40">
          <Divider />
        </div>
      ) : page.kind === "title" ? (
        <TitlePage page={page} />
      ) : page.kind === "links" ? (
        <LinksPage project={project} page={page} />
      ) : page.kind === "tech" ? (
        <TechPage page={page} />
      ) : page.kind === "list" ? (
        <ListPage page={page} />
      ) : (
        <ProsePage page={page} />
      )}

      {page.folio && page.kind !== "blank" ? (
        <p
          className="mt-auto pt-2 text-center text-[clamp(7px,1.1vw,11px)] uppercase tracking-[0.3em]"
          style={{ color: INK_SOFT, fontFamily: "var(--font-cinzel), serif" }}
        >
          {page.folio}
        </p>
      ) : null}
    </div>
  );
}

function Chapter({ label }: { label?: string }) {
  if (!label) return null;
  return (
    <p
      className="text-[clamp(7px,1vw,10px)] uppercase tracking-[0.35em]"
      style={{ color: "#8a6a2e", fontFamily: "var(--font-cinzel), serif" }}
    >
      {label}
    </p>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="mb-1 text-[clamp(13px,2.1vw,22px)] leading-tight"
      style={{ color: INK, fontFamily: "var(--font-cinzel), serif", fontWeight: 600 }}
    >
      {children}
    </h3>
  );
}

function Divider() {
  return (
    <span className="relative my-2 block h-[14px] w-full opacity-80">
      <Image src={decorations.divider1} alt="" fill className="object-contain" />
    </span>
  );
}

function TitlePage({ page }: { page: PageData }) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <Chapter label={page.folio} />
      <Divider />
      <h3
        className="px-1 text-[clamp(15px,2.6vw,26px)] leading-tight"
        style={{ color: INK, fontFamily: "var(--font-cinzel-decorative), var(--font-cinzel), serif", fontWeight: 700 }}
      >
        {page.heading}
      </h3>
      <Divider />
      {page.body?.map((b, i) => (
        <p key={i} className="px-1 text-[clamp(9px,1.5vw,15px)] italic leading-snug" style={{ color: INK_SOFT }}>
          {b}
        </p>
      ))}
    </div>
  );
}

function ProsePage({ page }: { page: PageData }) {
  return (
    <div className="overflow-hidden">
      <Chapter label={page.chapter} />
      <Heading>{page.heading}</Heading>
      <div className="space-y-2 text-[clamp(9px,1.5vw,15px)] leading-snug">
        {page.body?.map((b, i) => (
          <p
            key={i}
            className={
              page.dropCap && i === 0
                ? "first-letter:float-left first-letter:mr-1 first-letter:text-[clamp(26px,4.4vw,44px)] first-letter:leading-[0.8] first-letter:font-[family-name:var(--font-cinzel-decorative)]"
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
    <div className="overflow-hidden">
      <Chapter label={page.chapter} />
      <Heading>{page.heading}</Heading>
      <ul className="space-y-1.5 text-[clamp(9px,1.4vw,14px)] leading-snug">
        {page.items?.map((it, i) => (
          <li key={i} className="flex gap-1.5">
            <span className="mt-[2px] text-[#8a6a2e]" aria-hidden>❧</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TechPage({ page }: { page: PageData }) {
  return (
    <div className="overflow-hidden">
      <Chapter label={page.chapter} />
      <Heading>{page.heading}</Heading>
      {page.items && page.items.length > 0 ? (
        <ul className="flex flex-wrap gap-1.5 text-[clamp(8px,1.3vw,13px)]">
          {page.items.map((t) => (
            <li
              key={t}
              className="rounded-sm border px-2 py-0.5"
              style={{ borderColor: "rgba(90,68,40,0.5)", color: INK }}
            >
              {t}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[clamp(9px,1.4vw,14px)] italic" style={{ color: INK_SOFT }}>
          To be recorded.
        </p>
      )}
    </div>
  );
}

function LinksPage({ project, page }: { project: Project; page: PageData }) {
  const hasLinks = project.repoUrl || project.demoUrl;
  return (
    <div className="flex h-full flex-col overflow-hidden">
      <Chapter label={page.chapter} />
      <Heading>{page.heading}</Heading>
      <div className="flex flex-col gap-2 text-[clamp(9px,1.4vw,14px)]">
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 underline-offset-2 hover:underline"
            style={{ color: INK }}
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
            className="inline-flex items-center gap-2 underline-offset-2 hover:underline"
            style={{ color: INK }}
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            Live Demo
          </a>
        ) : null}
        {!hasLinks ? (
          <p className="italic" style={{ color: INK_SOFT }}>
            No public repository or demo link yet — it will be inscribed here
            once available.
          </p>
        ) : null}
      </div>
      {project.placeholder && !project.unwritten ? (
        <p className="mt-auto text-[clamp(7px,1.1vw,11px)] italic" style={{ color: INK_SOFT }}>
          Draft entry — details are placeholders awaiting the real description.
        </p>
      ) : null}
    </div>
  );
}
