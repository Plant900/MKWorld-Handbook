import type { Course } from "../../types";

export default {
  id: "whistlestop-summit",
  name: "Whistlestop Summit",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/whistlestop-summit.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
