import type { Course } from "../../types";

export default {
  id: "desert-hills",
  name: "Desert Hills",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/desert-hills.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
