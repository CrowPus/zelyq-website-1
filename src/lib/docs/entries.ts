import { docPages, docPlace } from "@/content/docs-nav";
import { getDoc } from "./load";
import type { SearchEntry } from "./search";

let built: SearchEntry[] | undefined;

/** Every part of every docs page, for the search box (/docs/search.json) and the docs MCP server (/mcp). */
export function searchEntries(): SearchEntry[] {
  built ??= docPages.flatMap(({ slug }) => {
    const doc = getDoc(slug)!;
    const section = docPlace(slug)!.section.title;
    return doc.sections.map((s) => ({
      slug,
      page: doc.title,
      section,
      id: s.id,
      heading: s.heading,
      text: s.id ? s.text : `${doc.description} ${s.text}`,
    }));
  });
  return built;
}
