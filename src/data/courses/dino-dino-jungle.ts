import type { Course } from "../../types";

export default {
  id: "dino-dino-jungle",
  name: "Dino Dino Jungle",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/dino-dino-jungle.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
