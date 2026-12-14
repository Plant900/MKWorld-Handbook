import type { Course } from "../../types";

export default {
  id: "wario-stadium",
  name: "Wario Stadium",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/wario-stadium.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
