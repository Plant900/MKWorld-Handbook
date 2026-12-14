import type { Course } from "../../types";

export default {
  id: "cheep-cheep-falls",
  name: "Cheep Cheep Falls",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/cheep-cheep-falls.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
