# Task 05 — About Page

## Task Information

- **Task ID:** 05
- **Title:** Implement the About page (`/about`, bilingual)
- **Objective:** Compose the About page: hero headline, vision section, dynamic open gym, reconnect band, CTA, footer — matching Penpot at 1280/800/375.
- **Current problem:** `/about` does not exist.
- **Proposed solution:** New section components under `src/components/sections/`, rendered from `src/app/[locale]/about/page.tsx`.
- **User benefit:** The gym's story and values page, in English and Arabic.
- **Scope of work:** About page sections + making the CTA band configurable. Nothing else.

## Technical Instructions

- **Branch:** Continue on `ui/project-scaffold-home`. Conventional Commit: `feat(about): implement about page sections`.
- **Dependencies:** Tasks 01–04 and 08 complete; `public/images/about-reconnect.png` in place (orchestrator confirms at delegation).

### Page structure — Desktop (1280px)

1. `Nav`
2. **Hero headline** — identical pattern to Home's: white band, H1 `ABOUT US`, padding 101/20/20/20, fluid Heading 1.
3. **Header section ("Our vision")** — 480px row: text panel (853, left) + image (427, right; `about-header.png`). Text panel (padding 30/20/30/20): eyebrow `OUR VISION` (Anek Tamil 700, 22px, uppercase), title `Tap into Your Primal Power. Forge a Stronger You.` (Heading 2 style), paragraph (Paragraph 2 style):
   `Primal Training is committed to delivering a training experience rooted in raw strength, functional fitness, and unwavering community support. We empower our members to tap into their primal power, achieve their goals, and live a life of strength, resilience, and unwavering determination.`
4. **Dynamic open gym section** — 480px row, mirrored from the vision section: image (853, left; `about-open-gym.png`) + text panel (427, right; padding 30/20/30/20): title `DYNAMIC OPEN GYM` (Heading 2, renders on two lines as in the design) + paragraph (Paragraph 2):
   `At Primal Training, we strip away the fluff and focus on the fundamentals. Our expert coaches guide you through intense, functional workouts designed to build raw strength, resilience, and a body capable of anything.`
5. **Reconnect section** — 480px full-bleed band: `about-reconnect.png` as the background image (1280×480, cover), padding 20, overlaid text `We've created a space where you can reconnect with your primal self.` (Heading 2 style, white).
6. **Call to action section** — same content as Home's, but on **bg surface (#E9ECFF)** with a **primary (accent) button**. Refactor `CallToActionSection` to take the band color and button variant as props; Home's usage must remain byte-identical in output.
7. `Footer`

### Responsive spec

**Tablet (800px):** hero headline 249px; vision and open-gym sections side-by-side at 400/400 (375px tall, content may flow); reconnect 375px; CTA 480px with 660px content.

**Mobile (375px), stacked:** vision section ~762px (text panel over/under image — text first, then image, per the design's column-reverse order); open-gym ~541px; reconnect 480px (text 335 wide); CTA ~511px with 335px content.

Between breakpoints, interpolate with standard responsive utilities; the alternating left/right image pattern of the two middle sections collapses to consistent stacking on mobile (text panel first in reading order, image second — mirror flips automatically in Arabic).

### Motion

- Vision/open-gym text content and the reconnect headline get `Reveal`.
- The reconnect background image renders immediately (no reveal on full-bleed backgrounds).

### Catalog keys (add to BOTH `messages/en.json` and `messages/ar.json`)

- `about.vision.eyebrow`: `OUR VISION` / `رؤيتنا`
- `about.vision.title`: `Tap into Your Primal Power. Forge a Stronger You.` / `استلهم قوّتك البدائية. اصقل نسخة أقوى منك.`
- `about.vision.paragraph`: (EN as in the spec above) / `في بريمال ترينينغ، نقدّم تجربة تدريب متجذّرة في القوة الخام واللياقة الوظيفية ودعمٍ مجتمعيٍّ لا يتزعزع. نمكّن أعضاءنا من استلهام قوتهم البدائية، وتحقيق أهدافهم، وعيش حياة قوّتها الصلابة والإصرار.`
- `about.openGym.title`: `DYNAMIC OPEN GYM` / `صالة مفتوحة ديناميكية`
- `about.openGym.paragraph`: (EN as in the spec above) / `في بريمال ترينينغ نتجاوز الحيل السريعة ونركّز على الأساسيات. يرشدك مدربونا الخبراء عبر تمارين وظيفية عالية الشدّة صُمّمت لبناء قوة خام وصمود وجسد قادر على أي شيء.`
- `about.reconnect.title`: `We've created a space where you can reconnect with your primal self.` / `خلقنا مساحة تتمكن فيها من التواصل مع ذاتك البدائية.`
- `imageAlt.aboutHeader` / `imageAlt.aboutOpenGym` / `imageAlt.aboutReconnect`: descriptive alt text in both locales (Arabic versions authored by the implementer are acceptable — maintainer reviews them with the rest of the copy).
- The CTA copy reuses the existing `home.cta` keys (do not duplicate strings; the shared component reads them).

## Acceptance Criteria

- `npm run build` (static `/en/about` and `/ar/about`) and `npm run lint` pass.
- `/en/about` renders the six blocks in order with the alternating image sides, the full-bleed reconnect band, and the surface CTA band with primary button at 1280px.
- `/ar/about` mirrors correctly with Arabic copy; images untransformed.
- Home's CTA output unchanged after the refactor (verify by diffing the rendered Home CTA markup before/after).
- Tablet and mobile match the arrangements above; no horizontal overflow at 320px.
- `PROJECT_PROGRESS.md` task 05 row → `done` in your commit.

## Agent Instructions

- **Implementation model:** DeepSeek V4.1 Flash.
- Read `AGENTS.md`, `PROJECT_CONTEXT.md`, the previous task files, and this file first.
- Stage only files you create/modify; never `git add -A`.
- Report: sections built, the CTA refactor approach, responsive decisions, validation results, deviations, commit hash.
