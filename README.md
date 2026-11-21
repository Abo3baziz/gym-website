# PrimalTraining

Gym marketing site with three pages: Home, About, and Reserve (book a session). Built with Next.js, TypeScript, and Tailwind CSS v4 from a Penpot design.

## Setup

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

- `npm run dev` — development server
- `npm run build` — production build (also runs type checking)
- `npm run lint` — ESLint
- `npm start` — serve the production build

## Design source

The layout, tokens, and copy come from a Penpot file (`Gym-website-design.penpot`) that is kept out of git on purpose. Extracted specs and images live in `docs/tasks/` and `public/images/` so the site can be built and rebuilt without Penpot access.

## Docs

- `PROJECT_CONTEXT.md` — architecture, design system, conventions
- `PROJECT_PROGRESS.md` — current status
- `docs/tasks/` — implementation task files
- `AGENTS.md` — contribution rules
