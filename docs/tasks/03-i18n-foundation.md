# Task 03 — i18n Foundation (next-intl, EN + AR)

## Task Information

- **Task ID:** 03
- **Title:** Bilingual foundation: routing, middleware, message catalogs, Arabic fonts, RTL
- **Objective:** The site serves `/en` and `/ar` (RTL) with a language switcher; all user-facing copy moves into message catalogs; Arabic pages render with the Arabic font pairing.
- **Current problem:** Single-locale English scaffold; components carry hardcoded English copy in places.
- **Proposed solution:** Standard next-intl App Router setup (subpath locales + middleware) with `messages/en.json` and `messages/ar.json`.
- **User benefit:** Arabic-speaking visitors get a native RTL experience; English design stays intact.
- **Scope of work:** i18n wiring, dictionary files, component copy refactor, fonts, switcher. No new pages beyond moving existing ones under `[locale]`.

## Technical Instructions

- **Branch:** Continue on `ui/project-scaffold-home`. Conventional Commit: `feat(i18n): add next-intl with English and Arabic locales`.
- **Dependencies:** Tasks 01 and 02 complete.
- **New dependency:** `next-intl` (approved by the maintainer). Nothing else.

### Setup

1. `npm install next-intl`.
2. `src/i18n/routing.ts` — `defineRouting({ locales: ["en", "ar"], defaultLocale: "en", localePrefix: "always" })` plus `createNavigation(routing)` exports (`Link`, `redirect`, `usePathname`, `useRouter`, `getPathname`).
3. `middleware.ts` (repo root, next to `src/`) — `createMiddleware(routing)` with the standard matcher excluding `api`, `_next`, static files: `["/((?!api|trpc|_next|_vercel|.*\\..*).*)"]`.
4. `src/i18n/request.ts` — `getRequestConfig` returning the messages for the requested locale; `hasLocale` guard with `notFound()` fallback.
5. **Move routes under `[locale]`:** `src/app/layout.tsx` → `src/app/[locale]/layout.tsx`, `src/app/page.tsx` → `src/app/[locale]/page.tsx`. In the layout: `lang={locale}` and `dir={locale === "ar" ? "rtl" : "ltr"}` on `<html>`, locale validation, and per-locale metadata. Follow the official next-intl App Router structure; keep the root `favicon.ico` where Next expects it.
6. **Static rendering:** configure `setRequestLocale` in layouts/pages per next-intl's static rendering docs so both locales prerender. Build output must show static `/en` and `/ar`.

### Fonts

Add to the font loader:

- `Lalezar` (display font, default weight) → CSS variable `--font-lalezar`
- `IBM_Plex_Sans_Arabic` (weights `["400", "500", "700"]`) → `--font-plex-arabic`

Make the theme font tokens resolve per locale so that:

- `en`: heading = Anek Tamil, body/UI = Geist, mono = Geist Mono (unchanged from today)
- `ar`: heading = Lalezar, body/UI + mono = IBM Plex Sans Arabic; `font-logo` (Instrument Sans) stays — the `PrimalTraining` wordmark remains Latin in both locales

Implementation hint (adapt if cleaner): keep the four Latin fonts plus the two Arabic fonts as variables on `<html>`, and swap the token values with an html-level class (`.locale-latin` / `.locale-arabic` overriding `--font-heading`, `--font-body`, `--font-mono`) — an html-class selector out-specifies `:root`, so `@theme` (non-`inline` for fonts) utilities pick up the swap. Requirement is the rendered result, not the exact mechanism.

### Message catalogs

Create `messages/en.json` and `messages/ar.json` holding ALL user-facing copy. Structure (keys are yours to refine, content below is the contract):

```jsonc
nav:        { home: "Home", about: "About", reserve: "reserve your spot", reserveLong: "RESERVE YOUR CLASS" }
footer:     { contact: "COntact", phone: "Phone:", email: "Email:", hours: "Opening Hours",
              social: "Social", monFri: "MON – FRI", saturdays: "SATURDAYS",
              sundays: "SUNDAYS", holidays: "HOLIDAYS" }
home: {
  hero: { eyebrow: "FOR THE COMMITTED",
          title: "Train Hard. Live Better",
          paragraph: "Train like an athlete with top-tier equipment and expert programming. Whether you're building muscle or breaking PRs, we help you push past limits.",
          link: "About us" },
  guidedBy: { title: "Guided by experts",
              paragraph: "We believe in creating a positive environment where you can thrive. We're here to help you achieve your goals and unlock your full potential." },
  community: "Join the COMMUNITY",
  discover: { title: "DISCOVER YOUR POTENTIAL",
              features: [
                { title: "Expert Coaching", paragraph: "Trainers who are passionate about your progress." },
                { title: "Results-Driven Programs", paragraph: "Workouts that deliver tangible, measurable results." },
                { title: "A Supportive Tribe", paragraph: "A community that pushes you to be your best." }
              ],
              link: "View classes" },
  cta: { eyebrow: "WHAT WE BELIEVE IN", title: "Join the Primal Tribe Today!" }
}
about:  { title: "ABOUT US" }          // remaining about copy arrives with Task 05
reserve:{ title: "BOOK A SESSION" }     // remaining reserve copy arrives with Task 06
classes: [ { slug: "strength", title: "Strength",
             weekdays: "Weekdays at 6AM",
             weekends: "Weekends and Holidays at 8AM",
             description: "Build a foundation of raw power with our comprehensive weightlifting and strength training programs." },
           { slug: "class-2", ...same fields with TODO(copy) placeholder content },
           { slug: "class-3", ...same fields with TODO(copy) placeholder content } ]
```

