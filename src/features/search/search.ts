/**
 * What quick search can find, and how results are ranked. The matching
 * itself is `fuzzyScore` (fuzzy.ts); this file decides what to match it
 * against and puts the results in order.
 */
import { courseName, courses, getCourse, routes } from "../../data";
import { paths } from "../../lib/router";
import type { CourseId } from "../../types";
import { fuzzyScore } from "./fuzzy";

export interface SearchItem {
  /** What the result list shows: "Mario Bros. Circuit → Desert Hills". */
  label: string;
  /** Every text the query is matched against: the label, aliases, ... */
  terms: string[];
  /** Where choosing this result goes. */
  to: string;
}

/** A course's name and aliases: "Mario Bros. Circuit", "mbc". */
function courseTerms(id: CourseId): string[] {
  return [courseName(id), ...(getCourse(id)?.aliases ?? [])];
}

/**
 * Every course and route, built once when the module loads. The data is
 * bundled into the app and never changes while it runs, so there's
 * nothing to rebuild.
 */
export const searchItems: SearchItem[] = [
  ...courses.map((course) => ({
    label: course.name,
    terms: courseTerms(course.id),
    to: paths.course(course.id),
  })),
  ...routes.map((route) => {
    const fromTerms = courseTerms(route.from);
    const toTerms = courseTerms(route.to);
    return {
      label: `${courseName(route.from)} → ${courseName(route.to)}`,
      // Every combination of names and aliases, so "mbc dh" finds
      // "Mario Bros. Circuit → Desert Hills" once those aliases exist.
      terms: fromTerms.flatMap((f) => toTerms.map((t) => `${f} → ${t}`)),
      to: paths.route(route.from, route.to),
    };
  }),
];

/**
 * The best matches for a query, best first. An item's score is the best
 * score of any of its terms. Ties go to the shorter label, then
 * alphabetical order, so results never jump around between keystrokes.
 */
export function search(
  query: string,
  items: SearchItem[] = searchItems,
  limit = 8,
): SearchItem[] {
  if (query.trim() === "") return [];

  const scored: { item: SearchItem; score: number }[] = [];
  for (const item of items) {
    let best: number | null = null;
    for (const term of item.terms) {
      const score = fuzzyScore(query, term);
      if (score !== null && (best === null || score > best)) best = score;
    }
    if (best !== null) scored.push({ item, score: best });
  }

  return scored
    .toSorted(
      (a, b) =>
        b.score - a.score ||
        a.item.label.length - b.item.label.length ||
        a.item.label.localeCompare(b.item.label),
    )
    .slice(0, limit)
    .map(({ item }) => item);
}
