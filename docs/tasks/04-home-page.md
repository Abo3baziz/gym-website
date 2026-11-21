# Task 04 — Home Page

## Task Information

- **Task ID:** 03
- **Title:** Implement the Home page (`/`)
- **Objective:** Compose the Home page from the shared components and section components, matching the Penpot desktop design.
- **Current problem:** `/` is a scaffold placeholder.
- **Proposed solution:** Build section components under `src/components/sections/` and render them from `src/app/page.tsx`.
- **User benefit:** The site's primary landing page.
- **Scope of work:** Home page only.

## Technical Instructions

- **Branch:** Continue on `ui/project-scaffold-home`. Conventional Commit, e.g. `feat(home): implement home page sections`.
- **Dependencies:** Tasks 01–03 complete (i18n foundation must be in place).

### Page structure (desktop, 1280px)

Top to bottom:

1. `Nav`
2. **Hero section** — 480px tall, full-bleed image background (asset provided by orchestrator before start; see "Pending assets")
3. **Hero headline** — `Train Hard. Live Better` in Heading 1 style (Anek Tamil 800, 116px, uppercase, letter-spacing -5.8px), on the surface background
4. **Guided by section** — 480px, 3 children (layout detail: pending assets section)
5. **Join the community headline section** — 138px (heading + layout: pending)
6. **Discover potential section** — 600px, 2 children (pending)
7. **Call to action section** — 480px: eyebrow `WHAT WE BELIEVE IN`, headline `Join the Primal Tribe Today!`, a `Button` (secondary variant) `reserve your spot` → `/reserve` (final styles in pending assets)
8. `Footer`

### Pending assets (attached by the orchestrator before this task starts)

- Exported images into `public/images/` (hero + any section imagery).
- Per-section layouts: measurements, text, and styles for sections 2, 4, 5, 6, 7.
- Tablet (800px) and mobile (375px) arrangements per section — these are designed in Penpot and are the responsive spec.

Until those are attached, do not start this task.

### General rules

- Wrap section content in `Reveal` where a scroll-in adds value without cluttering (hero text, section headlines, cards). Hero above-the-fold content should not animate on load — it must be immediately visible.
- All copy exactly as designed, including punctuation.
- Headline component: consider a shared `Heading` with level + style mapping (H1–H5 from `PROJECT_CONTEXT.md`) rather than repeating font classes — implementer's choice, keep it consistent.

## Acceptance Criteria

- `npm run build` and `npm run lint` pass.
- `/` renders all eight blocks in order with correct copy, colors, and type scale at 1280px.
- Tablet and mobile layouts match the attached specs.
- Keyboard focus order is sensible; links/buttons are real interactive elements.
- Committed on `ui/project-scaffold-home`; `PROJECT_PROGRESS.md` task 04 row updated to `done`.

## Agent Instructions

- **Implementation model:** DeepSeek V4.1 Flash.
- Read `AGENTS.md`, `PROJECT_CONTEXT.md`, `docs/tasks/01-project-scaffold.md`, `docs/tasks/02-core-components.md`, and this file first.
- Do not modify shared components' specs; if a Home-specific need requires changing a shared component, note it in your report instead of silently changing it.
- Report: sections built, any deviations or ambiguities resolved, validation results.
