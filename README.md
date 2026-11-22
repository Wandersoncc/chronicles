# The Chronicles of a Developer

An immersive medieval-fantasy portfolio for **Wanderson**, Computer Science
student and developer. Instead of a conventional navbar-and-cards layout, the
site is a small world: a cinematic awakening, an explorable map, and five
regions that each hold a real part of the portfolio (about, skills, projects,
education, contact).

Built with **Next.js (App Router) + TypeScript + Tailwind CSS v4**, with
**Framer Motion** for motion, **React Three Fiber / Drei / Three.js** available
for WebGL where it adds value, **Lucide** for functional icons, and an original
**Web Audio API** ambient-music engine.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## The experience

- **The Awakening** — an optional, skippable cinematic intro (parallax
  landscape, mist, particles, title reveal). Respects `prefers-reduced-motion`
  and remembers whether you've seen it.
- **The Realm** — an interactive, pannable, zoomable hand-drawn map. Markers
  reveal a name + tagline on hover/focus and route into a region. A discreet,
  always-available menu (top-left compass) provides conventional navigation so
  nothing is gated behind exploration.
- **Five regions** — The Origins (about), The Forge (skills), The Archives
  (projects, as books you pull off a shelf and open), The Academy (education, a
  manuscript timeline + interactive constellation), and The Messenger's Hall
  (links + a parchment letter contact form).

## Architecture

```
src/
  app/                     # routes (App Router)
    page.tsx               # home → intro + map
    realm/[slug]/page.tsx  # region pages (SSG via generateStaticParams)
    api/contact/route.ts   # contact endpoint (validates server-side)
    sitemap.ts, robots.ts  # SEO
  content/                 # ALL editable data (separated from UI)
    profile · skills · projects · education · social · regions · audio · discoveries · site
  components/
    scenes/                # Intro, Landscape, RealmMap, MapArt, RegionShell
    regions/               # one component per region
    archives/              # bookshelf + book-detail modal
    academy/               # interactive constellation
    contact/               # letter form + wax-seal
    atmosphere/            # Particles (canvas), Mist (CSS)
    ui/                    # GlyphButton, Ornament, AudioControls, QuickNav, Reveal, …
  lib/
    audio/                 # Web Audio engine + provider
    hooks/                 # reduced-motion, media-query
    ExperienceProvider     # intro state + discoveries (persisted)
```

### Editing content — no component changes needed

Everything the owner needs to change lives in `src/content/`:

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, role, tagline, bio paragraphs, interests |
| `skills.ts` | Skill groups and skills (add a `note` for context) |
| `projects.ts` | Projects shown as books in The Archives |
| `education.ts` | The Academy timeline |
| `social.ts` | Contact links + the contact endpoint |
| `regions.ts` | Region names, taglines, map marker positions, mood colours |
| `audio.ts` | Per-region ambient-music parameters |
| `discoveries.ts` | Optional hidden secrets |
| `site.ts` | Title, description, keywords, canonical URL |

## Deliberate, honest decisions

These follow the brief's requirement that nothing fake be presented as real.

- **Music is synthesised, not sampled.** To guarantee original, licence-free
  audio, each region's ambient theme is generated in the browser with the Web
  Audio API (`src/lib/audio/engine.ts`) from parameters in `content/audio.ts` —
  no third-party tracks, no binary assets. Music **never autoplays**; it starts
  only after the visitor enables it, and the preference persists.
- **No invented data.** Skills are shown as known tools, not scored levels.
  Projects carry `repoUrl`/`demoUrl` that are `null` until you supply real
  links — the UI shows an honest "no link yet" instead of a broken button.
  Placeholder entries are visibly marked as drafts.
- **Contact form tells the truth.** The wax-seal "sent" confirmation appears
  only after the API genuinely accepts the message. There's no mail provider
  wired yet, so the endpoint validates and logs the submission; drop a provider
  (Resend/SMTP/…) into the marked block in `api/contact/route.ts` to deliver it.

## Accessibility & performance

- Keyboard navigable throughout; visible focus states; semantic HTML; skip link.
- Full `prefers-reduced-motion` support (animations and particles disable).
- **No hard WebGL dependency** — the landscape, map and effects use SVG/CSS/2D
  canvas; Three.js is available for opt-in enhancement only.
- Region pages are statically generated and server-render their real content,
  so the portfolio is crawlable and readable without JavaScript.
- Particle fields are canvas-based, count-capped, pause when the tab is hidden,
  and scale down on smaller viewports.

## The Realm map & the interactive library

- **Map** — the home navigation uses the owner's artwork (`public/mapa.png`).
  The five painted markers are mapped to regions by exact percentage
  coordinates in `content/regions.ts`; the map pans, zooms and routes into a
  region on click, with hover highlights and keyboard access.
- **The Archives (books)** — an interactive medieval library. The ornate shelf
  (`public/estante.png`) is the scene; each project is an independent 3D book
  (CSS 3D + Framer Motion) standing on the plank. Hovering loosens a book;
  clicking runs a continuous sequence — pull out of the exact shelf gap (FLIP
  from the book's real screen rect), travel to centre, rotate, and open the
  cover around the spine into a two-page manuscript. Pages turn around the
  binding; closing reverses the whole sequence back into the same gap. State
  machine phases: `rest → hover → pulling → centering → opening → reading →
  closing → returning`. Fully keyboard operable (arrows turn pages, Esc
  closes) and reduced-motion aware.

## Audio

Two independent channels, both controllable from the bottom-right panel:
- **Background music** — real looping fantasy tracks in `public/`, with a
  smooth crossfade when moving between regions (two-deck player in
  `lib/audio/music.ts`). Per-region mapping lives in that file: the overworld
  map, Origins/Archives (classical), Forge/Messenger's Hall (epic), and Academy
  (sparkling). Replace a track by swapping its path there.
- **Sound effects** — real clips in `public/` (`book-pull`, `book-open`,
  `page-turn`, `book-close`, `book-place`) trimmed from the owner's recordings,
  fired precisely at each book-phase boundary, pooled and throttled to avoid
  overlapping on rapid input. Plus tiny synthesised UI blips for hover/select.

Music and SFX have separate on/off; preferences persist. Nothing plays before
the user enables audio (browser autoplay policy respected).

Track credits (owner-provided): geoffharvey "Finding Mithral", luis_humanoide
"Middle-Earth Fantasy", mountaindweller "Magical Sparkling Orchestral", theojt
"Fantasy Classical Themes".

Fonts are **self-hosted** (`src/app/fonts/*.woff2`, via `next/font/local`), so
builds have no dependency on the Google Fonts network.

## To do for the owner

1. Replace placeholder details in `projects.ts` and `education.ts`.
2. Add real `href`s in `social.ts` (GitHub, LinkedIn, email, résumé).
3. Set `site.url` in `site.ts` to your deployed origin.
4. (Optional) Wire an email provider in `api/contact/route.ts`.
