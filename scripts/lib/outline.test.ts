import { describe, expect, it } from "vitest";
import {
  loopArea,
  simplifyLoop,
  traceLoops,
  type Mask,
  type Point,
} from "./outline.ts";

/** Builds a mask from rows of text: "#" is inside, "." is outside. */
function mask(...rows: string[]): Mask {
  return {
    width: rows[0]!.length,
    height: rows.length,
    inside: rows.flatMap((row) => [...row].map((c) => c === "#")),
  };
}

describe("traceLoops", () => {
  it("outlines a single pixel with its four corners", () => {
    const loops = traceLoops(mask("#"));
    expect(loops).toHaveLength(1);
    expect(loopArea(loops[0]!)).toBe(1);
  });

  it("gives a shape with a hole two loops of opposite direction", () => {
    const areas = traceLoops(mask("###", "#.#", "###")).map(loopArea);
    expect(areas.toSorted((a, b) => a - b)).toEqual([-1, 9]);
  });

  it("keeps pixels that touch only at a corner apart", () => {
    const loops = traceLoops(mask("#.", ".#"));
    expect(loops.map(loopArea)).toEqual([1, 1]);
  });

  it("returns nothing for an empty mask", () => {
    expect(traceLoops(mask("..", ".."))).toEqual([]);
  });
});

describe("simplifyLoop", () => {
  it("drops points on a straight edge", () => {
    const square: Point[] = [
      [0, 0],
      [1, 0],
      [2, 0],
      [2, 1],
      [2, 2],
      [1, 2],
      [0, 2],
      [0, 1],
    ];
    expect(simplifyLoop(square, 0.1)).toEqual([
      [0, 0],
      [2, 0],
      [2, 2],
      [0, 2],
    ]);
  });
});
