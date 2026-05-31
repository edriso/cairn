# Cairn

A calm, frontend-only web app that helps you protect your attention and steady
your stress in small, doable steps. A cairn is a stack of stones that marks a
trail, built one stone at a time. That is the whole idea: **one stone at a
time.**

There is no backend, no account, and no network calls. Everything is stored on
your own device and the app works fully offline.

---

## What you can do

- **Now**: the home screen guides you through a small daily ritual, Arrive (set
  one intention), Focus (short single-task blocks), and Release (a line or two
  of reflection). It also shows the single "next stone" to take and today's stats.
- **Focus**: a short interval timer (default 15 minutes of focus, 3 of rest).
- **Breathe**: an animated breathing orb for box breathing (4·4·4·4) and 4·7·8,
  plus a 5·4·3·2·1 sensory grounding walk-through.
- **Reflect**: a private journal that never leaves your device.
- **Pause**: an always-available button that interrupts a distraction, noticed
  the pull, one breath, it passed, and counts an "urge ridden out".

The health content is evidence-based but gentle. It is general guidance, not
medical care.

---

## Tech stack

- **React 19 + TypeScript** (strict), built with **Vite**
- **Tailwind CSS v4** (configured in CSS with `@theme`, no `tailwind.config.js`)
- **Zustand** for state, **React Router** for the four routes
- **React Hook Form + Zod** for the inputs and for validating saved data
- **vite-plugin-pwa** so the app is installable and works offline
- **Vitest** + **Testing Library** for unit and component tests, **Playwright**
  for browser tests

---

## Getting started

You need **Node 20 or newer** and **pnpm** (install pnpm with `npm install -g pnpm`).

```bash
pnpm install
pnpm dev
```

Then open <http://localhost:5173>. That is the whole setup. There is nothing else
to configure because there is no backend.

---

## Commands

| Command          | What it does                              |
| ---------------- | ----------------------------------------- |
| `pnpm dev`       | Start the Vite dev server                 |
| `pnpm build`     | Type-check and build for production       |
| `pnpm preview`   | Preview the production build locally      |
| `pnpm lint`      | Run ESLint (must pass with zero warnings) |
| `pnpm format`    | Format every file with Prettier           |
| `pnpm typecheck` | Type-check without building               |
| `pnpm test`      | Run the unit and component tests (Vitest) |
| `pnpm test:e2e`  | Run the browser tests (Playwright)        |

To run the browser tests the first time, install the browser once with
`pnpm test:e2e:install`, then run `pnpm test:e2e`.

---

## How it is built

```
src/
├── components/   Presentational pieces (icon, ring, card, button, layout, overlay)
├── features/     One folder per area: now, focus, breathe, reflect, pause, settings
├── store/        Zustand stores (saved daily state, and ephemeral overlay state)
├── hooks/        Small reusable hooks (interval, focus timer, breathing, theme)
├── lib/          Pure logic and data: repository, dates, streak, machines, content
├── types/        Zod schemas and the types they produce
└── styles/       The theme and layout CSS
```

A few ideas worth knowing:

- **All saving goes through one seam.** `lib/repository.ts` is a small typed
  interface (`getState`, `saveState`, `addReflection`, `clear`) backed by
  localStorage. Components and the store never touch storage directly. Saved
  data is parsed with Zod, so an old or broken shape safely falls back to
  sensible defaults instead of crashing.
- **The tricky logic is pure and tested.** Day-rollover and streak
  (`lib/streak.ts`), the focus timer (`lib/focus-timer.ts`), the breathing phase
  machine (`lib/breathing.ts`), and the "next stone" rules (`lib/next-stone.ts`)
  are plain functions with no React inside, so they are easy to test.
- **Overlays are accessible.** The focus, breathe, ground, pause, and settings
  experiences open in a shared `Overlay` that traps keyboard focus, closes on
  Escape, and returns focus to where you were.

---

## Accessibility and motion

- Every control is keyboard-operable with a visible focus ring.
- Overlays trap focus and close on Escape; icon buttons have labels.
- The app honors `prefers-reduced-motion` (animations collapse to near zero) and
  `prefers-color-scheme`. You can also switch theme and accent in Settings.

---

## Code style and git hooks

- **ESLint** and **Prettier** keep the code consistent and do not fight each
  other. Lint must pass with zero warnings.
- **Husky** runs git hooks: before a commit it formats and lints your staged
  files; before a push it type-checks and runs the unit tests. Commit messages
  follow Conventional Commits (for example `feat(focus): add skip-rest control`).

---

## A note on care

Cairn is a tool for everyday focus and calm, not medical care. If stress, low
mood, or anxiety feels persistent or overwhelming, please reach out to a doctor
or a mental-health professional. Asking for help is its own kind of strength.

---

## License

MIT.
