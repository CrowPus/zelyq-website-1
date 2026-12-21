"use client";

import { ArrowUpIcon, ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/brand-mark";
import { defaultStack, stacks, type StackId } from "@/content/stacks";
import type { Locale } from "@/i18n/config";
import { brandIcons } from "@/lib/brand-icons";
import { signUpStarted } from "@/lib/consent";
import { withSource } from "@/lib/source";
import { MAX_PROMPT, startUrl } from "@/lib/start";
import { cn } from "@/lib/utils";

export type ComposerCopy = {
  label: string;
  stack: string;
  send: string;
  /** What happens after sending, in order: account, model, build. */
  steps: [string, string, string];
  /** "Your idea and stack wait for you." */
  carry: string;
  /** Each stack's line, translated, by id. */
  lines: Record<StackId, string>;
  examples: string[];
};

/**
 * The hero's composer, like the app's own "What will you build today?" box: describe the app, pick
 * its stack, send. Sending creates the visitor's account, and the idea and stack go with them into
 * the app (src/lib/start.ts). Without JavaScript the same form goes through /api/start.
 */
export function StartComposer({ lang, copy }: { lang: Locale; copy: ComposerCopy }) {
  const [text, setText] = useState("");
  const [stack, setStack] = useState<StackId>(defaultStack);
  const formRef = useRef<HTMLFormElement>(null);
  const typed = useTypewriter(copy.examples, text.length === 0);
  const current = stacks.find((s) => s.id === stack) ?? stacks[0];

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (!text.trim()) return;
    signUpStarted();
    window.location.assign(withSource(startUrl({ prompt: text, stack, lang })));
  };

  // Enter sends, Shift+Enter is a new line — except on touch screens, where Enter is a new line.
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    e.preventDefault();
    submit();
  };

  return (
    <form
      ref={formRef}
      action="/api/start"
      method="get"
      onSubmit={submit}
      className="w-full max-w-2xl text-left"
    >
      <input type="hidden" name="lang" value={lang} />
      <div className="group rounded-xl border bg-background/90 shadow-[0_24px_60px_-24px_color-mix(in_oklch,var(--primary)_35%,transparent)] backdrop-blur transition-colors focus-within:border-primary/50">
        <label htmlFor="start-prompt" className="sr-only">
          {copy.label}
        </label>
        <div className="relative">
          <textarea
            id="start-prompt"
            name="prompt"
            required
            rows={3}
            maxLength={MAX_PROMPT}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKeyDown}
            className="block w-full resize-none bg-transparent px-5 pt-4.5 pb-2 text-base leading-relaxed outline-none sm:text-[17px]"
          />
          {/* The typed idea sits behind the empty box; it isn't a real placeholder, so it never gets read as one. */}
          {text ? null : (
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-5 top-4.5 truncate text-base leading-relaxed text-muted-foreground sm:text-[17px]">
              {typed}
              <span className="ml-0.5 inline-block h-[1.1em] w-px translate-y-[3px] bg-muted-foreground/70 motion-safe:animate-pulse" />
            </span>
          )}
        </div>

        <div className="flex items-end gap-3 px-3 pb-3">
          <fieldset className="min-w-0 flex-1">
            <legend className="sr-only">{copy.stack}</legend>
            <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] max-sm:[mask-image:linear-gradient(to_right,black_80%,transparent)] max-sm:pr-6">
              {stacks.map((s) => (
                <label
                  key={s.id}
                  className={cn(
                    "flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[12px] whitespace-nowrap transition-colors",
                    "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/50",
                    stack === s.id ? "border-primary/50 bg-primary/10 text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <input
                    type="radio"
                    name="stack"
                    value={s.id}
                    checked={stack === s.id}
                    onChange={() => setStack(s.id)}
                    className="sr-only"
                  />
                  <span className="flex -space-x-1">
                    {s.icons.map((i) => (brandIcons[i] ? <BrandMark key={i} icon={brandIcons[i]} className="size-3.5" /> : null))}
                  </span>
                  {s.name}
                </label>
              ))}
            </div>
          </fieldset>
          <button
            type="submit"
            aria-label={copy.send}
            disabled={!text.trim()}
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-opacity outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:opacity-40"
          >
            <ArrowUpIcon className="size-4.5" />
          </button>
        </div>
      </div>
      <div className="mt-3 space-y-1 px-1 text-[13px] text-muted-foreground">
        <p className="font-mono text-[12px] text-foreground/70" aria-live="polite">
          {current.name} · {copy.lines[current.id]}
        </p>
        <ol className="flex flex-col gap-1 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-1.5">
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
          <li className="text-muted-foreground/80 sm:ml-2">{copy.carry}</li>
        </ol>
      </div>
    </form>
  );
}

/** Types each example out, holds it, deletes it, moves on. Still (first example) for reduced motion. */
function useTypewriter(examples: string[], active: boolean): string {
  const [shown, setShown] = useState(examples[0] ?? "");
  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
    len = 0;
    timer = window.setTimeout(step, 600);
    return () => window.clearTimeout(timer);
  }, [active, examples]);
  return shown;
}
