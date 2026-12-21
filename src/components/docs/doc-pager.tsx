import { ArrowLeftIcon, ArrowRightIcon, PencilIcon } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { docHref, docNeighbours } from "@/content/docs-nav";

/** Previous/next links at the foot of a docs page. */
export function DocPager({ slug }: { slug: string }) {
  const { prev, next } = docNeighbours(slug);
  return (
    <footer className="mt-16 border-t pt-8">
      <div className="grid gap-4 sm:grid-cols-2">
        {prev ? (
          <Link href={docHref(prev.slug)} className="group rounded-lg border p-4 transition-colors hover:bg-muted">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <ArrowLeftIcon className="size-3" /> Previous
            </span>
            <span className="mt-1 block font-medium group-hover:text-primary">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={docHref(next.slug)} className="group rounded-xl border p-4 text-right transition-colors hover:border-primary/40">
            <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
              Next <ArrowRightIcon className="size-3" />
            </span>
            <span className="mt-1 block font-medium group-hover:text-primary">{next.title}</span>
          </Link>
        ) : null}
      </div>
      <a
        href={siteConfig.links.issues}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <PencilIcon className="size-3.5" /> Something unclear? Open an issue
      </a>
    </footer>
  );
}
