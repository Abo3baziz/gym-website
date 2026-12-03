# Task 01 — Project Scaffold

## Task Information

- **Task ID:** 01
- **Title:** Initialize the Next.js + TypeScript + Tailwind v4 project
- **Objective:** A clean, buildable Next.js project matching the conventions in `PROJECT_CONTEXT.md`, ready for component work.
- **Current problem:** The repository has no application code yet.
- **Proposed solution:** Scaffold with `create-next-app` (or manual equivalents if the tool refuses the non-empty directory), then apply the project's design tokens and font setup.
- **User benefit:** Foundation for all page implementation.
- **Scope of work:** Project setup only — no components, no page content beyond a placeholder.

## Technical Instructions

- **Branch:** Create `ui/project-scaffold-home` from the current branch (`docs/project-planning`). Commit all work there. Never commit to `main`.
- **Method:** Run `create-next-app` into a temporary subdirectory (e.g. `tmp-scaffold/`), then move its contents into the repo root — skipping its generated `README.md` (this repo has one) and any file that would overwrite `AGENTS.md`, `.gitignore`, `docs/`, or the markdown docs at the root. Delete the temp directory afterwards. Then run `npm install`.
  - Flags to avoid interactive prompts: TypeScript, Tailwind, ESLint, App Router, `src/` directory, `@/*` import alias, npm. If your `create-next-app` version differs in flags, adapt; the acceptance criteria below are the contract.
- **Required files/behavior:**
  - `src/app/layout.tsx` — loads all four fonts with `next/font/google` and exposes them as CSS variables:
    - `Anek_Tamil` (weights `["700","800"]`) → `--font-anek-tamil`
    - `Geist` (variable, default weights) → `--font-geist`
    - `Geist_Mono` (variable, default weights) → `--font-geist-mono`
    - `Instrument_Sans` (weights `["400","700"]`) → `--font-instrument-sans`
    - Root metadata: title `PrimalTraining — Train Hard. Live Better`.
  - `src/app/globals.css` — Tailwind v4 (`@import "tailwindcss";`) with an `@theme inline` block defining at minimum:
    - `--color-surface: #E9ECFF;` `--color-accent: #808CFD;` `--color-ink: #000000;` `--color-paper: #FFFFFF;`
    - `--font-heading: var(--font-anek-tamil);` `--font-body: var(--font-geist);` `--font-mono: var(--font-geist-mono);` `--font-logo: var(--font-instrument-sans);`
  - `src/app/page.tsx` — temporary placeholder rendering the text `Home` (replaced in Task 04; moved under `[locale]` by Task 03).
  - Empty directories with `.gitkeep`: `src/components/layout/`, `src/components/ui/`, `src/components/sections/`, `src/data/`.
- **Constraints:**
  - Do not modify `AGENTS.md`, `PROJECT_CONTEXT.md`, `PROJECT_PROGRESS.md`, `README.md`, or `.gitignore` (appending lines is allowed if the scaffold genuinely needs one; never remove the `Gym-website-design.penpot` ignore entry).
  - Do not add dependencies beyond what `create-next-app` installs.
  - Do not commit `Gym-website-design.penpot` or `node_modules/`.

## Acceptance Criteria

- `npm run build` passes with no type errors.
- `npm run lint` passes (warnings acceptable if pre-existing from the template).
- `npm run dev` starts and `/` renders the placeholder.
- All four fonts load (verify via the CSS variables present on `<html>` or body in dev tools during a smoke check if possible; otherwise verify the build output references them).
- Tailwind v4 is in use (`@import "tailwindcss"` in `globals.css`, `@tailwindcss/postcss` in devDependencies).
- Work committed on `ui/project-scaffold-home` with a Conventional Commit message, e.g. `chore(scaffold): initialize Next.js + TypeScript + Tailwind v4 project`.
- `PROJECT_PROGRESS.md` task 01 row updated to `done` (in a docs commit on the same branch).

## Agent Instructions

- **Implementation model:** DeepSeek V4.1 Flash.
- Read `AGENTS.md`, `PROJECT_CONTEXT.md`, and this file before starting. Follow them.
- Do not touch anything outside this task's scope. No components, no styling of the placeholder, no extra pages.
- If `create-next-app` fails on the non-empty directory and the temp-dir approach also fails, scaffold the equivalent files manually (package.json, tsconfig, next.config, postcss config, eslint config, `src/app/*`) with current stable versions — the acceptance criteria are what matter, not the tool.
- Report: files created, versions chosen (Next/Tailwind/React), validation command results, and any deviations from this spec.
