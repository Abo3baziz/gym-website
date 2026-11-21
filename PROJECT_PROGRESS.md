# PROJECT_PROGRESS.md

Status: planning complete, implementation starting.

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
- Staged PRs: scaffold+components+Home, then About, then Reserve.

## Task status

| # | Task | Status |
|---|---|---|
| 01 | Project scaffold | done — reviewed by orchestrator (build + lint verified); Next 15.5.29 chosen over 16.x because the 16.x template dropped `@tailwindcss/postcss` |
| 02 | Core components (Nav, MobileNav, Footer, Button, ClassCard, Reveal) + data files | in progress |
| 03 | Home page | pending |
| 04 | About page | pending |
| 05 | Reserve page | pending |
| 06 | Final polish (monogram favicon, per-page metadata, remove unused template assets) | pending — task file to be added before start |

## Branches

- `main` — bootstrap only.
- `docs/project-planning` — context, progress, and task files. Implementation branches cut from here.
- `ui/project-scaffold-home` — tasks 01–03 (scaffold, components, Home page).

## Known gaps

- No GitHub remote yet; PRs will be opened once the maintainer adds one.
- Tasks 03–05 receive their image exports and final section measurements from the orchestrator immediately before delegation.
