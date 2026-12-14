import type { Course } from "../../types";

export default {
  id: "dry-bones-burnout",
  name: "Dry Bones Burnout",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/dry-bones-burnout.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
