import type { Course } from "../../types";

export default {
  id: "acorn-heights",
  name: "Acorn Heights",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/acorn-heights.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
