import type { Course } from "../../types";

export default {
  id: "salty-salty-speedway",
  name: "Salty Salty Speedway",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/salty-salty-speedway.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
