import type { Course } from "../../types";

export default {
  id: "faraway-oasis",
  name: "Faraway Oasis",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/faraway-oasis.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
