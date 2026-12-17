import type { Route } from "../../types";

export default {
  from: "crown-city",
  to: "desert-hills",
  // TODO: placeholder drawing, replace with the traced map.
  minimap: {
    src: "maps/routes/crown-city__desert-hills.svg",
    width: 100,
    height: 200,
  },
  tips: [],
  shortcuts: [
    {
      id: "tree-jumps",
      name: "Tree Jumps",
      order: 10,
      // TODO: placeholder spot on the placeholder map.
      position: { x: 0.8, y: 0.45 },
      description:
        "Charge jump onto the rail, bounce through trees and ride on canyon wall momentarily.",
      // TODO: placeholder chosen by Claude; please confirm.
      priority: "recommended",
      methods: [
        {
          items: [],
          difficulty: "very-hard",
          media: [{ kind: "youtube", videoId: "UOvg69xTsEA", start: 1836 }],
        },
      ],
    },
  ],
} satisfies Route;
