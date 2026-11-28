/**
 * Central registry of all graphical assets. Components read paths and
 * placement data from here, so the real artwork can be swapped without
 * touching any component. Paths are relative to /public.
 *
 * Nothing here draws books/paper/leather with SVG or CSS shapes — those
 * materials come from the provided raster assets (PNG/WebP with transparency).
 */

const BOOKS = "/assets/books";
const SCENES = "/assets/scenes";
const TEXTURES = "/assets/textures";
const DECOR = "/assets/decorations";

/** Textures (tileable raster) used to give surfaces real materiality. */
export const textures = {
  paper: `${TEXTURES}/papel.png`,
  leather: `${TEXTURES}/couro.png`,
  wood: `${TEXTURES}/madeira.png`,
  gold: `${TEXTURES}/ouro.png`,
  greenCloth: `${TEXTURES}/tecido-verde.png`,
} as const;

/** Ornaments: dividers, corners, wax seals. */
export const decorations = {
  divider1: `${DECOR}/divisor-1.png`,
  divider2: `${DECOR}/divisor-2.png`,
  corner: `${DECOR}/canto.png`,
  sealRed: `${DECOR}/selo-vermelho.png`,
  sealGreen: `${DECOR}/selo-verde.png`,
  sealBlue: `${DECOR}/selo-azul.png`,
} as const;

/**
 * Cinematic background scenes for each region header. Drop the real images in
 * public/assets/scenes/ with these names and they appear automatically (with
 * parallax + atmosphere). While a file is absent the region falls back to its
 * current textured background — set `ready: true` once the art is in place.
 *
 * Recommended: 1920×1080 (16:9) or wider, WebP/AVIF, horizon in the lower
 * third so the title sits in the sky area.
 */
export const regionScenes: Record<
  string,
  { src: string; ready: boolean }
> = {
  origins: { src: `${SCENES}/origins.webp`, ready: false },
  forge: { src: `${SCENES}/forge.webp`, ready: false },
  archives: { src: `${SCENES}/archives.webp`, ready: false },
  academy: { src: `${SCENES}/academy.webp`, ready: false },
  "messengers-hall": { src: `${SCENES}/messengers-hall.webp`, ready: false },
};

/** Library (Archives) scene + the open/closed book bases. */
export const library = {
  /** Shelf with the gap where books sit removed — the clean backdrop. */
  shelfEmpty: `${SCENES}/estante-vazia.png`,
  /** Reference composite (books in place) — not used at runtime, kept for QA. */
  shelfFull: `${SCENES}/estante-com-livros.png`,
  /**
   * Approved illustrated open-book art (anime/fantasy game-art style). Used
   * directly as the reader's base image; HTML text is overlaid on top. Do not
   * redraw this in CSS/SVG.
   */
  openBook: `${BOOKS}/open-book-ui.png`,
  closedBook: `${BOOKS}/livro-fechado.png`,
  /** Intrinsic pixel size of the shelf art (for aspect ratio). */
  shelfSize: { w: 952, h: 373 },
  /** Intrinsic pixel size of the open-book art. */
  openBookSize: { w: 1535, h: 1024 },
} as const;

/**
 * The eight book cut-outs, in shelf order (left → right). `art` is the
 * transparent PNG of that physical book. `pos` places it on the shelf as
 * percentages of the shelf image, so books stay aligned at any resolution.
 *   cx  — horizontal centre (%)
 *   bottom — distance of the book's base from the shelf image's top (%)
 *   width  — book width as a % of shelf width
 *   lean   — small resting tilt (deg) to echo the painted perspective
 */
export interface BookAsset {
  art: string;
  size: { w: number; h: number };
  pos: { cx: number; bottom: number; width: number; lean: number };
}

export const bookAssets: BookAsset[] = [
  { art: `${BOOKS}/01-ruinas.png`,   size: { w: 139, h: 259 }, pos: { cx: 18.05, bottom: 68, width: 10.5, lean: -1 } },
  { art: `${BOOKS}/02-arvore.png`,   size: { w: 131, h: 260 }, pos: { cx: 27.16, bottom: 68, width: 10.0, lean: 0.5 } },
  { art: `${BOOKS}/03-navio.png`,    size: { w: 132, h: 259 }, pos: { cx: 36.28, bottom: 68, width: 10.1, lean: -0.5 } },
  { art: `${BOOKS}/04-montanha.png`, size: { w: 132, h: 258 }, pos: { cx: 45.39, bottom: 68, width: 10.1, lean: 0 } },
  { art: `${BOOKS}/05-castelo.png`,  size: { w: 129, h: 259 }, pos: { cx: 54.5,  bottom: 68, width: 9.9,  lean: 0.5 } },
  { art: `${BOOKS}/06-ponte.png`,    size: { w: 129, h: 260 }, pos: { cx: 63.62, bottom: 68, width: 9.9,  lean: -0.5 } },
  { art: `${BOOKS}/07-lua.png`,      size: { w: 128, h: 260 }, pos: { cx: 72.73, bottom: 68, width: 9.8,  lean: 1 } },
  { art: `${BOOKS}/08-moinho.png`,   size: { w: 134, h: 261 }, pos: { cx: 81.84, bottom: 68, width: 10.3, lean: -1 } },
];

/**
 * Safe text zones for the illustrated open book (open-book-ui.png, 1535×1024),
 * as percentages of the image. Tuned to sit inside the gilt frames, clear of
 * the spine/gutter, the gold corner guards, and — on the right page — ABOVE the
 * blue ruins illustration in the lower-right. Never cover the art.
 */
export const openBookLayout = {
  /** Left page: title, subtitle, short summary. */
  leftPage: { top: 18, left: 13.5, width: 29, height: 58 },
  /** Right page: chapter + main text, kept above the ruins (which start ~48%). */
  rightPage: { top: 16, left: 56.5, width: 29, height: 30 },
} as const;
