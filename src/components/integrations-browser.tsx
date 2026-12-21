"use client";

import { SearchIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { IntegrationTile } from "@/components/integration-tile";
import { filterIntegrations, type Integration, type IntegrationCategory } from "@/content/integrations";
import { cn } from "@/lib/utils";

type Copy = { search: string; all: string; filter: string; empty: string };

/**
 * Search and filter every integration, like Team settings → Integrations in the product.
 * The list and the labels arrive already translated.
 */
export function IntegrationsBrowser({
  items,
  categories,
  copy,
}: {
  items: Integration[];
  categories: { value: IntegrationCategory; label: string }[];
  copy: Copy;
}) {
  const [category, setCategory] = useState<IntegrationCategory | "All">("All");
  const [query, setQuery] = useState("");
  const shown = useMemo(() => filterIntegrations(items, category, query), [items, category, query]);
  const options = [{ value: "All" as const, label: copy.all }, ...categories];

  return (
    <div className="overflow-hidden rounded-lg border">
      <div className="flex flex-col gap-4 border-b p-4 sm:p-5">
        <label className="relative block max-w-sm">
          <span className="sr-only">{copy.search}</span>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.search}
            className="h-9 w-full rounded-md border bg-background pr-3 pl-9 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          />
        </label>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={copy.filter}>
          {options.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setCategory(c.value)}
              aria-pressed={category === c.value}
              className={cn(
                "rounded-md border px-2.5 py-1 font-mono text-xs transition-colors",
                category === c.value
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="p-10 text-center text-muted-foreground">{copy.empty.replace("{query}", query)}</p>
      ) : (
        <ul className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {shown.map((i) => (
            <li key={i.slug} className="flex flex-col bg-background p-6">
              <div className="flex items-center gap-3">
                <IntegrationTile integration={i} className="size-10" />
                <div>
                  <h3 className="font-semibold">{i.name}</h3>
                  <p className="font-mono text-[11px] text-muted-foreground">{i.categoryLabel ?? i.category}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{i.description}</p>
            </li>
          ))}
          {/* Keep the grid's hairlines even when the last row is short. */}
          {Array.from({ length: (3 - (shown.length % 3)) % 3 }).map((_, k) => (
            <li key={`pad-${k}`} aria-hidden="true" className="hidden bg-background lg:block" />
          ))}
        </ul>
      )}
    </div>
  );
}
