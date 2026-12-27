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
  "airship-fortress-2",
  "boo-cinema",
  "bowsers-castle",
  "cheep-cheep-falls",
  "choco-mountain",
  "crown-city",
  "dandelion-depths",
  "desert-hills",
  "desert-hills-2",
  "dino-dino-jungle",
  "dk-pass",
  "dk-pass-2",
  "dk-spaceport",
  "dry-bones-burnout",
  "faraway-oasis",
  "great-block-ruins",
  "koopa-troopa-beach",
  "koopa-troopa-beach-2",
  "mario-bros-circuit",
  "mario-bros-circuit-2",
  "mario-circuit",
  "moo-moo-meadows",
  "peach-beach",
  "peach-stadium",
  "rainbow-road",
  "salty-salty-speedway",
  "salty-salty-speedway-2",
  "shy-guy-bazaar",
  "shy-guy-bazaar-2",
  "sky-high-sundae",
  "snes-choco-island-1",
  "snes-choco-island-2",
  "snes-ghost-valley-1",
  "snes-ghost-valley-2",
  "snes-ghost-valley-3",
  "snes-koopa-beach-1",
  "snes-mario-circuit-1",
  "snes-mario-circuit-2",
  "snes-mario-circuit-3",
  "snes-vanilla-lake-1",
  "starview-peak",
  "toads-factory",
  "wario-shipyard",
  "wario-stadium",
  "wario-stadium-2",
  "whistlestop-summit",
] as const;

/** `'mario-bros-circuit' | 'crown-city' | ...`: a typo is a compile error. */
export type CourseId = (typeof COURSE_IDS)[number];
