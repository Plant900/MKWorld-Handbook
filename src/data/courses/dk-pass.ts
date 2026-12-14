import type { Course } from "../../types";

export default {
  id: "dk-pass",
  name: "DK Pass",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/dk-pass.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
