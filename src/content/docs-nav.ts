import type { Route } from "next";

/**
 * The docs' pages, in reading order. The sidebar, the prev/next links and the
 * sitemap all read this list; each slug has a page in src/content/docs/.
 */
export type DocPage = { slug: string; title: string; description: string; group: string };

export const docPages: DocPage[] = [
  { slug: "", title: "Introduction", group: "Getting started", description: "What Zelyq is, what it replaces and how the pieces fit together." },
  { slug: "installation", title: "Installation", group: "Getting started", description: "Run Zelyq on your machine from source or with Docker." },
  { slug: "first-app", title: "Your first app", group: "Getting started", description: "Connect a model, describe an app and see it running in a live preview." },
  { slug: "models", title: "Models", group: "Configure", description: "Choose a model provider — hosted or local — for the agent." },
  { slug: "self-hosting", title: "Self-hosting", group: "Configure", description: "Run Zelyq on a VM or server: addresses, ports, HTTPS and updates." },
  { slug: "architecture", title: "Architecture", group: "Reference", description: "The processes and packages that make up Zelyq." },
  { slug: "security", title: "Security", group: "Reference", description: "Runtime modes, network access and what to know before going public." },
];

export function docHref(slug: string): Route {
  return (slug ? `/docs/${slug}` : "/docs") as Route;
}

/** Pages grouped by their `group`, keeping first-seen order. */
export function groupedDocs(pages: DocPage[] = docPages): { group: string; pages: DocPage[] }[] {
  const out: { group: string; pages: DocPage[] }[] = [];
  for (const p of pages) {
    const g = out.find((x) => x.group === p.group);
    if (g) g.pages.push(p);
    else out.push({ group: p.group, pages: [p] });
  }
  return out;
}

/** The pages before and after `slug` (no wrap-around). */
export function docNeighbours(slug: string): { prev?: DocPage; next?: DocPage } {
  const i = docPages.findIndex((p) => p.slug === slug);
  if (i === -1) return {};
  return { prev: docPages[i - 1], next: docPages[i + 1] };
}
