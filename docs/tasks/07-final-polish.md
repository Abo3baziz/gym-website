# Task 07 — Final Polish

## Task Information

- **Task ID:** 07
- **Title:** Favicon, per-page metadata, and template cleanup
- **Objective:** The site feels finished: monogram favicon, per-page titles/descriptions in both locales, no template leftovers.
- **Current problem:** The app still uses Next's default favicon and template SVG assets; pages lack individual metadata.
- **Proposed solution:** Small self-contained polish pass after all pages land.
- **Scope of work:** `public/`, metadata blocks, nothing else.

## Technical Instructions

- **Branch:** Per orchestrator instruction at delegation time. Conventional Commit: `chore(polish): add brand favicon, per-page metadata, remove template assets`.
- **Dependencies:** Tasks 01–06 complete.

### Favicon

Replace the Next template `favicon.ico` wiring: the orchestrator has supplied `public/icon.svg` (the brand mark on a lavender rounded square, derived from the Penpot vector) and `public/favicon.ico` (32×32 ICO). Wire both via the `[locale]` layout metadata `icons` config (`icon: "/icon.svg"` plus the ICO fallback) so every page in every locale carries them.

### Per-page metadata

In each page (`[locale]/page.tsx`, `about/page.tsx`, `reserve/page.tsx`):

- `title` — locale-appropriate: Home "PrimalTraining — Train Hard. Live Better" / «PrimalTraining — تدرّب بقوة. عِش حياةً أفضل.»; About "About Us — PrimalTraining" / «من نحن — PrimalTraining»; Reserve "Book a Session — PrimalTraining" / «احجز حصتك — PrimalTraining»
- `description` — one sentence per page, matching the page's actual content, in both locales
- hreflang alternates (already wired in Task 03 — extend per-page)

### Template cleanup

Delete the unused create-next-app assets: `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg`. Verify nothing references them (grep).

## Acceptance Criteria

- `npm run build` and `npm run lint` pass.
- Favicon renders in the browser tab on both locales.
- Each route has its own title + description in EN and AR.
- No template SVGs remain; no broken references.
- `PROJECT_PROGRESS.md` task 07 row → `done`.

## Agent Instructions

- **Implementation model:** DeepSeek V4.1 Flash.
- Read `AGENTS.md`, `PROJECT_CONTEXT.md`, and this file first.
- Report: files changed, validation results, deviations.
