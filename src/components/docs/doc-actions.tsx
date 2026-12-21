"use client";

import { CheckIcon, ChevronDownIcon, CopyIcon, FileTextIcon, MessageCircleIcon } from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/** Copy the page as Markdown, read it as Markdown, or open it in an assistant. */
export function DocActions({ slug, url }: { slug: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const file = `/docs/md/${slug}.md`;
  const ask = encodeURIComponent(`Read ${url} and help me with it.`);

  async function copy() {
    try {
      const text = await (await fetch(file)).text();
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // The browser refused the clipboard: show the text instead, to copy by hand.
      window.open(file, "_blank", "noreferrer");
    }
  }

  return (
    <div className="flex shrink-0 rounded-md border bg-card text-sm">
      <button type="button" onClick={copy} className="flex h-8 items-center gap-2 px-3 text-muted-foreground transition-colors hover:text-foreground">
        {copied ? <CheckIcon aria-hidden="true" className="size-3.5 text-primary" /> : <CopyIcon aria-hidden="true" className="size-3.5" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy page"}</span>
      </button>
      <DropdownMenu>
        <DropdownMenuTrigger aria-label="More ways to use this page" className="flex h-8 w-8 items-center justify-center border-l text-muted-foreground transition-colors hover:text-foreground">
          <ChevronDownIcon aria-hidden="true" className="size-3.5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuItem asChild>
            <a href={file} target="_blank" rel="noreferrer">
              <FileTextIcon /> View as Markdown
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <a href={`https://claude.ai/new?q=${ask}`} target="_blank" rel="noreferrer">
              <MessageCircleIcon /> Ask Claude
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <a href={`https://chatgpt.com/?q=${ask}`} target="_blank" rel="noreferrer">
              <MessageCircleIcon /> Ask ChatGPT
            </a>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
