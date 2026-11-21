# Task 05 — Reserve Page

## Task Information

- **Task ID:** 05
- **Title:** Implement the Reserve page (`/reserve`)
- **Objective:** Compose the Reserve page: hero headline, the three class cards, and the CTA.
- **Current problem:** `/reserve` does not exist.
- **Proposed solution:** Render `ClassCard` components from `src/data/classes.ts` in a 3-across grid (desktop), plus hero headline and CTA sections.
- **User benefit:** Visitors can see offered class types and where to book.
- **Scope of work:** Reserve page only.

## Technical Instructions

- **Branch:** Create `ui/reserve-page` per the orchestrator's instruction at delegation time. Conventional Commit, e.g. `feat(reserve): implement class booking page`.
- **Dependencies:** Tasks 01–04 complete.

### Page structure (desktop, 1280px)

Top to bottom:

1. `Nav`
2. **Hero headline** — `BOOK A SESSION` in Heading 1 style (Anek Tamil 800, 116px, uppercase)
3. **Class types section** — three `ClassCard`s side by side, full height 480px row
4. **Call to action section** — 480px, same CTA pattern as the other pages (copy pending)
5. `Footer`

### Known class card copy (card 1 of 3)

- Title: `Strength`
- Row 1: `Weekdays at 6AM` · Row 2: `Weekends and Holidays at 8AM`
- Paragraph: `Build a foundation of raw power with our comprehensive weightlifting and strength training programs.`

### Pending assets (attached by the orchestrator before this task starts)

- Final copy for cards 2 and 3 (titles, times, paragraphs) into `src/data/classes.ts`.
- CTA section copy/variant.
- Tablet (800px — cards may stack differently) and mobile (375px — cards stacked) arrangements.

Until those are attached, do not start this task.

### General rules

- Cards must render from data — the page component maps over `classes`, no per-card JSX.
- "reserve your spot" buttons remain UI-only links (`/reserve` self-link or `#` — use `#` and note it; wiring is a future decision).
- Same conventions as Tasks 03/04 (Reveal, exact copy).

## Acceptance Criteria

- `npm run build` and `npm run lint` pass.
- `/reserve` renders all blocks with correct copy and type scale at 1280/800/375.
- Cards fully data-driven.
- Committed on the branch named at delegation; `PROJECT_PROGRESS.md` task 05 row updated to `done`.

## Agent Instructions

- **Implementation model:** DeepSeek V4.1 Flash.
- Read `AGENTS.md`, `PROJECT_CONTEXT.md`, the previous task files, and this file first.
- Report: deviations, validation results, and anything left for the future booking-flow decision.
