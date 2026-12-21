"use client";

import { CornerDownLeftIcon, FileTextIcon, HashIcon, SearchIcon } from "lucide-react";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { docHref } from "@/content/docs-nav";
import { type SearchEntry, searchDocs } from "@/lib/docs/search";
import { cn } from "@/lib/utils";

const OPEN = "zelyq-docs-search";
let index: Promise<SearchEntry[]> | undefined;
const loadIndex = () =>
  (index ??= fetch("/docs/search.json")
    .then((r) => (r.ok ? (r.json() as Promise<SearchEntry[]>) : Promise.reject(new Error(String(r.status)))))
    .catch((e: unknown) => {
      index = undefined;
      throw e;
    }));

/** The search field's look; pressing it (or Ctrl K / ⌘ K anywhere in the docs) opens the search. */
export function DocsSearchButton({ large = false }: { large?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN))}
      className={cn(
        "flex items-center gap-2 rounded-md border bg-card text-left text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground",
        large ? "h-12 w-full max-w-xl px-4 text-base" : "h-8 shrink-0 px-2.5 whitespace-nowrap sm:w-56",
      )}
    >
      <SearchIcon aria-hidden="true" className="size-4 shrink-0" />
      <span className={cn("flex-1", !large && "max-sm:sr-only")}>Search the docs</span>
      <kbd className="rounded-sm border bg-muted px-1.5 py-0.5 font-mono text-[11px] max-sm:hidden">Ctrl K</kbd>
    </button>
  );
}

/** The search itself, once per page. The index is fetched the first time it opens and searched in the browser. */
export function DocsSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState(0);
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const hits = useMemo(() => (entries ? searchDocs(entries, query) : []), [entries, query]);

  useEffect(() => {
    const show = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener(OPEN, show);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN, show);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open || entries) return;
    let on = true;
    loadIndex().then(
      (e) => on && (setEntries(e), setFailed(false)),
      () => on && setFailed(true),
    );
    return () => {
      on = false;
    };
  }, [open, entries]);

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [picked]);

  const go = (i: number) => {
    const hit = hits[i];
    if (!hit) return;
    setOpen(false);
    router.push(`${docHref(hit.slug)}${hit.id ? `#${hit.id}` : ""}` as Route);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent showCloseButton={false} className="top-[12vh] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-2xl">
        <DialogTitle className="sr-only">Search the docs</DialogTitle>
        <DialogDescription className="sr-only">Type to search. Use the arrow keys to choose and Enter to open.</DialogDescription>
        <div className="flex items-center gap-3 border-b px-4">
          <SearchIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <input
            role="combobox"
            aria-expanded={hits.length > 0}
            aria-controls="docs-search-results"
            aria-activedescendant={hits.length ? `docs-hit-${picked}` : undefined}
            aria-label="Search the docs"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPicked(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setPicked((n) => Math.min(n + 1, hits.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setPicked((n) => Math.max(n - 1, 0));
              } else if (e.key === "Enter") {
                e.preventDefault();
                go(picked);
              }
            }}
            placeholder="Search the docs"
            className="h-14 flex-1 bg-transparent text-base outline-none"
          />
          <kbd className="rounded-sm border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">Esc</kbd>
        </div>
        <ul id="docs-search-results" ref={list} role="listbox" aria-label="Results" className="max-h-[56vh] overflow-y-auto p-2 empty:hidden">
          {hits.map((h, i) => (
            // biome-ignore lint: keyboard use is on the field above (combobox pattern)
            <li
              key={`${h.slug}#${h.id}`}
              id={`docs-hit-${i}`}
              role="option"
              aria-selected={i === picked}
              onMouseMove={() => setPicked(i)}
              onClick={() => go(i)}
              className="flex cursor-pointer items-start gap-3 rounded-md px-3 py-2.5 aria-selected:bg-accent"
            >
              {h.id ? <HashIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground" /> : <FileTextIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground" />}
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-muted-foreground">
                  {h.section}
                  {h.id ? ` / ${h.page}` : ""}
                </span>
                <span className="block truncate text-sm font-medium">{h.id ? h.heading : h.page}</span>
                <span className="block truncate text-sm text-muted-foreground">{h.excerpt}</span>
              </span>
              {i === picked ? <CornerDownLeftIcon aria-hidden="true" className="mt-3 size-4 shrink-0 text-muted-foreground" /> : null}
            </li>
          ))}
        </ul>
        {hits.length ? null : (
          <p role="status" className="px-6 py-10 text-center text-sm text-muted-foreground">
            {failed
              ? "The search could not be loaded. Check your connection and open it again."
              : query.trim() && entries
                ? `Nothing found for “${query.trim()}”. Try fewer or other words.`
                : "Search every page: a step, a setting, an error message."}
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
