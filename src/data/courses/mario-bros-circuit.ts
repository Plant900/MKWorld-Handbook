import type { Course } from "../../types";

export default {
  id: "mario-bros-circuit",
  name: "Mario Bros. Circuit",
  aliases: [],
  // TODO: real position once we have the world map image.
  worldPosition: { x: 0.5, y: 0.5 },
  minimap: "maps/courses/mario-bros-circuit.webp",
  tips: [],
  shortcuts: [],
} satisfies Course;
