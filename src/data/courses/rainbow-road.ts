import type { Course } from "../../types";

export default {
  id: "rainbow-road",
  name: "Rainbow Road",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/rainbow-road.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
