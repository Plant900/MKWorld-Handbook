import type { Course } from "../../types";

export default {
  id: "mario-circuit",
  name: "Mario Circuit",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/mario-circuit.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
