"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { docHref, docPlace, docSections, type DocSection, sectionHref } from "@/content/docs-nav";
import { cn } from "@/lib/utils";

/** The section of the page being read ("/docs/vault" → Secure); none on the docs' home. */
export function useDocSection(): DocSection | undefined {
  return docPlace(usePathname().split("/")[2] ?? "")?.section;
}

/** The bar of sections under the header. */
export function DocsTabs() {
  const current = useDocSection();
  return (
    <nav aria-label="Documentation sections" className="-mb-px flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none]">
      {docSections.map((s) => (
        <Link
          key={s.id}
          href={sectionHref(s)}
          aria-current={current?.id === s.id ? "true" : undefined}
          className={cn(
            "flex h-12 items-center border-b-2 px-3 text-sm whitespace-nowrap transition-colors first:-ml-3",
            current?.id === s.id ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
          )}
        >
          {s.title}
        </Link>
      ))}
    </nav>
  );
}

/** The pages of one section, in groups; the page being read is marked. */
export function DocsPages({ section, onNavigate }: { section: DocSection; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <div className="space-y-7">
      {section.groups.map((g) => (
        <div key={g.title}>
          <p className="px-3 text-sm font-medium">{g.title}</p>
          <ul className="mt-1.5 space-y-px">
            {g.pages.map((page) => {
              const href = docHref(page.slug);
              const active = pathname === href;
              return (
                <li key={page.slug}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-md px-3 py-1.5 text-sm transition-colors",
                      active ? "bg-accent font-medium text-accent-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {page.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** On wide screens, beside the page. */
export function DocsSidebar() {
  const section = useDocSection();
  if (!section) return null;
  return (
    <aside className="hidden border-r lg:block">
      <nav aria-label={section.title} className="sticky top-28 max-h-[calc(100dvh-7rem)] overflow-y-auto px-4 py-8">
        <DocsPages section={section} />
      </nav>
    </aside>
  );
}
