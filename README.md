# PT Global Promedika Services — IT & Digital Transformation

Interactive web presentation for **PT Global Promedika Services (PT GPS)**
management: *IT & Digital Transformation — Project Monitoring, August 2026*.

Twelve full-screen slides built as a scroll-snap presentation deck with keyboard
navigation, a progress indicator, and a fullscreen presentation mode.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 18 + TypeScript (strict) |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Icons | lucide-react |
| Animation | Framer Motion |
| Data | Static TypeScript modules — no backend, database, auth, or external API |

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run build    # tsc -b && vite build  →  dist/
npm run preview  # serve the production build locally
npm run lint     # ESLint
```

---

## Presentation controls

| Key | Action |
| --- | --- |
| `↓` / `→` / `Space` / `PageDown` | Next slide |
| `↑` / `←` / `PageUp` | Previous slide |
| `Home` | First slide |
| `End` | Last slide |
| `F` | Toggle presentation (fullscreen) mode |

You can also scroll, use the prev/next buttons at the bottom right, or click the
section rail on the left (visible on large screens).

---

## Project structure

```text
.
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── eslint.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── types.ts
    ├── data/
    │   └── projects.ts
    ├── hooks/
    │   └── useDeck.ts
    ├── components/
    │   ├── DeckControls.tsx
    │   ├── DeckHeader.tsx
    │   ├── FlowChain.tsx
    │   ├── InitiativeCard.tsx
    │   ├── Panel.tsx
    │   ├── SectionRail.tsx
    │   ├── Slide.tsx
    │   ├── SlideHeading.tsx
    │   └── StatusBadge.tsx
    └── slides/
        ├── Slide01Cover.tsx
        ├── Slide02ExecutiveSummary.tsx
        ├── Slide03ProjectPortfolio.tsx
        ├── Slide04BusinessProcess.tsx
        ├── Slide05SIMGPS.tsx
        ├── Slide06SIMGPSEvolution.tsx
        ├── Slide07HRISIT.tsx
        ├── Slide08AIAgent.tsx
        ├── Slide09Maturity.tsx
        ├── Slide10Priority.tsx
        ├── Slide11NextFocus.tsx
        └── Slide12Closing.tsx
```

---

## Data model

All project data lives in **`src/data/projects.ts`** — it is the single source of
truth. No slide hardcodes its own initiative list.

Types are defined in `src/types.ts`:

```ts
export type Status = 'done' | 'on-progress' | 'not-started'

export interface Initiative {
  id: string
  name: string
  category: CategoryId
  status: Status
  description: string
}
```

Main exports from `src/data/projects.ts`:

`company`, `sectionList`, `allInitiatives`, `summary`, `domains`,
`spkWorkflow`, `recruitmentWorkflow`, `coverFlow`, `aiAgentInputs`,
`aiAgentFlow`, `transformationStages`, `evolutionStages`, `priorityGroups`,
`focusItems`, `categories`, `statusMeta`, `statusOrder`, `initiativeById`,
`getInitiative`, `getInitiativesByCategory`, plus the slide copy constants.

`summary` is **derived** from `allInitiatives` at module load — the counts
(16 total / 1 done / 5 on progress / 10 not started) can never drift from the
initiative list, and no invented progress percentages are displayed anywhere.

### To update the deck

Edit `src/data/projects.ts` only. Changing an initiative's `status` updates its
badge, the executive summary counts, the status distribution bar, and the
closing slide automatically.

---

## Status colour system

| Status | Colour |
| --- | --- |
| Done | Green |
| On Progress | Blue |
| Not Started | Gray |

---

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project → Import** the repository.
3. Vercel auto-detects Vite. Confirm the settings:

   | Setting | Value |
   | --- | --- |
   | Framework Preset | Vite |
   | Build Command | `npm run build` |
   | Output Directory | `dist` |
   | Install Command | `npm install` |

4. **Deploy.**

No environment variables and no `vercel.json` are required — this is a
single-page static build with no router, so no rewrite rules are needed.

---

## Notes

- Frontend only. No backend, database, authentication, or external API calls.
- TypeScript runs in strict mode with `noUnusedLocals` and `noUnusedParameters`.
  There are no `any` escapes, no `@ts-ignore`, and no `@ts-nocheck` in `src/`.
- Inter is loaded from Google Fonts in `index.html`, with a system-font stack as
  fallback.
- `prefers-reduced-motion` is respected for slide transitions.
- Every slide fits without scrolling at 1440×900 and 1280×720; a compact
  vertical rhythm kicks in below 820px of viewport height. On phones a slide
  taller than the screen scrolls within itself, so nothing is ever clipped.
