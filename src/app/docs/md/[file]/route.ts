import { siteConfig } from "@/config/site";
import { docPages } from "@/content/docs-nav";
import { docAsMarkdown } from "@/lib/docs/load";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return docPages.map((p) => ({ file: `${p.slug}.md` }));
}

/** /docs/md/<page>.md: the page as Markdown, for "Copy page" and for AI tools. */
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  return new Response(docAsMarkdown(file.replace(/\.md$/, ""), siteConfig.url), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
