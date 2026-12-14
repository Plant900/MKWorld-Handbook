import type { Course } from "../../types";

export default {
  id: "airship-fortress",
  name: "Airship Fortress",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/airship-fortress.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
