import type { Course } from "../../types";

export default {
  id: "boo-cinema",
  name: "Boo Cinema",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/boo-cinema.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
