import type { Course } from "../../types";

export default {
  id: "crown-city",
  name: "Crown City",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/crown-city.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
