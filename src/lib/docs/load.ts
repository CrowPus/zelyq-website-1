import fs from "node:fs";
import path from "node:path";
import { docPages } from "@/content/docs-nav";
import { parseDoc, type ParsedDoc } from "./parse";

/** Read while the site is built: every docs page is made then, so the server never needs these files. */
const folder = path.join(process.cwd(), "src/content/docs");
const cache = new Map<string, ParsedDoc>();

export function readDocSource(slug: string): string {
  return fs.readFileSync(path.join(folder, `${slug}.md`), "utf8");
}

export function getDoc(slug: string): ParsedDoc | undefined {
  if (!docPages.some((p) => p.slug === slug)) return undefined;
  const known = process.env.NODE_ENV === "production" ? cache.get(slug) : undefined;
  if (known) return known;
  const doc = parseDoc(readDocSource(slug));
  cache.set(slug, doc);
  return doc;
}

/** A page as plain Markdown, for "Copy page" and for AI tools: title first, links with the site's address. */
export function docAsMarkdown(slug: string, site: string): string {
  const doc = getDoc(slug)!;
  const body = doc.body
    .replace(/^:::(steps|tabs|cards)?$/gm, "")
    .replace(/^@tab (.*)$/gm, "**$1**")
    .replace(/\]\((\/docs[^)]*)\)/g, `](${site}$1)`)
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return `# ${doc.title}\n\n${doc.description}\n\n${body}\n`;
}