**Arabic (`ar`) translations** — drafted by the orchestrator, pending maintainer review; use exactly these:

```
nav:        { home: "الرئيسية", about: "من نحن", reserve: "احجز مكانك", reserveLong: "احجز حصتك التدريبية" }
footer:     { contact: "تواصل معنا", phone: "الهاتف:", email: "البريد الإلكتروني:", hours: "ساعات العمل",
              social: "منصات التواصل", monFri: "الاثنين – الجمعة", saturdays: "السبت",
              sundays: "الأحد", holidays: "الأعياد" }
home.hero:  { eyebrow: "للملتزمين فقط", title: "تدرّب بقوة. عِش حياةً أفضل.",
              paragraph: "تدرّب كلاعب محترف بأحدث المعدات وبرامج تدريب من خبراء متمرسين. سواء كنت تبني عضلاتك أو تحطّم أرقامك القياسية، نساعدك على تجاوز حدودك.",
              link: "من نحن" }
home.guidedBy: { title: "بإشراف الخبراء",
                 paragraph: "نؤمن ببيئة إيجابية تزدهر فيها. نحن هنا لمساعدتك على تحقيق أهدافك وإطلاق كامل إمكاناتك." }
home.community: "انضم إلى المجتمع"
home.discover: { title: "اكتشف إمكاناتك",
                 features: [
                   { title: "تدريب احترافي", paragraph: "مدربون شغوفون بتقدّمك." },
                   { title: "برامج موجّهة بالنتائج", paragraph: "تمارين تحقّق نتائج ملموسة وقابلة للقياس." },
                   { title: "قبيلة داعمة", paragraph: "مجتمع يدفعك لتكون الأفضل." } ],
                 link: "عرض الحصص" }
home.cta:   { eyebrow: "ما نؤمن به", title: "انضم إلى قبيلة بريمال اليوم!" }
about.title: "من نحن"
reserve.title: "احجز حصتك"
classes[0]: { slug: "strength", title: "القوة", weekdays: "أيام الأسبوع: 6 صباحًا",
              weekends: "نهاية الأسبوع والأعياد: 8 صباحًا",
              description: "ابنِ أساسًا من القوة الخام عبر برامجنا الشاملة لرفع الأثقال وتدريب القوة." }
// classes[1..2]: mirror the EN placeholders, marked TODO(copy)
```

Locale-independent values stay in `src/data/`: `contact.ts` (phone/email values), `socials.ts` (names + hrefs), `hours.ts` (time ranges — Western digits in both locales, e.g. `5:00 – 23:00`). Remove the now-translation-managed labels from those files. Refactor `Nav`, `MobileNav`, `Footer`, `ClassCard`, and the Button's context copy to read labels from messages (next-intl's `useTranslations` works in server components). No visual changes to the English pages — pixel-comparable to before this task.

### Language switcher

- Desktop `Nav`: a small toggle (Geist Mono 15, uppercase, `EN` / `AR`) near the links, using next-intl's `Link` to the same pathname under the other locale.
- Mobile: a plain toggle item inside the expanded menu.
- Preserve the current path when switching. Keyboard focusable, visible focus ring. No page reload needed beyond navigation.

### RTL

- `dir="rtl"` on the Arabic `<html>`; audit shared components for RTL correctness — use logical utilities (`ps-`/`pe-`, `ms-`/`me-`, `text-start`/`text-end`) where the design's left/right positioning must flip. Spacing that is symmetric (centered grids, equal padding) needs nothing.
- The two SVG logo marks and footer mark are not mirrored (brand marks stay as-is).

## Acceptance Criteria

- `npm run build` passes; output shows statically prerendered `/en` and `/ar` routes; no dynamic-rendering regressions.
- `npm run lint` passes.
- Visiting `/` redirects to `/en` or `/ar` per `Accept-Language` (default `en`).
- `/ar` renders with `dir="rtl"`, Lalezar headings, IBM Plex Sans Arabic body; `/en` is visually identical to pre-task (same fonts/layout/copy).
- All EN + AR copy from this spec present in both catalogs; no hardcoded English strings left in components (grep for the old literals, e.g. "reserve your spot", "Opening Hours" — they must come from messages).
- Language switcher works on desktop and mobile, preserving the path; focus-visible styled.
- Metadata: per-locale `<html lang>` and title; hreflang alternates via next-intl's metadata pattern.
- `PROJECT_PROGRESS.md` task 03 row → `done`, included in your commit.

## Agent Instructions

- **Implementation model:** DeepSeek V4.1 Flash.
- Read `AGENTS.md`, `PROJECT_CONTEXT.md`, and this file first.
- next-intl: use the current official App Router setup guide's structure. Do not invent custom routing logic.
- Scope: i18n only. Do not restyle components, build pages, or touch the Penpot-derived specs.
- Stage only files you created/modified; never `git add -A`.
- Report: files created/moved, catalog structure, RTL audit findings (which utilities needed changing), validation results, deviations, commit hash.
