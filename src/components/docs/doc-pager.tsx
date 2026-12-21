import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { docHref, docNeighbours, docPlace } from "@/content/docs-nav";

/** Previous and next page, and where to say that something is wrong. */
export function DocPager({ slug, title }: { slug: string; title: string }) {
  const { prev, next } = docNeighbours(slug);
  const cell = "group flex flex-col bg-card p-5 transition-colors hover:bg-muted";
  const issue = `${siteConfig.links.issues}/new?title=${encodeURIComponent(`Docs: ${title}`)}&body=${encodeURIComponent(`Page: ${siteConfig.url}/docs/${slug}\n\n`)}`;
  return (
    <footer className="mt-16">
      <nav aria-label="Previous and next page" className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2">
        {prev ? (
          <Link href={docHref(prev.slug)} className={cell}>
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <ArrowLeftIcon aria-hidden="true" className="size-3.5" /> {docPlace(prev.slug)?.group.title}
            </span>
            <span className="mt-1 font-medium">{prev.title}</span>
          </Link>
        ) : (
          <span className="bg-card max-sm:hidden" />
        )}
        {next ? (
          <Link href={docHref(next.slug)} className={`${cell} sm:items-end sm:text-right`}>
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              {docPlace(next.slug)?.group.title} <ArrowRightIcon aria-hidden="true" className="size-3.5" />
            </span>
            <span className="mt-1 font-medium">{next.title}</span>
          </Link>
        ) : (
          <span className="bg-card max-sm:hidden" />
        )}
      </nav>
      <p className="mt-6 text-sm text-muted-foreground">
        Something wrong or unclear on this page?{" "}
        <a href={issue} target="_blank" rel="noreferrer" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-primary">
          Tell us on GitHub
        </a>
        , or ask in{" "}
        <a href={siteConfig.links.discussions} target="_blank" rel="noreferrer" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-primary">
          Discussions
        </a>
        .
      </p>
    </footer>
  );
}
