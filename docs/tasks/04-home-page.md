# Task 04 — Home Page

## Task Information

- **Task ID:** 04
- **Title:** Implement the Home page (`/en`, `/ar`)
- **Objective:** Compose the Home page from shared components and new section components, matching the Penpot design at 1280/800/375, bilingual via the existing message catalogs.
- **Current problem:** `/` is the scaffold placeholder.
- **Proposed solution:** Build section components under `src/components/sections/` and render from `src/app/[locale]/page.tsx`.
- **User benefit:** The site's primary landing page, in English and Arabic.
- **Scope of work:** Home page only.

## Technical Instructions

- **Branch:** Continue on `ui/project-scaffold-home`. Conventional Commit: `feat(home): implement home page sections`.
- **Dependencies:** Tasks 01–03 complete.
- All copy comes from `messages/en.json` / `messages/ar.json` (namespaces `home.*`, `nav.*`, `classes.*` already exist; add any missing keys to BOTH files — new Arabic strings are supplied below). No hardcoded strings.
- Section order and content are fully specified below. Where the spec says "fluid", use CSS `clamp()` rather than fixed pixel sizes.

### Page structure — Desktop (1280px)

Top to bottom:

1. `Nav`
2. **Hero section** — 480px row: image (854×480, left) + text panel (426×480, right). Text panel bg surface, padding 20/20/20/66 (top/right/bottom/left): eyebrow `FOR THE COMMITTED` (Heading 2 style), then a gap-20 column: paragraph (`home.hero.paragraph`, Paragraph 1 style), Button secondary `About us` → `/about`.
3. **Hero headline** — 249px, bg white, padding 101/20/20/20: `Train Hard. Live Better`, Heading 1 (Anek Tamil 800, 116px, uppercase, tracking -5.8px).
4. **Guided by section** — 480px row on **bg ink (#000)**: three 427×479 columns, left to right: `Guided by card`, `Dynamic gym card`, image. Each card: bg surface, padding 20/20/20/66, title (Heading 2) + paragraph (Paragraph 1):
   - Guided by card: `Guided by experts` + `home.guidedBy.paragraph`
   - Dynamic gym card: `DYNAMIC OPEN GYM` + `Our facility is the optimal environment for strength training and performance, fully equipped with top-of-the-line tools, ample training areas, and a focus on functional movement.`
5. **Join the community headline** — 138px, bg white, padding 10/20/0/20: `Join the COMMUNITY`, Heading 1.
6. **Discover potential section** — 600px row on bg surface: text panel (426×600, left) + image (854×600, right). Text panel column, padding 0/20 per block: headline block (`DISCOVER YOUR POTENTIAL`, Heading 2), three feature blocks (each: title in Heading 4 style — Anek Tamil 700 25px — + paragraph in Paragraph 2 style, 6px gap), then Button row: Button secondary `View classes` → `/reserve`.
7. **Call to action section** — 480px on **bg accent (#808CFD)**, centered column (content width 780, gap 18): `WHAT WE BELIEVE IN` (Paragraph 2 style, black), `Join the Primal Tribe Today!` (Anek Tamil 700, 57px, uppercase, tracking -2.85px), Button secondary `reserve your spot` → `/reserve`.
8. `Footer`

### Responsive spec

**Heading 1 fluidity (orchestrator decision):** the Penpot tablet/mobile boards keep the 116px headlines at widths where they overflow (the community headline text is 1043px wide on an 800px board) — a design artifact, not an intent. Implement Heading 1 as fluid: `clamp()` from ~44px at 375px viewport to 116px at ≥1280px, tracking proportional. Both H1 usages (hero headline, community headline) follow this.

**Tablet (800px):**
- Hero: 300px row — image 534 (left) + text panel 266 (right)
- Guided by: 300px row — three ~267px columns (Guided card, Dynamic card, image)
- Discover: image 400 + text panel 400 side by side; let section height flow to content (~545–600)
- CTA: 480px, content width 660 centered
- Hero headline section: ~199px

**Mobile (375px), stacked:**
- Hero: image (375×225) on top, text panel (~311) below
- Guided by: image (375×479) on top, then Guided card (~218), then Dynamic gym card (~240)
- Discover: image (375×225) on top, text panel (~567) below
- CTA: ~511px, content width 335
- Hero headline section: ~172px

Between mobile and tablet the remaining sections keep the desktop structure with proportionally flowing content — use standard responsive utilities; exact intermediate interpolation is yours.

### Images

Three assets in `public/images/` (supplied by the orchestrator — see "Blocked on" below): `hero`, `guided-by`, `discover` (exact filenames confirmed at delegation). Use `next/image` with the fill/cover pattern so one asset serves all three breakpoints; do not crop or recolor.

### Missing catalog keys (add to both files)

- `home.guidedBy.dynamicTitle`: `DYNAMIC OPEN GYM` / `صالة مفتوحة ديناميكية`
- `home.guidedBy.dynamicParagraph`: `Our facility is the optimal environment for strength training and performance, fully equipped with top-of-the-line tools, ample training areas, and a focus on functional movement.` / `منشأتنا هي البيئة المثالية لتدريب القوة والأداء، مجهزة بأفضل المعدات ومساحات تدريب واسعة مع تركيز على الحركة الوظيفية.`

### Motion

- Hero content is above the fold — visible immediately, no entrance animation.
- Wrap the community headline, the three discover feature blocks, the guided-by cards, and the CTA content in `Reveal`.

## Acceptance Criteria

- `npm run build` and `npm run lint` pass; build shows static `/en` and `/ar`.
- `/en` renders all eight blocks in order with the specified backgrounds (surface, white, **black**, surface, **accent**), type scale, and copy at 1280px.
- `/ar` renders the same layout RTL with Arabic copy and the Arabic font pairing.
- Tablet and mobile match the stacked/side-by-side arrangements above; Heading 1 is fluid and never overflows its container at any breakpoint ≥320px.
- All copy from catalogs in both locales; keyboard focus sensible.
- `PROJECT_PROGRESS.md` task 04 row → `done` in your commit.

## Blocked on

**Image assets are not yet in the repo.** The orchestrator supplies `public/images/hero.*`, `guided-by.*`, `discover.*` — do not start this task until they exist (the orchestrator confirms at delegation time).

## Agent Instructions

- **Implementation model:** DeepSeek V4.1 Flash.
- Read `AGENTS.md`, `PROJECT_CONTEXT.md`, the previous task files, and this file first.
- Do not modify shared components' specs; report needed changes instead.
- Stage only files you create/modify; never `git add -A`.
- Report: sections built, responsive decisions taken (especially the Heading 1 clamp values), validation results, deviations, commit hash.
