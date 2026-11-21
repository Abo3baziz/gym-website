# PROJECT_PROGRESS.md

Status: planning complete; bilingual scope added; implementation in progress.

## Decisions (settled with maintainer)

- Stack: Next.js App Router + TypeScript + Tailwind CSS v4.
- Fonts via `next/font/google`; animations via CSS + Intersection Observer only.
- Content lives in local TS data files; design's placeholder text kept as-is.
- Images exported from the Penpot file into `public/images/`.
- "reserve your spot" buttons are UI-only for now.
- Fidelity: pixel-faithful layout/type/color plus tasteful hovers and scroll reveals.
- Deployment target: Vercel.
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
| 07 | Final polish (favicon wiring incl. conflict fix, per-page metadata, remove unused template assets) | done — brand icons wired via `[locale]` layout metadata (`/icon.svg` + ICO fallback); template `src/app/favicon.ico` removed, `/favicon.ico` now 200; per-page titles/descriptions in EN + AR with per-page hreflang; template SVGs deleted. Build, lint, and six-route dev checks (metadata, icons, assets, 320px overflow) passed; awaiting orchestrator review |
| 08 | Shared component fixes (Button focus ring on accent band, footer 320px overflow, LTR brand lockups in RTL) | done — per-variant focus outlines, fluid footer wordmark (30px at 320, 52.43px at ≥768), LTR lockups in Nav/MobileNav/Footer |

## Branches

- `main` — bootstrap only.
- `docs/project-planning` — context, progress, and task files. Implementation branches cut from here.
- `ui/project-scaffold-home` — tasks 01–04 (scaffold, components, i18n foundation, Home page).

## Known gaps

- No GitHub remote yet; PRs will be opened once the maintainer adds one.
- Arabic copy for the About and Reserve pages is drafted when those tasks' EN copy is finalized (before tasks 05/06 start).
- Tasks 04–06 receive their image exports and final section measurements from the orchestrator immediately before delegation.
