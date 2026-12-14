import type { Course } from "../../types";

export default {
  id: "sky-high-sundae",
  name: "Sky-High Sundae",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/sky-high-sundae.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
