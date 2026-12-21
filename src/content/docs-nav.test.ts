import { describe, expect, it } from "vitest";
import { docHref, docNeighbours, docPages, groupedDocs } from "./docs-nav";

describe("docs nav", () => {
  it("has unique slugs", () => {
    const slugs = docPages.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("builds hrefs", () => {
    expect(docHref("")).toBe("/docs");
    expect(docHref("models")).toBe("/docs/models");
  });

  it("groups pages in order", () => {
    const groups = groupedDocs();
    expect(groups[0]?.group).toBe("Getting started");
    expect(groups.flatMap((g) => g.pages)).toHaveLength(docPages.length);
  });

  it("has no prev on the first page and no next on the last", () => {
    expect(docNeighbours("").prev).toBeUndefined();
    expect(docNeighbours(docPages[docPages.length - 1]!.slug).next).toBeUndefined();
    expect(docNeighbours("nope")).toEqual({});
  });
});
