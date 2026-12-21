import { describe, expect, it } from "vitest";
import { releases, roadmapProgress } from "./community";

describe("community content", () => {
  it("lists releases newest first", () => {
    const dates = releases.map((r) => r.date);
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it("counts roadmap progress", () => {
    const p = roadmapProgress([
      { label: "a", status: "done" },
      { label: "b", status: "done" },
      { label: "c", status: "partial" },
      { label: "d", status: "planned" },
    ]);
    expect(p).toEqual({ total: 4, done: 2, partial: 1, planned: 1 });
  });
});
