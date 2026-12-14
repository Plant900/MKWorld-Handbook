import type { Course } from "../../types";

export default {
  id: "dandelion-depths",
  name: "Dandelion Depths",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/dandelion-depths.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
