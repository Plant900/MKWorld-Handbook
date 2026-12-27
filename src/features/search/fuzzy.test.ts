import { describe, expect, it } from "vitest";
import { fuzzyScore } from "./fuzzy";

/**
 * Tests for your fuzzy matcher. They're skipped for now so the build stays
 * green: delete `.skip` below when you start, run `npm test` (watch mode
 * re-runs them on every save), and work through them top to bottom.
 * https://vitest.dev/api/#describe-skip
 */
describe.skip("fuzzyScore", () => {
  /** Shorthand: the score, failing the test if there's no match. */
  const score = (query: string, text: string): number => {
    const result = fuzzyScore(query, text);
    expect(result, `"${query}" should match "${text}"`).not.toBeNull();
    return result!;
  };

  describe("1. matching", () => {
    it("matches the same text", () => {
      expect(fuzzyScore("dk pass", "dk pass")).not.toBeNull();
    });

    it("ignores upper/lower case", () => {
      expect(fuzzyScore("DK PASS", "dk pass")).not.toBeNull();
      expect(fuzzyScore("dk pass", "DK Pass")).not.toBeNull();
    });

    it("matches letters that aren't next to each other, in order", () => {
      expect(fuzzyScore("dkp", "DK Pass")).not.toBeNull();
      expect(fuzzyScore("mbc", "Mario Bros. Circuit")).not.toBeNull();
    });

    it("doesn't match letters out of order", () => {
      expect(fuzzyScore("pkd", "DK Pass")).toBeNull();
    });

    it("doesn't match letters that aren't there", () => {
      expect(fuzzyScore("dkx", "DK Pass")).toBeNull();
    });

    it("doesn't match a query longer than the text", () => {
      expect(fuzzyScore("dk passes", "DK Pass")).toBeNull();
    });

    it("ignores spaces in the query", () => {
      expect(fuzzyScore("dkpass", "DK Pass")).not.toBeNull();
      expect(fuzzyScore("d k p", "DK Pass")).not.toBeNull();
    });

    it("matches across a route name", () => {
      expect(
        fuzzyScore("broshills", "Mario Bros. Circuit → Desert Hills"),
      ).not.toBeNull();
    });

    it("gives an empty query a score of 0", () => {
      expect(fuzzyScore("", "DK Pass")).toBe(0);
      expect(fuzzyScore("   ", "DK Pass")).toBe(0);
    });
  });

  describe("2. scoring", () => {
    it("prefers letters next to each other", () => {
      expect(score("pass", "DK Pass")).toBeGreaterThan(
        score("pass", "Peach Beach Salty Speedway"),
      );
    });

    it("prefers matches at the start of words", () => {
      expect(score("dp", "DK Pass")).toBeGreaterThan(score("dp", "Deep Lake"));
    });

    it("prefers matches that start earlier", () => {
      expect(score("mario", "Mario Circuit")).toBeGreaterThan(
        score("mario", "SNES Mario Circuit 1"),
      );
    });

    it("ranks an exact name above a longer one that contains it", () => {
      expect(score("desert hills", "Desert Hills")).toBeGreaterThan(
        score("desert hills", "Desert Hills 2"),
      );
    });
  });
});
