import { describe, expect, it } from "vitest";
import { search, searchItems, type SearchItem } from "./search";

const item = (label: string, ...aliases: string[]): SearchItem => ({
  label,
  terms: [label, ...aliases],
  to: `/${label}`,
});

describe("search", () => {
  it("returns nothing for an empty query", () => {
    expect(search("  ", [item("DK Pass")])).toEqual([]);
  });

  it("matches aliases as well as the label", () => {
    const items = [item("Mario Bros. Circuit", "mbc"), item("DK Pass")];
    expect(search("mbc", items).map((i) => i.label)).toEqual([
      "Mario Bros. Circuit",
    ]);
  });

  it("breaks ties by shorter label, then alphabetically", () => {
    const items = [item("Desert Hills 2"), item("Desert Hills")];
    expect(search("desert", items).map((i) => i.label)).toEqual([
      "Desert Hills",
      "Desert Hills 2",
    ]);
  });

  it("returns at most `limit` results", () => {
    const items = ["a1", "a2", "a3"].map((l) => item(l));
    expect(search("a", items, 2)).toHaveLength(2);
  });

  it("finds real courses and routes", () => {
    const labels = (q: string) => search(q, searchItems).map((i) => i.label);
    expect(labels("dk pass")).toContain("DK Pass");
    expect(labels("crown city")).toContain("Crown City → Desert Hills");
  });
});
