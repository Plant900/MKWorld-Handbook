import type { Route } from "../../types";

export default {
  from: "crown-city",
  to: "desert-hills",
  // TODO: add the real minimap image once we have map assets.
  minimap: "maps/routes/crown-city__desert-hills.webp",
  tips: [],
  shortcuts: [
    {
      id: "tree-jumps",
      name: "Tree Jumps",
      order: 10,
      // TODO: place on the minimap once the image exists.
      position: { x: 0.5, y: 0.5 },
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
