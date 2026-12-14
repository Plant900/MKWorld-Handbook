import type { Course } from "../../types";

export default {
  id: "choco-mountain",
  name: "Choco Mountain",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/choco-mountain.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
