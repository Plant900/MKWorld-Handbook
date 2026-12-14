import { describe, expect, it } from "vitest";
import type { Course, Route, Shortcut } from "../types";
import { courseFiles, getCourse, getRoute, routeFiles } from "./index";
import { validateData } from "./validate";

describe("real data", () => {
  it("passes every check", () => {
    // Comparing to [] (instead of checking the length) means a failure
    // prints the full list of problems.
    expect(validateData(courseFiles, routeFiles)).toEqual([]);
  });

  it("looks up courses and routes", () => {
    expect(getCourse("desert-hills")?.name).toBe("Desert Hills");
    expect(getCourse("not-a-course")).toBeUndefined();
    expect(getRoute("crown-city", "desert-hills")).toBeDefined();
    // Routes are one-way.
    expect(getRoute("desert-hills", "crown-city")).toBeUndefined();
  });
});

// The checker itself needs tests too: a checker that never reports anything
// would make the test above pass forever.
describe("validateData", () => {
  const shortcut = (overrides: Partial<Shortcut> = {}): Shortcut => ({
    id: "a",
    name: "A",
    order: 10,
    position: { x: 0.5, y: 0.5 },
    description: "",
    methods: [{ items: [], difficulty: 1 }],
    ...overrides,
  });
  const route = (overrides: Partial<Route> = {}): Route => ({
    from: "crown-city",
    to: "desert-hills",
    minimap: "",
    tips: [],
    shortcuts: [],
    ...overrides,
  });
  // Only the route checks matter here, so ignore "missing course" errors.
  const routeErrors = (files: Record<string, Route>) =>
    validateData({} as Record<string, Course>, files).filter(
      (e) => !e.startsWith("missing course"),
    );

  it("accepts a valid route", () => {
    expect(
      routeErrors({
        "./routes/crown-city__desert-hills.ts": route({
          shortcuts: [shortcut()],
        }),
      }),
    ).toEqual([]);
  });

  it("catches a file name that doesn't match the route", () => {
    expect(routeErrors({ "./routes/wrong-name.ts": route() })).toHaveLength(1);
  });

  it("catches duplicate orders and off-map positions", () => {
    const errors = routeErrors({
      "./routes/crown-city__desert-hills.ts": route({
        shortcuts: [
          shortcut({ id: "a" }),
          shortcut({ id: "b", position: { x: 1.5, y: 0 } }),
        ],
      }),
    });
    expect(errors).toHaveLength(2);
  });

  it("catches bad item counts", () => {
    const errors = routeErrors({
      "./routes/crown-city__desert-hills.ts": route({
        shortcuts: [
          shortcut({
            methods: [
              { items: [{ item: "mushroom", count: 0 }], difficulty: 1 },
            ],
          }),
        ],
      }),
    });
    expect(errors).toHaveLength(1);
  });
});
