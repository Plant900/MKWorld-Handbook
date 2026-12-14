import type { Course } from "../../types";

export default {
  id: "peach-beach",
  name: "Peach Beach",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/peach-beach.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
