/**
 * Every course in the game, as URL-safe IDs.
 *
 * `as const` makes TypeScript keep the literal string values instead of
 * widening them to `string`, so we can derive the `CourseId` union type below.
 * Adding a course here is the single step that makes it valid everywhere.
 */
export const COURSE_IDS = [
  "acorn-heights",
  "airship-fortress",
  "boo-cinema",
  "bowsers-castle",
  "cheep-cheep-falls",
  "choco-mountain",
  "crown-city",
  "dandelion-depths",
  "desert-hills",
  "dino-dino-jungle",
  "dk-pass",
  "dk-spaceport",
  "dry-bones-burnout",
  "faraway-oasis",
  "great-block-ruins",
  "koopa-troopa-beach",
  "mario-bros-circuit",
  "mario-circuit",
  "moo-moo-meadows",
  "peach-beach",
  "peach-stadium",
  "rainbow-road",
  "salty-salty-speedway",
  "shy-guy-bazaar",
  "sky-high-sundae",
  "starview-peak",
  "toads-factory",
  "wario-shipyard",
  "wario-stadium",
  "whistlestop-summit",
] as const;

/** `'mario-bros-circuit' | 'crown-city' | ...`: a typo is a compile error. */
export type CourseId = (typeof COURSE_IDS)[number];
