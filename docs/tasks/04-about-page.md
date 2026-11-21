# Task 04 — About Page

## Task Information

- **Task ID:** 04
- **Title:** Implement the About page (`/about`)
- **Objective:** Compose the About page from shared components and new section components.
- **Current problem:** `/about` does not exist.
- **Proposed solution:** Build the page's sections under `src/components/sections/` and render from `src/app/about/page.tsx`.
- **User benefit:** The gym's story/values page.
- **Scope of work:** About page only.

## Technical Instructions

- **Branch:** Create `ui/about-page` from `ui/project-scaffold-home` (or from `main` after that branch lands — follow the orchestrator's instruction at delegation time). Conventional Commit, e.g. `feat(about): implement about page sections`.
- **Dependencies:** Tasks 01–03 complete (Home establishes the section conventions).

### Page structure (desktop, 1280px)

Top to bottom:

1. `Nav`
2. **Hero headline** — `ABOUT US` in Heading 1 style (Anek Tamil 800, 116px, uppercase)
3. **Header section** — 480px, 2 children (layout/text: pending assets)
4. **Dynamic open gym section** — 480px, 2 children (pending)
5. **Reconnect section** — 480px, 1 child (pending)
6. **Call to action section** — 480px, same pattern as Home's CTA (copy may differ; pending)
7. `Footer`

### Pending assets (attached by the orchestrator before this task starts)

- Section copy, measurements, and styles for sections 3–6.
- Exported images into `public/images/`.
- Tablet (800px) and mobile (375px) arrangements.

Until those are attached, do not start this task.

### General rules

- Same conventions as Task 03 (Reveal usage, exact copy, heading hierarchy).
- Reuse Home's section components where the design repeats a pattern (e.g. the CTA section) rather than duplicating code — extract to `src/components/sections/` with content props if needed.

## Acceptance Criteria

- `npm run build` and `npm run lint` pass.
- `/about` renders all blocks in order with correct copy, colors, and type scale at 1280px, plus tablet/mobile per attached specs.
- No duplicated section code where the design reuses a pattern.
- Committed on the branch named at delegation; `PROJECT_PROGRESS.md` task 04 row updated to `done`.

## Agent Instructions

- **Implementation model:** DeepSeek V4.1 Flash.
- Read `AGENTS.md`, `PROJECT_CONTEXT.md`, the previous task files, and this file first.
- Do not restyle shared components; report needed changes instead.
- Report: sections built, deviations, validation results.
