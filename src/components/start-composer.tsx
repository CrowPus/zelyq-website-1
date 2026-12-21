"use client";

import { ArrowUpIcon, ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/brand-mark";
import { stacks, type StackId } from "@/content/stacks";
import { brandIcons } from "@/lib/brand-icons";

export type ComposerCopy = {
  /** The link's name for screen readers: what pressing it does. */
  label: string;
  /** What happens after pressing, in order: account, model, build. */
  steps: [string, string, string];
  /** Each stack's line, translated, by id (shown on hover). */
  lines: Record<StackId, string>;
  examples: string[];
};

/**
 * The hero's composer, drawn like the app's "What will you build today?" box — but it is one link:
 * clicking into it to write takes the visitor to sign-up, and from there into the app, where the
 * real box is. Nothing typed here is carried over, so there is nothing to lose on the way.
 * "Start building" on it is counted like every other sign-up link (src/components/privacy.tsx).
 */
export function StartComposer({ href, copy }: { href: string; copy: ComposerCopy }) {
  const typed = useTypewriter(copy.examples);
  return (
    <div className="w-full max-w-2xl text-left">
      <a
        href={href}
        aria-label={copy.label}
        className="group block cursor-text rounded-xl border bg-background/90 shadow-[0_24px_60px_-24px_color-mix(in_oklch,var(--primary)_35%,transparent)] backdrop-blur transition-colors outline-none hover:border-primary/40 focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        <span aria-hidden="true" className="block h-[5.5rem] px-5 pt-4.5 text-base leading-relaxed text-muted-foreground sm:text-[17px]">
          {typed}
          <span className="ml-0.5 inline-block h-[1.1em] w-px translate-y-[3px] bg-muted-foreground/70 motion-safe:animate-pulse" />
        </span>
        <span aria-hidden="true" className="flex items-end gap-3 px-3 pb-3">
          <span className="-mx-1 flex min-w-0 flex-1 gap-1.5 overflow-hidden px-1 max-sm:[mask-image:linear-gradient(to_right,black_80%,transparent)]">
            {stacks.map((s) => (
              <span
                key={s.id}
                title={`${s.name} · ${copy.lines[s.id]}`}
                className="flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[12px] whitespace-nowrap text-muted-foreground transition-colors group-hover:text-foreground/80"
              >
                <span className="flex -space-x-1">
                  {s.icons.map((i) => (brandIcons[i] ? <BrandMark key={i} icon={brandIcons[i]} className="size-3.5" /> : null))}
                </span>
                {s.name}
              </span>
            ))}
          </span>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-transform group-hover:-translate-y-0.5">
            <ArrowUpIcon className="size-4.5" />
          </span>
        </span>
      </a>
      <ol className="mt-3 flex flex-col gap-1 px-1 text-[13px] text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-1.5">
        {copy.steps.map((step, i) => (
          <li key={step} className="flex items-center gap-1.5">
            {i ? <ChevronRightIcon aria-hidden="true" className="hidden size-3 text-muted-foreground/60 sm:block" /> : null}
            <span className="flex size-4 items-center justify-center rounded-full border font-mono text-[10px] leading-none">{i + 1}</span>
            {i === 1 ? (
              <Link href="/docs/models" className="underline decoration-border underline-offset-4 hover:text-foreground">
                {step}
              </Link>
            ) : (
              <span>{step}</span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Types each example out, holds it, deletes it, moves on. Still (first example) for reduced motion. */
function useTypewriter(examples: string[]): string {
  const [shown, setShown] = useState(examples[0] ?? "");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let len = 0;
    let deleting = false;
    let timer = 0;
    const step = () => {
      const full = examples[i % examples.length] ?? "";
      if (!deleting && len < full.length) {
        len += 1;
        timer = window.setTimeout(step, 38 + Math.random() * 40);
      } else if (!deleting) {
        deleting = true;
        timer = window.setTimeout(step, 1900);
      } else if (len > 0) {
        len -= 1;
        timer = window.setTimeout(step, 16);
      } else {
        deleting = false;
        i += 1;
        timer = window.setTimeout(step, 350);
      }
      setShown(full.slice(0, len));
    };
    timer = window.setTimeout(step, 600);
    return () => window.clearTimeout(timer);
  }, [examples]);
  return shown;
}
