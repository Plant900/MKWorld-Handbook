import type { Course } from "../../types";

export default {
  id: "bowsers-castle",
  name: "Bowser's Castle",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/bowsers-castle.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
