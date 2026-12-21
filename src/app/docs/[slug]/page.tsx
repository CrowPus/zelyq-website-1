import type { Metadata } from "next";
import { DocView } from "@/components/docs/doc-view";
import { DocsSidebar } from "@/components/docs/docs-sidebar";
import { docPages } from "@/content/docs-nav";
import { getDoc } from "@/lib/docs/load";

export const dynamicParams = false;

export function generateStaticParams() {
  return docPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/docs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) return {};
  return {
    title: `${doc.title} · Docs`,
    description: doc.description,
    alternates: { canonical: `/docs/${slug}`, types: { "text/markdown": `/docs/md/${slug}.md` } },
    openGraph: { type: "article", title: doc.title, description: doc.description, url: `/docs/${slug}`, images: ["/opengraph-image"] },
  };
}

export default async function DocPage({ params }: PageProps<"/docs/[slug]">) {
  const { slug } = await params;
  return (
    <div className="grid lg:grid-cols-[232px_minmax(0,1fr)]">
      <DocsSidebar />
      <DocView slug={slug} />
    </div>
  );
}
