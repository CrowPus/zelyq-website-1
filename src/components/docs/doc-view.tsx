import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocActions } from "@/components/docs/doc-actions";
import { DocPager } from "@/components/docs/doc-pager";
import { DocToc } from "@/components/docs/doc-toc";
import { DocBlocks } from "@/components/docs/markdown";
import { docHref, docPlace, sectionHref } from "@/content/docs-nav";
import { getDoc } from "@/lib/docs/load";
import { absoluteUrl } from "@/lib/utils";

/** One docs page: where it is, its title, its text, what is on it, and the pages around it. */
export function DocView({ slug }: { slug: string }) {
  const doc = getDoc(slug);
  const place = docPlace(slug);
  if (!doc || !place) notFound();
  return (
    <div className="grid xl:grid-cols-[minmax(0,1fr)_216px]">
      <article className="min-w-0 px-5 pt-8 pb-20 sm:px-10 lg:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link href="/docs" className="hover:text-foreground">
              Docs
            </Link>
            <ChevronRightIcon aria-hidden="true" className="size-3.5" />
            <Link href={sectionHref(place.section)} className="hover:text-foreground">
              {place.section.title}
            </Link>
            <ChevronRightIcon aria-hidden="true" className="size-3.5 max-sm:hidden" />
            <span className="max-sm:hidden">{place.group.title}</span>
          </nav>
          <DocActions slug={slug} url={absoluteUrl(docHref(slug))} />
        </div>
        <header className="mt-6 border-b pb-8">
          <h1 className="text-3xl font-semibold sm:text-4xl">{doc.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{doc.description}</p>
        </header>
        <div className="pt-2">
          <DocBlocks blocks={doc.blocks} />
        </div>
        <DocPager slug={slug} title={doc.title} />
      </article>
      {doc.toc.length > 1 ? (
        <aside className="hidden xl:block">
          <div className="sticky top-28 max-h-[calc(100dvh-7rem)] overflow-y-auto py-10 pr-6 pl-2">
            <DocToc toc={doc.toc} />
          </div>
        </aside>
      ) : null}
    </div>
  );
}
