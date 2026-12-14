import type { Course } from "../../types";

export default {
  id: "koopa-troopa-beach",
  name: "Koopa Troopa Beach",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/koopa-troopa-beach.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
