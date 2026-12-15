import { describe, expect, it } from "vitest";
import { parsePath, paths } from "./router";

describe("parsePath", () => {
  it("recognises each page", () => {
    expect(parsePath("/")).toEqual({ name: "home" });
    expect(parsePath("/course/desert-hills")).toEqual({
      name: "course",
      id: "desert-hills",
    });
    expect(parsePath("/route/crown-city/desert-hills")).toEqual({
      name: "route",
      from: "crown-city",
      to: "desert-hills",
    });
  });

  it("tolerates trailing slashes", () => {
    expect(parsePath("/course/desert-hills/")).toEqual({
      name: "course",
      id: "desert-hills",
    });
  });

  it("returns not-found for anything else", () => {
    for (const path of ["/nope", "/course", "/course/a/b", "/route/a"]) {
      expect(parsePath(path)).toEqual({ name: "not-found" });
    }
  });

  it("round-trips the path builders", () => {
    expect(parsePath(paths.route("crown-city", "desert-hills"))).toEqual({
      name: "route",
      from: "crown-city",
      to: "desert-hills",
    });
  });
});
