import type { Course } from "../../types";

export default {
  id: "moo-moo-meadows",
  name: "Moo Moo Meadows",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/moo-moo-meadows.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
