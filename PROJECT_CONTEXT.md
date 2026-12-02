# PROJECT_CONTEXT.md

Project overview, architecture, and conventions for PrimalTraining — a gym marketing website built from a Penpot design.

## What this is

A three-page marketing site for a gym brand called **PrimalTraining**:

- `/` — Home
- `/about` — About
- `/reserve` — Book a session (listing of class cards; no form in the design)

The design source of truth is `Gym-website-design.penpot`, which is intentionally **not committed** to git (maintainer decision). The orchestrator extracts all specs, measurements, text, and images from Penpot and bakes them into the task files under `docs/tasks/`. Implementation agents do not need Penpot access.

## Stack

| Area | Choice |
|---|---|
| Framework | Next.js 15.5 (App Router, Turbopack) with static-capable output, deployed to Vercel |
| Language | TypeScript |
| Styling | Tailwind CSS v4, design tokens defined in `src/app/globals.css` via `@theme` |
| Fonts | `next/font/google`: Anek Tamil, Geist, Geist Mono, Instrument Sans |
| Animation | CSS transitions/keyframes + a small Intersection Observer reveal utility. No animation library. |
| 3D loader | three.js, dynamically imported for the first-load dumbbell overlay |
| Content | Local TS data files in `src/data/` |
| Interactivity | UI-only. "reserve your spot" buttons have no click behavior yet. |
| i18n | `next-intl` — bilingual English/Arabic, subpath locales `/en` + `/ar`, middleware locale redirect, standard RTL mirroring, hreflang alternates |
| Metadata | Per-page canonical/OG/Twitter/hreflang helpers, manifest, robots, sitemap |

## Languages

The site is bilingual:

- **English** — the Penpot design's language; visual source of truth.
- **Arabic** — RTL, standard layout mirroring. The Penpot file has no Arabic boards; Arabic pages are the same layout mirrored, with copy from `messages/ar.json` (drafted by the orchestrator, pending maintainer review).
- Arabic font pairing: **Lalezar** for headings, **IBM Plex Sans Arabic** for body/UI (replacing Geist Mono's role). Latin fonts apply only to English pages. The `PrimalTraining` wordmark and logo marks stay Latin in both locales. Western digits everywhere (`5:00 – 23:00`).

## Design system (from Penpot "Styles" board)

### Colors

| Token | Hex | Use |
|---|---|---|
| `surface` | `#E9ECFF` | Page/nav/footer/card background (lavender) |
| `accent` | `#808CFD` | Buttons, highlights, alternating section background |
| `ink` | `#000000` | Text, dark buttons, logo mark |
| `paper` | `#FFFFFF` | Text on dark backgrounds, white sections |

### Typography

| Style | Font | Weight | Size / line-height / letter-spacing | Case |
|---|---|---|---|---|
| Heading 1 | Anek Tamil | 800 | 116px / 1.1 / -5.8 | uppercase |
| Heading 2 | Anek Tamil | 700 | 45px / 0.91 / -1.35 | uppercase |
| Heading 3 | Anek Tamil | 700 | 57px / 1 / -2.85 | uppercase |
| Heading 4 | Anek Tamil | 700 | 25px / 0.91 / -0.75 | uppercase |
| Heading 5 | Anek Tamil | 700 | 22px / 1.31 / -0.66 | uppercase |
| Nav link / button | Geist Mono | 400 | 15px / 1.1 / -0.15 | uppercase |
| Paragraph 1 | Geist | 400 | 19px / 1.31 / -0.57 | none |
| Paragraph 2 | Geist | 400 | 17px / 1.31 / +0.17 | none |
| Detail (footer) | Geist | 700 | 14px / 1.31 / +0.14 | none |
| Logo / wordmark | Instrument Sans | 700 | 20px (nav) / 52.43px (footer) | none |

### Buttons

Height 41px, radius 7.25px, padding 12px/17px, Geist Mono 15 uppercase.

| Variant | Background | Text |
|---|---|---|
| primary | `#808CFD` | `#000000` |
| secondary | `#E9ECFF` | `#000000` |
| dark | `#000000` | `#FFFFFF` |

### Responsive spec

Penpot contains three fully-designed breakpoints per page. These are the spec — no guessing:

- Desktop: 1280px content width
- Tablet: 800px
- Mobile: 375px

## Repository layout

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx    # fonts, metadata, skip link
│   │   ├── page.tsx      # Home
│   │   ├── about/page.tsx
│   │   └── reserve/page.tsx
│   ├── globals.css       # Tailwind v4 @theme tokens + motion utilities
│   ├── manifest.ts       # web app manifest
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── layout/           # Nav, MobileNav, Footer, LoadingScreen
│   ├── ui/               # Button, ClassCard, Reveal
│   └── sections/         # page sections (Hero, CTA, etc.)
├── data/                 # classes.ts, contact.ts, hours.ts, socials.ts
├── i18n/                 # routing, request config, navigation
├── lib/                  # site URL and per-page metadata helpers
└── middleware.ts
public/images/            # exported from Penpot
public/og.png             # 1200×630 social card
public/icons/             # manifest icons
messages/                 # en.json, ar.json
docs/tasks/               # implementation task files
```

## Metadata

`src/lib/site.ts` resolves the absolute site URL from `NEXT_PUBLIC_SITE_URL`, Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, or `http://localhost:3000`. `src/lib/metadata.ts` builds canonical URLs, `hreflang` alternates (with `x-default`), Open Graph, and Twitter metadata for each page. `manifest.ts`, `robots.ts`, and `sitemap.ts` are generated at build time.

Motion uses CSS keyframes for above-the-fold entrances and `Reveal` for scroll-triggered sections. Both respect `prefers-reduced-motion`; `Reveal` content remains visible without JavaScript.

## Workflow conventions

- GitHub Flow per `AGENTS.md`: all work on `ui/`-prefixed branches, Conventional Commits, no direct commits to `main`.
- There is currently no remote. Implementation branches are created from `docs/project-planning` so task files travel with the code; when a GitHub remote is added, PRs target `main`.
- All implementation is delegated to DeepSeek V4.1 Flash by the orchestrator. Task files in `docs/tasks/` are the contract; acceptance criteria there are checked before a task is marked complete.
- Validation: `npm run build` and `npm run lint` must pass before any task is considered done.

## Placeholder content policy

The design contains filler contact details (`hello@figma.com`, `(203) 555-5555`), social links, and opening hours. These are kept **as designed** and stored in `src/data/` so the maintainer can replace them in one place later.
