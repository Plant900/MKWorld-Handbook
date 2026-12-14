import type { Course } from "../../types";

export default {
  id: "wario-shipyard",
  name: "Wario Shipyard",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/wario-shipyard.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
