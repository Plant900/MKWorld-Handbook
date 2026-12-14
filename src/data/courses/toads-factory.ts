import type { Course } from "../../types";

export default {
  id: "toads-factory",
  name: "Toad's Factory",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/toads-factory.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
