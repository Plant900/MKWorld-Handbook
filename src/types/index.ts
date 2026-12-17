import type { CourseId } from "../data/course-ids";

export type { CourseId };

// ---------------------------------------------------------------------------
// Primitives
// ---------------------------------------------------------------------------

/**
 * A position on an image, as fractions of its size: (0, 0) is the top-left
 * corner and (1, 1) the bottom-right. Fractions instead of pixels keep markers
 * in the right spot at any image size or screen size.
 */
export interface Point {
  x: number;
  y: number;
}

/**
 * Difficulty levels, easiest first. The array gives the order (for sorting
 * and filtering); the type is derived from it, same pattern as `COURSE_IDS`.
 */
export const DIFFICULTIES = ["easy", "medium", "hard", "very-hard"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

/**
 * How important a shortcut is to learn, most important first.
 * - essential: learn first; everyone at a competitive level does it.
 * - recommended: worth learning once you have the essentials.
 * - optional: small gain, niche, or situational.
 */
export const PRIORITIES = ["essential", "recommended", "optional"] as const;
export type Priority = (typeof PRIORITIES)[number];

// ---------------------------------------------------------------------------
// Requirements
// ---------------------------------------------------------------------------

/** Items that can unlock a shortcut. Extend as needed. */
export type Item =
  | "mushroom"
  | "golden-mushroom"
  | "feather"
  | "boo"
  | "star"
  | "bullet-bill"
  | "mega-mushroom";

/** Driving techniques a method relies on (not items). */
export type Technique = "wall-ride" | "rail-grind" | "charge-jump" | "trick";

export interface ItemCost {
  item: Item;
  /**
   * Minimum number used for this method, e.g. 2 for "needs two mushrooms".
   * Use 1 for items that aren't counted (golden mushroom, star, feather).
   */
  count: number;
}

// ---------------------------------------------------------------------------
// Media
// ---------------------------------------------------------------------------

/**
 * A demo of a method. This is a *discriminated union*: the `kind` field
 * tells TypeScript which variant you have, so after
 * `if (media.kind === 'youtube')` it knows `videoId` exists.
 */
export type Media =
  | {
      kind: "youtube";
      videoId: string;
      /** Start time in seconds. */
      start: number;
      /** Optional end time in seconds. */
      end?: number;
    }
  | {
      kind: "video";
      /** Path to a self-hosted clip (WebM/MP4), relative to `public/`. */
      src: string;
    };

// ---------------------------------------------------------------------------
// Shortcuts
// ---------------------------------------------------------------------------

/**
 * One way to perform a shortcut. A shortcut often has several: e.g. hard
 * itemless, or easy with a mushroom. Each has its own difficulty and demo.
 */
export interface Method {
  /** Items used up. An empty array means itemless. */
  items: ItemCost[];
  techniques?: Technique[];
  difficulty: Difficulty;
  /** e.g. "Hop off the left edge of the ramp". */
  notes?: string;
  media?: Media[];
}

export interface Shortcut {
  /** Unique within its course/route, kebab-case: "left-cliff-skip". */
  id: string;
  name: string;
  /** Where it comes in the race. Lists sort by this; gaps (10, 20, 30) are fine and leave room to insert. */
  order: number;
  /** Marker position on the minimap. */
  position: Point;
  description: string;
  priority: Priority;
  /** Rough time saved, e.g. "~0.5s". Kept as text because it's an estimate. */
  timeSaved?: string;
  methods: Method[];
}

// ---------------------------------------------------------------------------
// Courses and routes
// ---------------------------------------------------------------------------

/**
 * A minimap image. `width` and `height` are its natural size (for an SVG,
 * its viewBox size). The <img> gets them so the browser can reserve the
 * right amount of space before the image loads, instead of the page jumping
 * when it arrives.
 * https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img#width
 */
export interface MinimapImage {
  /** Path relative to `public/`, without a leading slash: "maps/routes/a__b.svg". */
  src: string;
  width: number;
  height: number;
}
// ---------------------------------------------------------------------------

/**
 * What a course and a route have in common: everything the guide view
 * needs to render. Because both extend this, one view component can show
 * either.
 */
export interface Guide {
  /** Optional until every course and route has a traced map. */
  minimap?: MinimapImage;
  /** General strategy, one tip per entry. */
  tips: string[];
  shortcuts: Shortcut[];
}

export interface Course extends Guide {
  id: CourseId;
  /** Display name: "Mario Bros. Circuit". */
  name: string;
  /** Extra search terms: abbreviations, nicknames ("mbc"). */
  aliases: string[];
}

/**
 * A drive from one course to another. Direction matters: most pairs have
 * both A → B and B → A, stored as two separate routes with different
 * shortcuts, even though they share much of the same road.
 */
export interface Route extends Guide {
  from: CourseId;
  to: CourseId;
}
