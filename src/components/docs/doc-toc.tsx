"use client";

import { useEffect, useState } from "react";
import type { TocEntry } from "@/lib/docs/parse";
import { cn } from "@/lib/utils";

/** "On this page": follows the reader down the page. */
export function DocToc({ toc }: { toc: TocEntry[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const heads = toc.map((t) => document.getElementById(t.id)).filter((h) => h !== null);
    const update = () => {
      // The last heading above the reading line, a little under the sticky bars.
      const above = heads.filter((h) => h.getBoundingClientRect().top < 160);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive((atEnd ? heads.at(-1) : above.at(-1))?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [toc]);

  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="font-medium">On this page</p>
      <ul className="mt-3 space-y-2 border-l">
        {toc.map((t) => (
          <li key={t.id}>
            <a
              href={`#${t.id}`}
              aria-current={active === t.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l pl-3 leading-5 transition-colors",
                t.level === 3 && "pl-6",
                active === t.id ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {t.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
