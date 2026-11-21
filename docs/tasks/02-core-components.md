# Task 02 — Core Components and Data Files

## Task Information

- **Task ID:** 02
- **Title:** Build the shared components and content data files
- **Objective:** All cross-page UI (Nav, MobileNav, Footer, Button, ClassCard, Reveal) implemented to spec, plus `src/data/` content files, so page tasks only compose sections.
- **Current problem:** Only the scaffold exists.
- **Proposed solution:** Implement each component per the exact specs below (extracted from the Penpot Styles board by the orchestrator).
- **User benefit:** Consistent, reusable UI across all three pages.
- **Scope of work:** `src/components/layout/`, `src/components/ui/`, `src/data/`, and additions to `globals.css` for animations. No page layouts.

## Technical Instructions

- **Branch:** Continue on `ui/project-scaffold-home`. Conventional Commit, e.g. `feat(components): add nav, footer, button, class card, and reveal components`.
- **Dependencies:** Requires Task 01 complete.

### `src/components/ui/Button.tsx`

- Renders a `next/link` (accepts `href`, default `#`) with the link styled as the button.
- Specs (desktop): height 41px, radius 7.25px, padding 12px 17px, `font-mono` (Geist Mono) 15px uppercase, letter-spacing -0.15px, line-height 1.1.
- Variants (prop `variant`):
  - `primary` — bg `#808CFD` (accent), text `#000`
  - `secondary` — bg `#E9ECFF` (surface), text `#000`
  - `dark` — bg `#000` (ink), text `#FFF`
- Tasteful hover: slight opacity or background shift (e.g. `hover:opacity-90`); keep it subtle.

### `src/components/layout/Nav.tsx` (desktop, ≥ tablet breakpoint)

- Full-width bar, bg `#E9ECFF`, height 81px, horizontal padding 20px; inner row is 1240px max width aligned between edges (logo left, links right — the design has logo and links at opposite ends of the row).
- Logo: the SVG mark below + text `PrimalTraining` — Instrument Sans 700, 20px, black. Links to `/`.
- Links: `Home` → `/`, `About` → `/about`, gap 60px between links, Geist Mono 15px uppercase black. Third item is a `Button` (primary variant) with text `reserve your spot` → `/reserve`.
- Desktop/tablet/mobile handling: render this Nav at desktop widths; the MobileNav takes over at mobile widths. Pick the breakpoint from the design (tablet 800px still shows the compact row? default to showing desktop Nav ≥768px and MobileNav below, and note the choice for review).

**Logo mark SVG** (43.41 × 25.78, black; keep the viewBox exactly):

```svg
<svg width="43.41" height="25.78" viewBox="5208 127 43.41 25.78" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fill-rule="nonzero" fill="#000000" d="M5251.41,139.89C5251.41,147.01 5245.64,152.78 5238.52,152.78C5231.4,152.78 5225.63,147.01 5225.63,139.89C5225.63,132.77 5231.4,127 5238.52,127C5245.64,127 5251.41,132.77 5251.41,139.89ZM5214.79,139.887C5214.79,133.892 5219.649,129.032 5225.644,129.032L5225.644,150.742C5219.649,150.742 5214.79,145.882 5214.79,139.887ZM5208,139.886C5208,136.139 5211.037,133.102 5214.784,133.102L5214.784,146.670C5211.037,146.670 5208,143.633 5208,139.886Z"/>
</svg>
```

### `src/components/layout/MobileNav.tsx`

- Bar: bg `#E9ECFF`, same logo as desktop Nav, plus a 32×32 menu trigger on the opposite edge.
- Menu trigger: a plus icon, 28px arms, 1.5px black strokes:

```svg
<svg width="32" height="32" viewBox="7715 120 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M7731,122L7731,150" stroke="#000000" stroke-width="1.5"/>
  <path d="M7717,136L7745,136" stroke="#000000" stroke-width="1.5"/>
</svg>
```

