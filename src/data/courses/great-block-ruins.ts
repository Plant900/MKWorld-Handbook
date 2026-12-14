import type { Course } from "../../types";

export default {
  id: "great-block-ruins",
  name: "Great ? Block Ruins",
  aliases: ["great question block ruins"],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/great-block-ruins.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
