import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getDoc } from "@/lib/docs/load";
import { searchDocs } from "@/lib/docs/search";
import { docHref, docNeighbours, docPages, docPlace, docSections } from "./docs-nav";

const folder = path.join(process.cwd(), "src/content/docs");

describe("docs", () => {
  it("lists every page once, and every file is listed", () => {
    const slugs = docPages.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const files = fs.readdirSync(folder).map((f) => f.replace(/\.md$/, ""));
    expect([...slugs].sort()).toEqual(files.sort());
  });

  it("gives every page a title, a description and text", () => {
    for (const { slug } of docPages) {
      const doc = getDoc(slug)!;
      expect(doc.title, slug).not.toBe("");
      expect(doc.description.length, slug).toBeGreaterThan(30);
      expect(doc.blocks.length, slug).toBeGreaterThan(0);
      expect(/^# /m.test(doc.body.replace(/^\s*```[\s\S]*?^\s*```/gm, "")), `${slug}: a second main heading`).toBe(false);
    }
  });

  it("links only to pages and headings that exist", () => {
    const broken: string[] = [];
    for (const { slug } of docPages) {
      for (const [, href = ""] of getDoc(slug)!.body.matchAll(/\]\(([^)\s]+)\)/g)) {
        if (/^(https?:|mailto:)/.test(href)) continue;
        const [page = "", id] = href.split("#");
        const target = page ? page.replace(/^\/docs\//, "") : slug;
        const doc = getDoc(target);
        if (!doc || (page && !page.startsWith("/docs/")) || (id && !doc.ids.includes(id))) broken.push(`${slug}: ${href}`);
      }
    }
    expect(broken).toEqual([]);
  });

  it("finds a page's place and neighbours", () => {
    expect(docHref("")).toBe("/docs");
    expect(docHref("models")).toBe("/docs/models");
    expect(docPlace("vault")?.section.id).toBe("secure");
    expect(docPlace("nope")).toBeUndefined();
    expect(docNeighbours(docPages[0]!.slug).prev).toBeUndefined();
    expect(docNeighbours(docPages.at(-1)!.slug).next).toBeUndefined();
    expect(docNeighbours("nope")).toEqual({});
  });

  it("keeps the addresses the rest of the site links to", () => {
    for (const slug of ["installation", "first-app", "models", "self-hosting", "architecture", "security"])
      expect(docPlace(slug), slug).toBeDefined();
    expect(docSections.every((s) => s.groups[0]?.pages.length)).toBe(true);
  });

  it("puts a page's own title first in search", () => {
    const entries = docPages.flatMap(({ slug }) => {
      const doc = getDoc(slug)!;
      return doc.sections.map((s) => ({ slug, page: doc.title, section: "", id: s.id, heading: s.heading, text: s.text }));
    });
    expect(searchDocs(entries, "vault")[0]?.slug).toBe("vault");
    expect(searchDocs(entries, "roll back")[0]?.slug).toBe("rollback");
    expect(searchDocs(entries, "docker is not available")[0]?.slug).toBe("troubleshooting");
    expect(searchDocs(entries, "zzzz")).toEqual([]);
  });
});
