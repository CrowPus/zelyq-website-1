"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { docHref, groupedDocs } from "@/content/docs-nav";
import { cn } from "@/lib/utils";

/** The docs' page list; highlights the page being read. */
export function DocsSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Documentation" className="space-y-7">
      {groupedDocs().map((g) => (
        <div key={g.group}>
          <p className="px-3 label-mono text-muted-foreground">{g.group}</p>
          <ul className="mt-2 space-y-0.5">
            {g.pages.map((p) => {
              const href = docHref(p.slug);
              const active = pathname === href;
              return (
                <li key={p.slug}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-md border-l-2 px-3 py-1.5 text-sm transition-colors",
                      active
                        ? "border-primary bg-accent font-medium text-accent-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {p.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
