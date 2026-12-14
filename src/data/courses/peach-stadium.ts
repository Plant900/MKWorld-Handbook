import type { Course } from "../../types";

export default {
  id: "peach-stadium",
  name: "Peach Stadium",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/peach-stadium.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
