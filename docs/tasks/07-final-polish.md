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

Delete the Next template `src/app/favicon.ico` — it conflicts with the orchestrator-supplied `public/favicon.ico` (currently a 500 on `/favicon.ico` in dev). Then wire the supplied brand assets (`public/icon.svg`, `public/favicon.ico`) via the `[locale]` layout metadata `icons` config (`icon: "/icon.svg"`, plus the ICO fallback) so every page in every locale carries them.

### Per-page metadata

In each page (`[locale]/page.tsx`, `about/page.tsx`, `reserve/page.tsx`) add `generateMetadata` with locale-aware title + description (add the keys to BOTH catalogs under `metadata.about` / `metadata.reserve`; the root title stays for Home):

- Home title (existing): `PrimalTraining — Train Hard. Live Better` / `PrimalTraining — تدرّب بقوة. عِش حياةً أفضل.`
- About title: `About Us — PrimalTraining` / `من نحن — PrimalTraining`
- Reserve title: `Book a Session — PrimalTraining` / `احجز حصتك — PrimalTraining`
- Home description: `A gym for the committed. Strength, conditioning, and community classes with expert coaching.` / `نادٍ للملتزمين. حصص قوة وتحمّل بدني ومجتمعية بإشراف مدربين خبراء.`
- About description: `Our story: a training experience rooted in raw strength, functional fitness, and unwavering community support.` / `قصتنا: تجربة تدريب متجذّرة في القوة الخام واللياقة الوظيفية ودعمٍ مجتمعيٍّ لا يتزعزع.`
- Reserve description: `Browse our class types — strength, conditioning, and community classes — and reserve your spot at PrimalTraining.` / `تصفّح أنواع حصصنا — القوة والتحمّل البدني والحصص المجتمعية — واحجز مكانك في بريمال ترينينغ.`

Keep the hreflang alternates already wired in the layout (extend per-page if trivial).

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
