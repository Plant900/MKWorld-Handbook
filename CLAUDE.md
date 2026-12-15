# MKWorld Handbook

An open-source, community-maintained, fast and minimal web app for looking up shortcuts and strategy for Mario Kart World courses and the routes between them. The main use case: a course gets picked online, and the player has about 30 seconds to refresh on its shortcuts before the race starts. Speed and quick access matter more than anything else.

## Features

- **Home page:** a filterable list of all courses and routes.
- **Course / route view:** minimap with numbered shortcut markers, the shortcut list in race order, and general tips.
- **Quick search:** command palette (`Ctrl+K`, `/`, or just start typing) that fuzzy-matches courses, aliases and routes (`broshills` → "Mario Bros. Circuit → Desert Hills").
- Every page has its own URL: `/course/:id`, `/route/:from/:to`.

## Stack

- Vite + React + TypeScript (strict). Vitest for tests.
- Static site with no backend. All data lives in `src/data/` and is bundled at build time.
- PWA / service worker so repeat visits load instantly and work offline.
- Phone-first layout.

## Layout

```
public/maps/            minimap images (WebP/SVG)
src/data/courses/       one file per course: <course-id>.ts
src/data/routes/        one file per route: <from-id>__<to-id>.ts
src/data/index.ts       gathers data and builds lookup tables
src/types/              Course, Route, Shortcut, ...
src/features/<name>/    code grouped by feature: home, guide-view, search
src/data/validate.ts    data checks (run by data.test.ts, so tests and builds fail on bad data)
src/lib/                small shared helpers: router.ts (hand-written router), Link.tsx, use-title.ts, assert-never.ts
src/App.tsx             maps the current Page to a component; the only place URL params become data or a 404
```

## Data rules

- Routes are **directional**: most course pairs have both A → B and B → A, stored as separate files with different shortcuts (they share road but are driven the other way). A few routes exist in one direction only.
- IDs are kebab-case and used directly in URLs.
- Types live in `src/types/index.ts`. Data files `export default { ... } satisfies Course` (or `Route`).
- Shortcuts have an `order` field (position along the race; leave gaps like 10, 20, 30). `src/data/index.ts` sorts them, so components never sort. `position` is 0–1, relative to the minimap image.
- Each shortcut has a required `priority` (`essential` | `recommended` | `optional`). Ordered value sets (`DIFFICULTIES`, `PRIORITIES`) are `as const` arrays with types derived from them; the array order is the sort order.
- Each shortcut has one or more `methods` (alternative ways to do it). A method's `items` is a list of `{ item, count }` where `count` is the minimum needed; an empty list means itemless.
- App code imports data only from `src/data/index.ts` (`courses`, `routes`, `courseName`, `getCourse`, `getRoute`, `getRoutesFrom`), never from individual data files.
- Rules TypeScript can't express (unique IDs and orders, file name matches ID, positions within 0–1, ...) live in `src/data/validate.ts`. They run as tests, and `npm run build` fails if any data is invalid.
- Media is YouTube links with timestamps for now, local WebM later. Never load video until the user taps it.
- Contributions arrive as pull requests. There is no upload UI and no user accounts. Planned: a GitHub issue form for suggestions, a GitHub Action that turns them into PRs, video evidence required, review by trusted players, and contributor credit on the site.
- Code and data are open source and should stay forkable: nothing may depend on a server or service only the maintainer controls.

## Performance rules

- Don't add a dependency without a clear reason. Check its bundle size first.
- Images: modern formats, explicit width/height, and load only what the current page needs.
- Split code by page (`React.lazy`) only once a page gets heavy (e.g. a video player). For pages this small, an extra request on navigation costs more than it saves.

## Working agreement (important)

- **Never run git write commands** (commit, push, branch, tag, or creating a repo). The developer does all git work. At sensible points, suggest that it's time to commit, with a commit message and the commands. Read-only git (`status`, `diff`, `log`) is fine.
- **This is a learning project, but Claude writes most of the code.** The developer is a newer web dev with hobby TS/React experience. They want to understand everything that goes in, and to build only a few features themselves.
  - Claude does most of the work: setup, config, most components, and data tooling. Keep the developer informed: say briefly what was built, how it works, and why it was done that way.
  - Hand over only a few features, picked because they teach something useful (e.g. the fuzzy matcher). Suggest them; the developer decides. Don't use `TODO(human)` markers for routine code.
  - For features the developer takes on, give well-scoped tasks with type stubs and, where useful, failing tests to make pass.
  - When the developer is stuck, give hints step by step before showing a full solution, unless they ask for the solution.
  - Explain the reasons behind decisions like a senior dev would, and link to official docs (MDN, react.dev, TS Handbook, Vite, Vitest).
  - Review the developer's code the way a pull request would be reviewed: point out what's good and what to change, and explain why.

## Commands

- `npm run dev`: dev server with hot reload (http://localhost:5173)
- `npm run build`: type-check (`tsc -b`), run all tests, then production build into `dist/`
- `npm run preview`: serve the production build locally
- `npm run lint`: oxlint
- `npm run format` / `npm run format:check`: Prettier (double quotes, semicolons, trailing commas). Run before committing.
- `npm test`: Vitest in watch mode (`npx vitest run` for a single run)
- `npm run validate-data`: run only the data checks

Uses TypeScript 7 with `strict` and `noUncheckedIndexedAccess` turned on, so indexing into an array or record returns `T | undefined`.

## Routing

- Hand-written, no library: `src/lib/router.ts`. Build URLs with `paths.*`, link with `<Link to>`, never a raw `<a href>` for in-app links.
- Adding a page: add a member to the `Page` union, a case in `parsePath` (with a test), and a case in `renderPage` in `App.tsx`. `assertNever` makes a missing case a compile error.
- The host must serve `index.html` for unknown paths (SPA fallback). Vite's dev/preview servers do this; check it when choosing hosting.
