import type { Project } from "@/content/types";

/**
 * A single manuscript page descriptor. The reader renders these two at a time
 * as an open spread. Pages are padded to an even count so every spread has a
 * left and a right leaf.
 */
export type PageKind =
  | "title"
  | "prose"
  | "list"
  | "tech"
  | "links"
  | "blank";

export interface PageData {
  kind: PageKind;
  heading?: string;
  /** Paragraphs for prose pages. */
  body?: string[];
  /** Items for list / tech pages. */
  items?: string[];
  /** Small folio label at the foot of the page. */
  folio?: string;
  dropCap?: boolean;
}

/** Build the ordered pages for a project, padded to an even count. */
export function buildPages(project: Project): PageData[] {
  const pages: PageData[] = [];

  // 1. Title / frontispiece
  pages.push({
    kind: "title",
    heading: project.title,
    body: [project.summary],
    folio: project.loreLabel,
  });

  // 2. Description / objectives
  pages.push({
    kind: "prose",
    heading: "The Tale",
    body: project.description,
    dropCap: true,
    folio: "i",
  });

  if (project.objectives?.length) {
    pages.push({
      kind: "list",
      heading: "Purpose",
      items: project.objectives,
      folio: "ii",
    });
  }

  if (project.features?.length) {
    pages.push({
      kind: "list",
      heading: "Workings",
      items: project.features,
      folio: "iii",
    });
  }

  // Tech
  pages.push({
    kind: "tech",
    heading: "Tools of the Craft",
    items: project.tech,
    folio: "iv",
  });

  if (project.challenges?.length) {
    pages.push({
      kind: "list",
      heading: "Trials Faced",
      items: project.challenges,
      folio: "v",
    });
  }

  // Links (always last content page)
  pages.push({
    kind: "links",
    heading: "Whereabouts",
    folio: "vi",
  });

  // Pad to even so spreads are balanced.
  if (pages.length % 2 !== 0) {
    pages.push({ kind: "blank" });
  }
  return pages;
}
