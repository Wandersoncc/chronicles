import type { Project } from "@/content/types";

/**
 * A single manuscript page descriptor. The reader shows two at a time as an
 * open spread. Pages are padded to an even count so every spread is balanced.
 * Content is organised as chapters (The Tale / Challenge / Craft / Instruments
 * / Outcome). Unwritten volumes get an honest "chapter to come" page.
 */
export type PageKind = "title" | "prose" | "list" | "tech" | "links" | "blank";

export interface PageData {
  kind: PageKind;
  /** Chapter eyebrow, e.g. "Chapter II". */
  chapter?: string;
  heading?: string;
  body?: string[];
  items?: string[];
  folio?: string;
  dropCap?: boolean;
}

export function buildPages(project: Project): PageData[] {
  const pages: PageData[] = [];

  // Frontispiece
  pages.push({
    kind: "title",
    heading: project.title,
    body: [project.summary],
    folio: project.loreLabel,
  });

  if (project.unwritten) {
    pages.push({
      kind: "prose",
      chapter: "A Blank Chapter",
      heading: "Yet to be written",
      body: project.description,
      dropCap: true,
      folio: "~",
    });
    pad(pages);
    return pages;
  }

  // The Tale
  pages.push({
    kind: "prose",
    chapter: "Chapter I",
    heading: "The Tale",
    body: project.description,
    dropCap: true,
    folio: "i",
  });

  // The Challenge
  if (project.challenges?.length) {
    pages.push({
      kind: "list",
      chapter: "Chapter II",
      heading: "The Challenge",
      items: project.challenges,
      folio: "ii",
    });
  }

  // The Craft (features / how it works)
  if (project.features?.length) {
    pages.push({
      kind: "list",
      chapter: "Chapter III",
      heading: "The Craft",
      items: project.features,
      folio: "iii",
    });
  }

  // Objectives, if any, fold into an aims page
  if (project.objectives?.length) {
    pages.push({
      kind: "list",
      chapter: "Chapter IV",
      heading: "The Purpose",
      items: project.objectives,
      folio: "iv",
    });
  }

  // The Instruments (tech)
  pages.push({
    kind: "tech",
    chapter: "Chapter V",
    heading: "The Instruments",
    items: project.tech,
    folio: "v",
  });

  // The Outcome / whereabouts (links)
  pages.push({
    kind: "links",
    chapter: "Chapter VI",
    heading: "The Outcome",
    folio: "vi",
  });

  pad(pages);
  return pages;
}

function pad(pages: PageData[]) {
  if (pages.length % 2 !== 0) pages.push({ kind: "blank" });
}
