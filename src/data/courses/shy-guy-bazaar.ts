import type { Course } from "../../types";

export default {
  id: "shy-guy-bazaar",
  name: "Shy Guy Bazaar",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/shy-guy-bazaar.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
