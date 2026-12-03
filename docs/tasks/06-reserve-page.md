# Task 06 — Reserve Page

## Task Information

- **Task ID:** 06
- **Title:** Implement the Reserve page (`/reserve`, bilingual)
- **Objective:** Compose the Reserve page: hero headline, the three class cards, and the reserve CTA.
- **Current problem:** `/reserve` does not exist; class cards 2 and 3 carry placeholder copy.
- **Proposed solution:** Render `ClassCard`s from the message catalogs in a 3-across grid (desktop), plus hero headline and a reserve-specific CTA.
- **User benefit:** Visitors see the offered class types and the personal-training offer.
- **Scope of work:** Reserve page, class catalog copy, small CTA content flexibility. Nothing else.

## Technical Instructions

- **Branch:** Continue on `ui/project-scaffold-home`. Conventional Commit: `feat(reserve): implement class booking page`.
- **Dependencies:** Tasks 01–05 and 08 complete.

### Page structure — Desktop (1280px)

1. `Nav`
2. **Hero headline** — white band, H1 `BOOK A SESSION`, same pattern/padding as the other pages.
3. **Class types section** — three `ClassCard`s, 481px row: order left→right: **Strength, Conditioning, COMMUNITY CLASSES** (427px cards). Cards read from the `classes` catalog array.
4. **Call to action section** — **bg accent (#808CFD)**, secondary button, content width 780, centered, like Home's band pattern but with reserve-specific copy:
   - eyebrow (Geist 17): `Receive personalized guidance and tailored programs designed to unlock your individual primal potential. Our expert coaches will guide you every step of the way.`
   - headline (Anek Tamil 700, 57px, uppercase): `Primal Personal Training`
5. `Footer`

### Class catalog (replace the placeholder entries in BOTH `messages/en.json` and `messages/ar.json`)

The `classes` array gets its final content (drop the `todo` fields; keep slugs):

1. `Strength` (already final):
   - weekdays `Weekdays at 6AM` / `أيام الأسبوع: 6 صباحًا`
   - weekends `Weekends and Holidays at 8AM` / `نهاية الأسبوع والأعياد: 8 صباحًا`
   - description `Build a foundation of raw power with our comprehensive weightlifting and strength training programs.` / `ابنِ أساسًا من القوة الخام عبر برامجنا الشاملة لرفع الأثقال وتدريب القوة.`
2. `Conditioning`:
   - weekdays `Weekdays at 8AM` / `أيام الأسبوع: 8 صباحًا`
   - weekends `Weekends and Holidays at 10AM` / `نهاية الأسبوع والأعياد: 10 صباحًا`
   - description `Push your limits with high-intensity workouts that challenge your cardiovascular endurance and build functional fitness.` / `تجاوز حدودك مع تمارين عالية الشدة تختبر تحمّلك القلبي التنفسي وتبني لياقة وظيفية.`
3. `Community classes`:
   - title `COMMUNITY CLASSES` / `حصص مجتمعية`
   - weekdays `Weekdays at 8AM` / `أيام الأسبوع: 8 صباحًا`
   - weekends `Every day on the hour` / `يوميًا في رأس كل ساعة`
   - description `Experience the power of collective effort with our custom Workout of the Day. Push your limits alongside like-minded individuals.` / `اختبر قوة الجهد الجماعي مع تمرين اليوم المصمم خصيصًا. تجاوز حدودك بين أشخاص يشاركونك الطموح.`
   - (Arabic titles for 1 and 2: `القوة` and `التحمّل البدني`)

### CTA component content flexibility

`CallToActionSection` currently reads `home.cta` keys. Extend the Task 05 refactor minimally so a page can pass different message keys (or a namespace) — Reserve passes the new `reserve.cta` keys; Home and About keep theirs. Copy for the new keys (add to both catalogs):
- `reserve.cta.eyebrow`: (EN as above) / `احصل على توجيه شخصي وبرامج مصممة خصيصًا لإطلاق إمكاناتك البدائية. مدربونا الخبراء سيرافقونك في كل خطوة.`
- `reserve.cta.title`: `Primal Personal Training` / `تدريب بريمال الشخصي`

### Responsive spec

- **Tablet (800px):** cards 3×267px (481px row); CTA 480px, content 660.
- **Mobile (375px):** cards stacked full-width (~420px each, 1261px total); CTA ~600px (taller — the long eyebrow), content 335.
- Card buttons remain UI-only `href="#"` as established. Note it in the page component with a brief comment referencing the future booking-flow decision.

### Motion

Cards get `Reveal` (individually or as a row — your call, keep it subtle). Hero headline visible immediately.

## Acceptance Criteria

- `npm run build` (static `/en/reserve` + `/ar/reserve`) and `npm run lint` pass.
- `/en/reserve` renders the three cards in the correct order with final copy (no `TODO` strings anywhere in either catalog) and the accent CTA with `Primal Personal Training` headline at 1280px.
- `/ar/reserve` mirrors correctly with Arabic card copy and CTA.
- Home and About CTA output unchanged after the flexibility refactor.
- Cards fully data-driven from the catalogs; tablet/mobile match the spec; no horizontal overflow at 320px.
- `PROJECT_PROGRESS.md` task 06 row → `done` in your commit.

## Agent Instructions

- **Implementation model:** DeepSeek V4.1 Flash.
- Read `AGENTS.md`, `PROJECT_CONTEXT.md`, the previous task files, and this file first.
- Stage only files you create/modify; never `git add -A`.
- Report: sections built, the CTA key-flexibility approach + proof other pages unchanged, validation results, deviations, commit hash.
