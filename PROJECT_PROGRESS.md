# PROJECT_PROGRESS.md

Status: implementation complete — tasks 01–10 built and verified; tasks 01–08 reviewed by the orchestrator. Open items: maintainer review of Arabic copy, real reconnect photo export, Vercel deployment.

## Decisions (settled with maintainer)

- Stack: Next.js App Router + TypeScript + Tailwind CSS v4.
- Fonts via `next/font/google`; animations via CSS + Intersection Observer only.
- Content lives in local TS data files; design's placeholder text kept as-is.
- Images exported from the Penpot file into `public/images/`.
- "reserve your spot" buttons are UI-only for now.
- Fidelity: pixel-faithful layout/type/color plus tasteful hovers and scroll reveals.
- Deployment target: Vercel.
- Canonical/OG URLs use `NEXT_PUBLIC_SITE_URL` when set, otherwise Vercel's production URL; local builds fall back to `http://localhost:3000`.
- The initial loading screen uses `three` via dynamic import and renders once per document.
- `Gym-website-design.penpot` is gitignored, never committed.
- Implementation model: DeepSeek V4.1 Flash (free tier, high effort; switch to paid tier if rate-limited).
- Staged PRs: scaffold+components+i18n+Home, then About, then Reserve, then polish.
- **Bilingual EN + AR** via `next-intl`: subpath locales `/en` + `/ar`, middleware redirect by browser language (default `en`), standard RTL mirroring, `hreflang` alternates.
- Arabic fonts: Lalezar (headings) + IBM Plex Sans Arabic (body/UI). Latin wordmark stays `PrimalTraining` in both locales; Western digits everywhere.
- Arabic copy: drafted by the orchestrator (embedded in `docs/tasks/03-i18n-foundation.md`), pending maintainer review — edit directly in `messages/ar.json`.

## Task status

| # | Task | Status |
|---|---|---|
| 01 | Project scaffold | done — reviewed by orchestrator (build + lint verified); Next 15.5.29 chosen over 16.x because the 16.x template dropped `@tailwindcss/postcss` |
| 02 | Core components (Nav, MobileNav, Footer, Button, ClassCard, Reveal) + data files | done — reviewed by orchestrator (build + lint verified); ambiguity calls: 768px nav breakpoint, mobile menu closed by default, interim mobile footer spacing pending tablet/mobile specs |
| 03 | i18n foundation (next-intl, EN + AR, RTL, Arabic fonts, switcher) | done — reviewed by orchestrator (build + lint verified; catalogs match the contract incl. Arabic drafts; SSG `/en` + `/ar`) |
| 04 | Home page (bilingual) | done — reviewed by orchestrator (build + lint verified). Accepted deviations: tablet section heights flow to content where the Penpot boards carried overflow artifacts; agent-authored Arabic image-alt strings pending maintainer review. Three defects spun into Task 08 |
| 05 | About page (bilingual) | done — reviewed by orchestrator (build + lint verified; CTA refactor proven byte-identical on Home). One fidelity gap found vs Penpot and folded into Task 06: the vision text panel must be accent `#808CFD` (design shows black text on periwinkle), not surface. Reconnect image is a gray placeholder pending the real export |
| 06 | Reserve page (bilingual) | done — reviewed by orchestrator (build + lint verified; CTA key flexibility proven byte-identical on Home + About; vision panel accent fix verified; card copy final in both catalogs). Known dev-only issue deferred to Task 07: `public/favicon.ico` conflicts with template `src/app/favicon.ico` |
| 07 | Final polish (favicon wiring incl. conflict fix, per-page metadata, remove unused template assets) | done — reviewed by orchestrator (build + lint verified; full six-route × two-locale matrix confirmed: titles, descriptions, favicon 200s, hreflang, no console errors, no 320px overflow) |
| 08 | Shared component fixes (Button focus ring on accent band, footer 320px overflow, LTR brand lockups in RTL) | done — per-variant focus outlines, fluid footer wordmark (30px at 320, 52.43px at ≥768), LTR lockups in Nav/MobileNav/Footer |
| 09 | Motion and metadata polish (intro/staggered reveals, animated mobile menu, arrow buttons, OG/Twitter, canonical/hreflang, icons, manifest, robots, sitemap) | done — build + lint verified; reduced-motion and JS-disabled checks; 320px routes and 768/1440 nav verified in both locales |
| 10 | Three.js dumbbell loader | done — dynamically imported scene with lathe-turned plates, knurled grip, environment lighting, 3s assembly animation; reduced-motion static frame, locale-switch skip, no-JS hidden, build/lint verified |

## Branches

- `main` — integration branch; tasks 01–10 merged.
- `origin` — `github.com/Abo3baziz/gym-website` (private); `main` pushed.
- `docs/project-planning` — context, progress, and task files. Implementation branches cut from here.
- `ui/project-scaffold-home` — tasks 01–08 (scaffold, components, i18n, all three pages, component fixes).
- `ui/polish-animations-metadata` — task 09 (motion, social metadata, crawl files, a11y polish).
- `ui/threejs-loader` — task 10 (three.js loading screen).

## Known gaps

- Arabic copy is drafted and pending maintainer review.
- The About reconnect section still uses the gray placeholder until the real photo export is supplied.
