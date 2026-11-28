# Asset guide — The Chronicles of a Developer

All graphical assets live under `public/assets/` and are referenced through a
single config, `src/content/assets.ts`. Swap a file (same name) and it updates
everywhere — no component edits needed.

```
public/assets/
  books/            book cut-outs + open/closed book bases
  books/covers/     (reserved)
  books/pages/      (reserved)
  scenes/           shelf + region background scenes
  textures/         tileable material textures
  decorations/      dividers, corners, wax seals
  typography/       (reserved for display lettering art)
  audio/            (reserved; music/SFX currently in /public root)
```

## Already delivered and wired ✅

| File | Dir | Size (px) | Transparency | Role |
| --- | --- | --- | --- | --- |
| `estante-vazia.png` | scenes | 952×373 | no | Library backdrop (clean shelf) |
| `01-ruinas…08-moinho.png` | books | ~130×260 | **yes** | The 8 interactive books |
| `livro-aberto.png` | books | 502×278 | yes | Open-book reader base |
| `livro-fechado.png` | books | 195×261 | yes | Closed-book reference |
| `papel/couro/madeira/ouro/tecido-verde.png` | textures | ~180×119 | no | Material textures |
| `divisor-1/2, canto, selo-*.png` | decorations | varies | **yes** | Ornaments & wax seals |

## Still needed — region scene images (item C)

Drop these in `public/assets/scenes/`, then set `ready: true` for that region
in `src/content/assets.ts` (`regionScenes`). Until then each region shows its
textured fallback — nothing breaks.

Common spec for all five: **format** WebP (or AVIF), **aspect** 16:9,
**resolution** 1920×1080 min (2560×1440 ideal), **transparency** no,
**composition** keep the horizon/focal mass in the lower two-thirds and the sky
/ upper third calmer, so the region title reads cleanly over the top. Warm,
cinematic light; painterly fantasy consistent with the shelf art.

| # | Filename | Scene / perspective | Function |
| --- | --- | --- | --- |
| 1 | `origins.webp` | A tranquil medieval village (Shire-like): timber-and-stone houses, lanterns, lush greenery, old paths, distant hills/mountains, soft mist, warm dawn light. Eye-level, slight depth. | Header of **The Origins** (About me) |
| 2 | `forge.webp` | A blacksmith's forge: glowing hearth, anvil, tools and artefacts, metal and stone, firelight as key light. Interior, three-quarter view. | Header of **The Forge** (Skills) |
| 3 | `archives.webp` | A grand medieval library interior: tall carved shelves, ornate arches, candles/candelabra, god-rays through windows, dust motes, warm mysterious light. One-point depth down the hall. | Header of **The Archives** (Projects) |
| 4 | `academy.webp` | An old academy/observatory: manuscripts, globes, astronomical instruments, classical columns, parchment. Interior, scholarly, cool-warm balance. | Header of **The Academy** (Education) |
| 5 | `messengers-hall.webp` | A high tower study: writing desk, letters, quills, wax seals, a window opening onto the wider world at dusk. Intimate interior with a bright window. | Header of **The Messenger's Hall** (Contact) |

### Optional upgrades (nice to have, not required)
- `scenes/estante-vazia.webp` — a WebP version of the shelf for lighter payload.
- `books/covers/*` and `books/pages/*` — if you later want bespoke cover art or
  full-page illustrations inside specific books.
- `typography/wanderson.webp` (transparent) — a hand-lettered gold "Wanderson"
  wordmark if you ever want to replace the CSS title with rendered artwork;
  recommended ~1600×500, transparent, with its own glow baked in.

## Notes
- Prefer WebP/AVIF; keep each scene under ~400 KB if possible (they load as
  priority hero images).
- The book cut-outs already carry their own lighting and perspective; the shelf
  overlay positions them by percentage in `bookAssets[].pos`, so re-exported
  books of similar size will line up without code changes.

## Archives style unification — ASSETS NEEDED (declared)

The approved open book (`assets/books/open-book-ui.png`) is **illustrated
anime/fantasy game-art** (soft clean outlines, flat-ish digital painting, calm
cream/blue/gold palette). The current shelf and the eight closed books are a
different **semi-realistic / rendered** style and are therefore **not
compatible**. This cannot be fixed with CSS filters — it needs re-illustrated
raster assets. The component is wired to swap them in automatically:

- Shelf: add `assets/scenes/estante-vazia-ui.png`, then set
  `library.shelfIllustratedReady = true` in `src/content/assets.ts`.
- Closed books: add `assets/books/01-ruinas-ui.png` … `08-moinho-ui.png`, then
  set `booksIllustratedReady = true`.

Until both flags are true, the Archives shows an honest "placeholder art"
notice and keeps using the current images (nothing breaks).

| Asset | Path | Native now | Needed | Transparency | Notes / perspective |
| --- | --- | --- | --- | --- | --- |
| Illustrated empty shelf | `assets/scenes/estante-vazia-ui.png` | n/a | **1920×768** (match 952×373 ≈ 2.55:1) | no | Front-on ornate wooden shelf in the SAME illustrated style as the open book: soft outlines, flat digital paint, calm palette, gentle light, empty plank where books sit. Keep busts/ivy/candle optional but stylised, not photoreal. |
| Illustrated closed books ×8 | `assets/books/01-ruinas-ui.png` … `08-moinho-ui.png` | ~130×260 | **~300×560** each | **yes** | Each a 3/4-view closed book (spine + illustrated cover) matching the open-book line/colour language; keep the eight motifs (ruins, tree, ship, mountain, castle, bridge, moon, windmill) and colour variety, but illustrated — not realistic leather. |

Recommended: WebP/AVIF or PNG; keep outlines and palette consistent with
`open-book-ui.png` so the closed→open transition reads as one object.
