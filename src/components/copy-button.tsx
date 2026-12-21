"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** Copies `text` to the clipboard and shows a tick for a moment. */
export function CopyButton({ text, label = "Copy to clipboard", className }: { text: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `✓ ${label}` : label}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-md text-terminal-foreground/60 transition-colors hover:bg-white/10 hover:text-terminal-foreground",
        className,
      )}
    >
      {copied ? <CheckIcon className="size-4 text-primary" /> : <CopyIcon className="size-4" />}
    </button>
  );
}
