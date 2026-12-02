# Task 09 — Motion and Metadata Polish

## Task Information

- **Task ID:** 09
- **Title:** Motion polish, social metadata, and crawl files
- **Objective:** The site feels alive without changing the Penpot layout, and every route is ready to be shared and indexed.
- **Scope:** motion in existing components, SEO/social metadata, icons, manifest, robots, sitemap, docs.

## Technical Instructions

- **Branch:** `ui/polish-animations-metadata`.
- **Dependencies:** Tasks 01–08 complete.
- **Motion constraint:** CSS transitions/keyframes plus the existing Intersection Observer `Reveal`. No animation library.

### Motion

- Above-the-fold content uses CSS entrance keyframes (`.intro`, `.intro-image`) with staggered delays; no observer delay for the first screen.
- `Reveal` gains `delay` and `direction` props. Stagger cards, feature lists, split-section images, and the footer.
- Mobile navigation animates its height/opacity with `grid-template-rows`; the closed menu is `inert` and `aria-hidden`, and the panel has zero height.
- Buttons carry a rotated arrow icon and lift slightly on hover. The secondary variant gets a hairline border so it reads as a control on surface backgrounds; nav and footer links animate an underline.
- Everything is gated by `prefers-reduced-motion`, and `Reveal` content stays visible without JavaScript.

### Metadata

- `metadataBase` uses `NEXT_PUBLIC_SITE_URL`, then Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, then `http://localhost:3000`.
- All six localized routes get canonical URLs, `hreflang` alternates (including `x-default`), Open Graph, and Twitter card metadata.
- Add `public/og.png` (1200×630), `public/apple-icon.png`, and 192/512 manifest icons.
- Add `src/app/manifest.ts`, `src/app/robots.ts`, and `src/app/sitemap.ts`.
- Add `theme-color`/`color-scheme` through the viewport export and Apple touch icon wiring.

### Accessibility polish

- Add a translated skip link; `main` is a programmatic focus target.
- Closed mobile menu is removed from the tab order and accessibility tree.

## Acceptance Criteria

- `npm run build` and `npm run lint` pass.
- All six routes expose the expected title, description, canonical, hreflang, OG, and Twitter tags.
- `Reveal` content is visible with JavaScript disabled and with reduced motion enabled.
- Mobile menu opens/closes smoothly, has zero height when closed, and is not focusable while closed.
- No horizontal overflow at 320px in either locale.
- `PROJECT_PROGRESS.md` task 09 row → `done`.
