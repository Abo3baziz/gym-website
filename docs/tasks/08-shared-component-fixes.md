# Task 08 — Shared Component Fixes

## Task Information

- **Task ID:** 08
- **Title:** Fix defects surfaced during the Home page review
- **Objective:** Button focus ring visible on every background; no horizontal overflow at 320px; brand lockup stays LTR in Arabic.
- **Current problem:** Three defects found while composing the Home page:
  1. `Button` uses `focus-visible:outline-accent` for all variants — the ring is invisible on the accent CTA band and anywhere else accent-on-accent occurs (keyboard accessibility defect).
  2. The Footer's 52.43px `PrimalTraining` wordmark overflows a 320px viewport (page scrollWidth ≈350px).
  3. In RTL, the Nav/MobileNav/Footer brand lockups mirror (the mark renders on the right of the wordmark). Brand lockups should stay LTR in both locales.
- **Proposed solution / Scope:** Small targeted changes to `src/components/ui/Button.tsx` and the three layout components (`Nav`, `MobileNav`, `Footer`). Nothing else.

## Technical Instructions

- **Branch:** Continue on `ui/project-scaffold-home`. Conventional Commit: `fix(ui): visible focus rings, footer mobile sizing, and ltr brand lockups`.
- **Button focus ring:** make the ring color context-appropriate:
  - `primary` (accent bg) → `focus-visible:outline-ink`
  - `secondary` (lavender bg) → `focus-visible:outline-ink`
  - `dark` (black bg) → `focus-visible:outline-paper`
  - Add an optional `focusRing` override prop only if a future use case needs a different color — otherwise the per-variant mapping suffices.
- **Footer wordmark:** keep 52.43px at ≥768px; make it fluid on small screens (a `clamp()` down to ~30px at 320px, or a responsive text size — your call, no overflow at 320px is the bar). Do not change the desktop appearance.
- **Brand lockups:** in `Nav`, `MobileNav`, and `Footer`, keep the mark + `PrimalTraining` wordlock order LTR in both locales (e.g. `dir="ltr"` on the lockup container). The mark itself is never flipped either way.
- Do not alter any other styling, spacing, copy, or behavior.

## Acceptance Criteria

- `npm run build` and `npm run lint` pass.
- Keyboard tab through `/en` and `/ar` shows a clearly visible focus ring on every Button (including the secondary button on the accent CTA band).
- At 320px viewport width there is no horizontal overflow (check `document.scrollingElement.scrollWidth <= 320` via dev-server).
- On `/ar`, all three lockups render mark-left-of-wordmark, wordmark text still Latin.
- `PROJECT_PROGRESS.md` task 08 row → `done` in your commit.

## Agent Instructions

- **Implementation model:** DeepSeek V4.1 Flash.
- Read `AGENTS.md` and this file first. Stage only files you modify; never `git add -A`.
- Report: changes per file, validation results, deviations, commit hash.