- Expanded menu (from the design's "Nav expanded links"): column of links — `Home`, `About`, `RESERVE YOUR CLASS` — Geist Mono 30px uppercase black, each linking to its route (`RESERVE YOUR CLASS` → `/reserve`).
- Behavior (tasteful enhancement, not in design): clicking the plus toggles the menu open/closed; icon animates between `+` and `×` (CSS rotate of the two strokes is fine). Must be keyboard accessible (real `<button>`, `aria-expanded`, Escape closes). Client component.
- Default state: closed. The design shows the expanded state; closed-by-default is the sensible port — note this deviation in your report.

### `src/components/layout/Footer.tsx`

- Full-width, bg `#E9ECFF`, padding 27px top / 20px sides / 50px bottom (desktop). Inner content 1240px max width.
- Header row: big wordmark — the mark SVG below at 229.31 × 136.17 + text `PrimalTraining` (Instrument Sans 700, 52.43px, black, letter-spacing -2.62px).
- Below (design gap ~169px between header row and details row): a 3-column details row:
  1. **Contact** — header `COntact` (Anek Tamil 700, 22px, uppercase — keep the exact string from the design, including its capitalization); then `Phone: (203) 555-5555` and `Email: hello@figma.com` (Geist 700, 14px).
  2. **Opening hours** — header `Opening Hours` (same style); then rows `MON – FRI 5:00 – 23:00`, `SATURDAYS 8:00 – 16:00`, `SUNDAYS 8:00 – 13:00`, `HOLIDAYS 8:00 – 16:00` (Geist 700, 14px).
  3. **Social** — header `Social` (same style); then `Spotify`, `LinkedIn`, `X`, `Instagram` (Geist 700, 14px), each an `<a>` with `href="#"` and `rel="noopener"` semantics pending real links.
- Footer content comes from the data files below — no hardcoded strings inside the component.

**Footer mark SVG** (229.31 × 136.17, black):

```svg
<svg width="229.31" height="136.17" viewBox="5204 2554 229.31 136.17" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fill-rule="nonzero" fill="#000000" d="M5433.313,2622.086C5433.313,2659.690 5402.830,2690.173 5365.227,2690.173C5327.624,2690.173 5297.141,2659.690 5297.141,2622.086C5297.141,2584.483 5327.624,2554 5365.227,2554C5402.830,2554 5433.313,2584.483 5433.313,2622.086ZM5239.867,2622.070C5239.867,2590.405 5265.538,2564.734 5297.203,2564.734L5297.203,2679.406C5265.538,2679.406 5239.867,2653.736 5239.867,2622.070ZM5204,2622.065C5204,2602.274 5220.044,2586.231 5239.835,2586.231L5239.835,2657.900C5220.044,2657.900 5204,2641.857 5204,2622.065Z"/>
</svg>
```

### `src/components/ui/ClassCard.tsx`

- Card: bg `#E9ECFF`, padding 30px, no radius, full height of its grid row (design: 480px on desktop with 3 cards across 1280px).
- Content, top to bottom:
  - Title (Anek Tamil 700, 45px, uppercase) — e.g. `Strength`
  - Sub-block (column, gap 25px):
    - Row 1: `Weekdays at 6AM` (Geist 400, 19px)
    - Row 2: `Weekends and Holidays at 8AM` (Geist 400, 19px)
    - Paragraph, e.g. `Build a foundation of raw power with our comprehensive weightlifting and strength training programs.`
  - `Button` (primary) `reserve your spot` → `/reserve`, pinned to the card's bottom edge (design: button sits flush at the card bottom).
- Data-driven: card takes a `ClassInfo` object (see `src/data/classes.ts`).

### `src/components/ui/Reveal.tsx`

- Client component wrapping children; uses IntersectionObserver to add a class when the element enters the viewport (once; no re-hide).
- CSS in `globals.css`: default state translated ~16px down with `opacity: 0`; revealed state transitions both over ~500ms with a standard ease. Respect `prefers-reduced-motion: no-preference` only — under reduced motion, content must be visible without animation.

### `src/data/` files

- `classes.ts` — exports `ClassInfo` type and the three classes from the design. Third card's title/text: check `docs/tasks/06-reserve-page.md` for the exact copy of all three cards; if the copy for cards 2 and 3 is not yet recorded there, use card 1's copy for structure and mark `TODO(copy)` — the orchestrator will supply final copy before Task 06.
- `contact.ts` — phone `(203) 555-5555`, email `hello@figma.com`.
- `socials.ts` — Spotify, LinkedIn, X, Instagram (all `href: "#"` for now).
- `hours.ts` — the four opening-hours rows above.

## Acceptance Criteria

- `npm run build` and `npm run lint` pass.
- A temporary scratch page or storybook-style usage is NOT required — components will be visually verified by the orchestrator when composed in Task 04. Type-correct exports and build success are the bar here.
- MobileNav: keyboard operable, `aria-expanded` set, Escape closes, focus visible.
- Reveal: no animation under `prefers-reduced-motion: reduce`, content visible.
- No placeholder content hardcoded in components — all copy flows from `src/data/`.
- Committed on `ui/project-scaffold-home`; `PROJECT_PROGRESS.md` task 02 row updated to `done`.

## Agent Instructions

- **Implementation model:** DeepSeek V4.1 Flash.
- Read `AGENTS.md`, `PROJECT_CONTEXT.md`, this file, and `docs/tasks/01-project-scaffold.md` (for the established conventions).
- Keep exactly to the specs; do not redesign. Where this file gives no value (e.g. focus rings), use accessible defaults.
- Do not modify the scaffold's configuration, the docs, or anything outside `src/components/`, `src/data/`, and `globals.css`.
- Report: files created, any spec ambiguities you resolved and how, validation results, deviations from spec.
