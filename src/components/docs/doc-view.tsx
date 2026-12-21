import { notFound } from "next/navigation";
import { DocPager } from "@/components/docs/doc-pager";
import { DocHeader } from "@/components/docs/prose";
import { docPages } from "@/content/docs-nav";
import { docComponents } from "@/content/docs/registry";

/** Renders one docs page by slug: header, body, then prev/next. */
export function DocView({ slug }: { slug: string }) {
  const page = docPages.find((p) => p.slug === slug);
  const Body = docComponents[slug];
  if (!page || !Body) notFound();
  return (
    <article className="max-w-3xl">
      <p className="mb-3 label-mono text-primary">{page.group}</p>
      <DocHeader title={page.title} description={page.description} />
      <div className="pt-2">
        <Body />
      </div>
      <DocPager slug={slug} />
    </article>
  );
}
