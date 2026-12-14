import type { Course } from "../../types";

export default {
  id: "dk-spaceport",
  name: "DK Spaceport",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/dk-spaceport.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
