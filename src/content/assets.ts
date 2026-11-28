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

/**
 * STYLE UNIFICATION (Archives)
 * The approved open book (open-book-ui.png) is illustrated anime/fantasy
 * game-art. The current shelf (estante-vazia.png) and the eight closed books
 * are a different, semi-realistic/rendered style — they are NOT compatible and
 * must be re-illustrated (see docs/ASSETS.md). We do NOT fake consistency with
 * CSS filters.
 *
 * `shelfIllustratedReady` / per-book `illustrated` flags let the illustrated
 * replacements drop in by filename without touching components. Until then the
 * region shows an honest "art being re-illustrated" notice over the mismatched
 * placeholders.
 */
export const library = {
  /** Current (semi-realistic) shelf — placeholder until the illustrated one lands. */
  shelfEmpty: `${SCENES}/estante-vazia.png`,
  /** Illustrated shelf to match the open book. Drop the file and flip the flag. */
  shelfIllustrated: `${SCENES}/estante-vazia-ui.png`,
  shelfIllustratedReady: false,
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

/** Active shelf source (illustrated when ready, else the placeholder). */
export const activeShelf = library.shelfIllustratedReady
  ? library.shelfIllustrated
  : library.shelfEmpty;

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
  /** Current (semi-realistic) cut-out — placeholder until re-illustrated. */
  art: string;
  /** Illustrated replacement (same subject, open-book style). */
  artIllustrated: string;
  size: { w: number; h: number };
  pos: { cx: number; bottom: number; width: number; lean: number };
}

/** Flip to true once the eight illustrated book cut-outs are in place. */
export const booksIllustratedReady = false;

/** Resolve the book image to show (illustrated when ready, else placeholder). */
export const activeBookArt = (b: BookAsset): string =>
  booksIllustratedReady ? b.artIllustrated : b.art;

const mk = (
  n: string,
  size: { w: number; h: number },
  pos: BookAsset["pos"],
): BookAsset => ({
  art: `${BOOKS}/${n}.png`,
  artIllustrated: `${BOOKS}/${n}-ui.png`,
  size,
  pos,
});

export const bookAssets: BookAsset[] = [
  mk("01-ruinas", { w: 139, h: 259 }, { cx: 18.05, bottom: 68, width: 10.5, lean: -1 }),
  mk("02-arvore", { w: 131, h: 260 }, { cx: 27.16, bottom: 68, width: 10.0, lean: 0.5 }),
  mk("03-navio", { w: 132, h: 259 }, { cx: 36.28, bottom: 68, width: 10.1, lean: -0.5 }),
  mk("04-montanha", { w: 132, h: 258 }, { cx: 45.39, bottom: 68, width: 10.1, lean: 0 }),
  mk("05-castelo", { w: 129, h: 259 }, { cx: 54.5, bottom: 68, width: 9.9, lean: 0.5 }),
  mk("06-ponte", { w: 129, h: 260 }, { cx: 63.62, bottom: 68, width: 9.9, lean: -0.5 }),
  mk("07-lua", { w: 128, h: 260 }, { cx: 72.73, bottom: 68, width: 9.8, lean: 1 }),
  mk("08-moinho", { w: 134, h: 261 }, { cx: 81.84, bottom: 68, width: 10.3, lean: -1 }),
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
