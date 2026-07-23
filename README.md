# CareerPathDrafter

A small internal tool for the AI team: paste a new graduate's resume/profile
and get back a recommended track, skill gaps, curated courses and tools, and
a 30/60/90-day onboarding plan.

Built with Svelte 5 + TypeScript + Vite. Fully client-side — no backend, no
build step beyond static HTML/CSS/JS, so it can be hosted anywhere (or just
run locally).

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (defaults to http://localhost:5173). Click "Load
sample profile" to see it work end to end, or paste a real profile.

To build static files for hosting:

```bash
npm run build   # outputs to dist/
npm run preview # serve the production build locally
```

## How it works

- `src/lib/knowledgeBase.ts` — curated skills, tracks, courses, and tools
  (Machine Learning Engineer, GenAI/LLM Application Engineer, MLOps/AI
  Platform Engineer, Data Scientist). This is the part to keep up to date —
  it's a static, reviewable database rather than a live web search, so
  recommendations stay stable. Revisit it every few months as course
  catalogs and the team's stack change.
- `src/lib/parser.ts` — keyword-matches free text against the skills
  taxonomy to detect what the graduate already knows.
- `src/lib/pathgen.ts` — scores each track by how many of its signal
  skills were detected, picks the best match (or an explicit override from
  the UI), diffs against the track's required skills to get the gap list,
  and builds the 30/60/90-day plan.
- `src/lib/render.ts` — renders a career path as a downloadable Markdown
  report.
- `src/App.svelte` — the UI tying it together.

## Extending it

- Add a track: add an entry to `TRACKS` in `knowledgeBase.ts` with
  `coreSkills` (required) and `signalSkills` (used for track detection).
- Add a skill: add keyword patterns to `SKILL_KEYWORDS` and matching
  courses/tools to `SKILL_RESOURCES`.

## Tests

```bash
npm install -D vitest
npx vitest run
```
