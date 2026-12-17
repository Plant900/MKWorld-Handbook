/**
 * Data checks that TypeScript can't express. Types catch wrong *shapes*
 * (`difficulty: "extreme"`, a misspelled course ID); this catches wrong *values*:
 * duplicate IDs, positions off the map, a file named differently from the
 * route inside it, and so on.
 *
 * It's a pure function (data in, list of problems out) so it's easy to
 * test. `data.test.ts` runs it on the real data on every `npm test` and
 * `npm run build`.
 */
import { COURSE_IDS } from "./course-ids";
import type { Course, Guide, Route } from "../types";

const KEBAB_CASE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
/** YouTube video IDs are 11 characters of letters, digits, - and _. */
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

/** "./routes/crown-city__desert-hills.ts" → "crown-city__desert-hills" */
function fileStem(path: string): string {
  return path.replace(/^.*\//, "").replace(/\.ts$/, "");
}

/**
 * @param courseFiles file path → course, as produced by `import.meta.glob`
 * @param routeFiles file path → route
 * @returns human-readable problems; an empty array means the data is valid
 */
export function validateData(
  courseFiles: Record<string, Course>,
  routeFiles: Record<string, Route>,
): string[] {
  const errors: string[] = [];

  // --- Courses -------------------------------------------------------------
  const seenCourses = new Set<string>();
  for (const [path, course] of Object.entries(courseFiles)) {
    if (fileStem(path) !== course.id) {
      errors.push(`${path}: file name doesn't match id "${course.id}"`);
    }
    if (seenCourses.has(course.id)) {
      errors.push(`${path}: duplicate course id "${course.id}"`);
    }
    seenCourses.add(course.id);
    checkGuide(errors, path, course);
  }
  for (const id of COURSE_IDS) {
    if (!seenCourses.has(id)) {
      errors.push(`missing course file: courses/${id}.ts`);
    }
  }

  // --- Routes --------------------------------------------------------------
  for (const [path, route] of Object.entries(routeFiles)) {
    const expected = `${route.from}__${route.to}`;
    if (fileStem(path) !== expected) {
      errors.push(`${path}: file name should be "${expected}.ts"`);
    }
    if (route.from === route.to) {
      errors.push(`${path}: route starts and ends at the same course`);
    }
    checkGuide(errors, path, route);
  }

  return errors;
}

/** Checks shared by courses and routes. */
function checkGuide(errors: string[], path: string, guide: Guide): void {
  if (guide.minimap) {
    const { src, width, height } = guide.minimap;
    if (src.startsWith("/")) {
      errors.push(`${path} minimap: src must not start with "/"`);
    }
    if (!(width > 0 && height > 0)) {
      errors.push(`${path} minimap: width and height must be above 0`);
    }
  }

  const seenIds = new Set<string>();
  const seenOrders = new Set<number>();

  for (const s of guide.shortcuts) {
    const where = `${path} shortcut "${s.id}"`;

    if (!KEBAB_CASE.test(s.id)) {
      errors.push(`${where}: id must be kebab-case`);
    }
    if (seenIds.has(s.id)) errors.push(`${where}: duplicate shortcut id`);
    seenIds.add(s.id);

    // Two shortcuts at the same `order` would sort unpredictably.
    if (seenOrders.has(s.order)) {
      errors.push(`${where}: order ${s.order} is used twice`);
    }
    seenOrders.add(s.order);

    checkPoint(errors, `${where} position`, s.position);

    if (s.methods.length === 0) {
      errors.push(`${where}: needs at least one method`);
    }

    s.methods.forEach((m, i) => {
      const mWhere = `${where} method ${i + 1}`;
      const seenItems = new Set<string>();
      for (const { item, count } of m.items) {
        if (!Number.isInteger(count) || count < 1) {
          errors.push(`${mWhere}: ${item} count must be a whole number ≥ 1`);
        }
        if (seenItems.has(item)) {
          errors.push(`${mWhere}: ${item} listed twice; combine the counts`);
        }
        seenItems.add(item);
      }

      for (const media of m.media ?? []) {
        // Narrowing on the discriminated union: inside this `if`, TS knows
        // `media` is the YouTube variant.
        if (media.kind === "youtube") {
          if (!YOUTUBE_ID.test(media.videoId)) {
            errors.push(`${mWhere}: "${media.videoId}" isn't a YouTube ID`);
          }
          if (!Number.isInteger(media.start) || media.start < 0) {
            errors.push(`${mWhere}: start must be whole seconds ≥ 0`);
          }
          if (media.end !== undefined && media.end <= media.start) {
            errors.push(`${mWhere}: end must be after start`);
          }
        }
      }
    });
  }
}

function checkPoint(
  errors: string[],
  where: string,
  p: { x: number; y: number },
): void {
  const ok = (n: number) => n >= 0 && n <= 1;
  if (!ok(p.x) || !ok(p.y)) {
    errors.push(`${where}: x and y must be between 0 and 1`);
  }
}
