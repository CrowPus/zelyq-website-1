import { siteConfig } from "@/config/site";
import { docSections } from "@/content/docs-nav";
import { getDoc } from "@/lib/docs/load";

export const dynamic = "force-static";

/** /llms.txt: the docs' table of contents for AI tools (llmstxt.org), linking each page's Markdown. */
export function GET() {
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `The docs can also be searched and read through an MCP server at ${siteConfig.url}/mcp (public, read-only): see ${siteConfig.url}/docs/ai-tools.`,
    "",
  ];
  for (const s of docSections) {
    lines.push(`## ${s.title}`, "");
    for (const { slug } of s.groups.flatMap((g) => g.pages)) {
      const doc = getDoc(slug)!;
      lines.push(`- [${doc.title}](${siteConfig.url}/docs/md/${slug}.md): ${doc.description}`);
    }
    lines.push("");
  }
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
