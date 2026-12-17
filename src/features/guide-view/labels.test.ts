import { describe, expect, it } from "vitest";
import { methodLabel } from "./labels";

describe("methodLabel", () => {
  it("calls a method with no items itemless", () => {
    expect(methodLabel({ items: [], difficulty: "easy" })).toBe("Itemless");
  });

  it("shows a count only when more than one is needed", () => {
    expect(
      methodLabel({
        items: [
          { item: "mushroom", count: 2 },
          { item: "feather", count: 1 },
        ],
        difficulty: "easy",
      }),
    ).toBe("2× Mushroom + Feather");
  });
});
