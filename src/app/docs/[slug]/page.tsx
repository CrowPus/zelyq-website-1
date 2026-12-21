import type { Metadata } from "next";
import { DocView } from "@/components/docs/doc-view";
import { docPages } from "@/content/docs-nav";

export const dynamicParams = false;

export function generateStaticParams() {
  return docPages.filter((p) => p.slug).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/docs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = docPages.find((p) => p.slug === slug);
  return page
    ? { title: `${page.title} · Docs`, description: page.description, alternates: { canonical: `/docs/${slug}` } }
    : {};
}

export default async function DocPage({ params }: PageProps<"/docs/[slug]">) {
  const { slug } = await params;
  return <DocView slug={slug} />;
}
