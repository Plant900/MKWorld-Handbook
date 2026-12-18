/**
 * The single entry point for game data. App code imports from here, never
 * from individual course/route files.
 *
 * Files are discovered automatically: adding `courses/foo.ts` or
 * `routes/a__b.ts` is all it takes to add data.
 */
import type { Course, CourseId, Guide, Route } from "../types";
import { wikiMinimaps } from "./minimaps";

// ---------------------------------------------------------------------------
// Loading
// ---------------------------------------------------------------------------

/**
 * `import.meta.glob` is a Vite feature: at build time it finds every matching
 * file and turns this into a set of ordinary imports. Nothing is read from
 * disk at runtime. https://vite.dev/guide/features.html#glob-import
 *
 * - `eager: true` imports the files right away instead of lazily.
 * - `import: "default"` gives us each file's default export directly.
 *
 * The result maps file paths to data: `{ "./courses/desert-hills.ts": {...} }`.
 * The paths are kept so the data checker can compare file names with IDs.
 */
export const courseFiles = import.meta.glob<Course>("./courses/*.ts", {
  eager: true,
  import: "default",
});
export const routeFiles = import.meta.glob<Route>("./routes/*.ts", {
  eager: true,
  import: "default",
});

/**
 * Returns a copy of a guide, ready for the app:
 * - Shortcuts sorted into race order, so no component ever needs to sort.
 *   `toSorted` (ES2023) returns a new array instead of sorting in place, so
 *   the imported data is never mutated.
 * - A minimap filled in from the downloaded wiki maps, unless the data file
 *   sets its own (e.g. a traced SVG).
 *
 * @param key course ID or route key, used to find the wiki minimap
 */
function prepareGuide<T extends Guide>(guide: T, key: string): T {
  return {
    ...guide,
    minimap: guide.minimap ?? wikiMinimaps[key],
    shortcuts: guide.shortcuts.toSorted((a, b) => a.order - b.order),
  };
}

// ---------------------------------------------------------------------------
// Public data
// ---------------------------------------------------------------------------

/** All courses, alphabetical by display name. */
export const courses: Course[] = Object.values(courseFiles)
  .map((course) => prepareGuide(course, course.id))
  .toSorted((a, b) => a.name.localeCompare(b.name));

// Lookup tables. A `Map` gives fast lookup by key and, unlike a plain
// object, has no inherited keys like "constructor" that a URL could hit.
const courseById = new Map(courses.map((c) => [c.id, c]));

/**
 * Display name for a course ID. Every `CourseId` has a course file (the
 * validator enforces it), so the `?? id` fallback is only there to satisfy
 * TypeScript, which can't know that.
 */
export function courseName(id: CourseId): string {
  return courseById.get(id)?.name ?? id;
}

/** All routes, sorted by start course name, then destination name. */
export const routes: Route[] = Object.values(routeFiles)
  .map((route) => prepareGuide(route, routeKey(route.from, route.to)))
  .toSorted(
    (a, b) =>
      courseName(a.from).localeCompare(courseName(b.from)) ||
      courseName(a.to).localeCompare(courseName(b.to)),
  );

/** The key a route is stored under, also used as its file name. */
export function routeKey(from: CourseId, to: CourseId): string {
  return `${from}__${to}`;
}

const routeByKey = new Map(routes.map((r) => [routeKey(r.from, r.to), r]));

/**
 * Look up a course by ID. Takes `string` rather than `CourseId` because IDs
 * come from URLs, which can contain anything; returns `undefined` for
 * unknown IDs, so callers must handle the "not found" case.
 */
export function getCourse(id: string): Course | undefined {
  return courseById.get(id as CourseId);
}

export function getRoute(from: string, to: string): Route | undefined {
  return routeByKey.get(`${from}__${to}`);
}

/** Routes that start at the given course, sorted by destination name. */
export function getRoutesFrom(id: CourseId): Route[] {
  const destName = (r: Route) => courseName(r.to);
  return routes
    .filter((r) => r.from === id)
    .toSorted((a, b) => destName(a).localeCompare(destName(b)));
}
