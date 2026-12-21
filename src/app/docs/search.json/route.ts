import { docPages, docPlace } from "@/content/docs-nav";
import { getDoc } from "@/lib/docs/load";
import type { SearchEntry } from "@/lib/docs/search";

export const dynamic = "force-static";

/** Every part of every docs page, made once when the site is built. The search box fetches it when first opened. */
export function GET() {
  const entries: SearchEntry[] = docPages.flatMap(({ slug }) => {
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
  return Response.json(entries);
}
