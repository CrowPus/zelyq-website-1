"use client";

import { CheckIcon, ChevronDownIcon, LockIcon, MegaphoneIcon, ShieldCheckIcon, XIcon } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  apply,
  asks,
  type Choice,
  loadTracking,
  onOpenRequest,
  openPrivacySettings,
  pageView,
  saveChoice,
  signUpStarted,
  storedChoice,
  tools,
} from "@/lib/consent";
import { ACCOUNTS_URL } from "@/lib/plans";
import { captureArrival, withSource } from "@/lib/source";
import { cn } from "@/lib/utils";

export type PrivacyCopy = {
  close: string;
  noTracking: string;
  noTrackingBody: string;
  rows: [string, string, string];
  gotIt: string;
  cookiePolicy: string;
  privacyPolicy: string;
  closeReject: string;
  yourChoice: string;
  yourChoiceBody: string;
  showDetails: string;
  hideDetails: string;
  necessary: string;
  necessaryBody: string;
  alwaysOn: string;
  marketing: string;
  marketingBody: string;
  acceptAll: string;
  rejectAll: string;
  save: string;
};

type Links = { cookies: string; privacy: string };

/**
 * What the site says about privacy, once it knows which ad tools run (switched on in the admin):
 * with none, the "No tracking here" note; with any, the consent card. There is no outside analytics.
 * Also counts page views and "Start building" for the tools the visitor allowed, and adds where they
 * came from to the sign-up address. Same behaviour as the old site.
 */
export function Privacy({ copy, links }: { copy: PrivacyCopy; links: Links }) {
  const pathname = usePathname();
  const first = useRef(true);
  const [known, setKnown] = useState(false);

  useEffect(() => {
    let gone = false;
    captureArrival();
    void loadTracking().then(() => {
      if (gone) return;
      apply(storedChoice());
      setKnown(true);
    });
    const isSignUp = (a: HTMLAnchorElement | null | undefined): a is HTMLAnchorElement => {
      if (!a?.href.startsWith(ACCOUNTS_URL)) return false;
      return new URL(a.href).pathname === "/signup";
    };
    // "Start building" anywhere on the site: the conversion, and where they came from.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!isSignUp(a)) return;
      a.href = withSource(a.href);
      signUpStarted();
    };
    // Opened in a new tab (middle click, long press) too: the link carries it as soon as it is pressed.
    const onPress = (e: PointerEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (isSignUp(a)) a.href = withSource(a.href);
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerdown", onPress, true);
    return () => {
      gone = true;
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerdown", onPress, true);
    };
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    pageView();
  }, [pathname]);

  if (!known) return null;
  return asks() ? <ConsentCard copy={copy} links={links} /> : <PrivacyNote copy={copy} links={links} />;
}

/** The footer's "Privacy settings": opens the note or the card again. */
export function PrivacySettingsButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" onClick={openPrivacySettings} className={className}>
      {label}
    </button>
  );
}

/* ── Shared frame ─────────────────────────────────────────────────────────────────────── */

type Phase = "hidden" | "open" | "leaving";

function Card({
  phase,
  labelledBy,
  onClose,
  closeLabel,
  children,
}: {
  phase: Phase;
  labelledBy: string;
  onClose: () => void;
  closeLabel: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (phase !== "open") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, onClose]);

  return (
    <section
      role="region"
      aria-labelledby={labelledBy}
      data-state={phase}
      className={cn(
        "fixed inset-x-3 bottom-3 z-50 overflow-hidden rounded-lg border bg-background/95 p-5 shadow-[0_18px_50px_-12px_rgb(0_0_0/0.45)] backdrop-blur-md sm:right-auto sm:bottom-5 sm:left-5 sm:w-[370px]",
        "motion-safe:transition-[opacity,translate] motion-safe:duration-300 motion-safe:ease-out",
        phase === "open" ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
        "motion-safe:starting:translate-y-3 motion-safe:starting:opacity-0",
      )}
    >
      {/* A thin line of light along the top edge, the brand colour. */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
      <button
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="absolute top-3 right-3 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <XIcon className="size-4" />
      </button>
      {children}
    </section>
  );
}

function Head({ id, title }: { id: string; title: string }) {
  return (
    <div className="flex items-center gap-2.5 pr-8">
      <span className="flex size-8 items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-primary">
        <ShieldCheckIcon className="size-4" />
      </span>
      <h2 id={id} className="text-[15px] font-semibold">
        {title}
      </h2>
    </div>
  );
}

function useAppear(delay: number, startOpen: () => boolean) {
  const [phase, setPhase] = useState<Phase>("hidden");
  useEffect(() => {
    if (!startOpen()) return;
    // After the first view has settled, so it never competes with the page arriving.
    const timer = window.setTimeout(() => setPhase("open"), delay);
    return () => window.clearTimeout(timer);
  }, [delay, startOpen]);
  const leave = (then?: () => void) => {
    setPhase("leaving");
    window.setTimeout(() => {
      setPhase("hidden");
      then?.();
    }, 300);
  };
  return { phase, setPhase, leave };
}

/* ── No tools switched on: nothing to accept ─────────────────────────────────────────── */

const NOTE_KEY = "zelyq.privacy-note";
const noteSeen = () => {
  try {
    return localStorage.getItem(NOTE_KEY) === "1";
  } catch {
    return false;
  }
};
const notSeen = () => !noteSeen();

/**
 * Not a consent banner: while no tool that needs a yes is switched on (admin → Zelyq → Website),
 * this site sets no advertising or analytics cookies, so there is nothing to consent to (Cookie
 * policy, § 25 (2) TDDDG). The note says so once, as a short live check that ticks each kind to
 * zero, and again from the footer (Privacy settings). Closing it is remembered on this device.
 */
function PrivacyNote({ copy, links }: { copy: PrivacyCopy; links: Links }) {
  const { phase, setPhase, leave } = useAppear(1400, notSeen);
  useEffect(() => onOpenRequest(() => setPhase("open")), [setPhase]);

  const close = () => {
    try {
      localStorage.setItem(NOTE_KEY, "1");
    } catch {
      // Storage blocked: the note may show again next visit, never twice in one.
    }
    leave();
  };

  if (phase === "hidden") return null;
  return (
    <Card phase={phase} labelledBy="privacy-note-title" onClose={close} closeLabel={copy.close}>
      <Head id="privacy-note-title" title={copy.noTracking} />
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy.noTrackingBody}</p>
      <ul className="mt-4 divide-y rounded-md border text-sm">
        {copy.rows.map((row, i) => (
          <li key={row} className="flex items-center justify-between gap-3 px-3 py-2.5">
            <span>{row}</span>
            <span
              className="flex items-center gap-1.5 font-mono text-[13px] text-emerald-500 motion-safe:animate-[privacy-tick_.45s_ease-out_both]"
              style={{ animationDelay: `${450 + i * 220}ms` }}
            >
              0 <CheckIcon className="size-3.5" strokeWidth={3} />
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-3">
        <Button size="sm" onClick={close}>
          {copy.gotIt}
        </Button>
        <Link href={links.cookies as Route} onClick={close} className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
          {copy.cookiePolicy}
        </Link>
      </div>
    </Card>
  );
}

/* ── Tools switched on: ask, with no as easy as yes ──────────────────────────────────── */

const noChoiceYet = () => !storedChoice();

function ConsentCard({ copy, links }: { copy: PrivacyCopy; links: Links }) {
  const { phase, setPhase, leave } = useAppear(900, noChoiceYet);
  const [details, setDetails] = useState(false);
  const [choice, setChoice] = useState<Choice>(() => storedChoice() ?? { marketing: false });

  useEffect(
    () =>
      onOpenRequest(() => {
        setChoice(storedChoice() ?? { marketing: false });
        setDetails(true);
        setPhase("open");
      }),
    [setPhase],
  );

  const decide = (next: Choice) => {
    setChoice(next);
    leave(() => saveChoice(next));
  };
  const none = { marketing: false };

  if (phase === "hidden") return null;
  return (
    <Card phase={phase} labelledBy="consent-title" onClose={() => decide(none)} closeLabel={copy.closeReject}>
      <Head id="consent-title" title={copy.yourChoice} />
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy.yourChoiceBody}</p>

      <button
        type="button"
        aria-expanded={details}
        onClick={() => setDetails(!details)}
        className="mt-3 inline-flex items-center gap-1 text-sm text-foreground/85 hover:text-foreground"
      >
        {details ? copy.hideDetails : copy.showDetails}
        <ChevronDownIcon className={cn("size-4 transition-transform", details && "rotate-180")} />
      </button>

      {details ? (
        <ul className="mt-3 divide-y rounded-md border text-sm">
          <li className="flex items-start gap-3 px-3 py-3">
            <LockIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0 flex-1">
              <strong className="font-medium">{copy.necessary}</strong>
              <p className="mt-0.5 text-[13px] text-muted-foreground">{copy.necessaryBody}</p>
            </div>
            <span className="shrink-0 font-mono text-[11px] text-muted-foreground">{copy.alwaysOn}</span>
          </li>
          <li className="px-3 py-3">
            <div className="flex items-start gap-3">
              <MegaphoneIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <strong id="consent-marketing" className="font-medium">
                  {copy.marketing}
                </strong>
                <p className="mt-0.5 text-[13px] text-muted-foreground">{copy.marketingBody}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={choice.marketing}
                aria-labelledby="consent-marketing"
                onClick={() => setChoice({ marketing: !choice.marketing })}
                className={cn(
                  "relative h-5 w-9 shrink-0 rounded-full border transition-colors",
                  choice.marketing ? "border-primary bg-primary" : "bg-muted",
                )}
              >
                <span
                  className={cn(
                    "absolute top-1/2 left-0.5 size-3.5 -translate-y-1/2 rounded-full bg-background shadow transition-transform",
                    choice.marketing && "translate-x-4",
                  )}
                />
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5 pl-7">
              {tools().map((tool) => (
                <span key={tool.id} title={tool.company} className="rounded border px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                  {tool.name}
                </span>
              ))}
            </div>
          </li>
        </ul>
      ) : null}

      {/* Saying no is exactly as easy as saying yes: two equal buttons. */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button size="sm" onClick={() => decide({ marketing: true })}>
          {copy.acceptAll}
        </Button>
        <Button size="sm" onClick={() => decide(none)}>
          {copy.rejectAll}
        </Button>
      </div>
      {details ? (
        <Button size="sm" variant="outline" className="mt-2 w-full" onClick={() => decide(choice)}>
          {copy.save}
        </Button>
      ) : null}
      <p className="mt-3 text-xs text-muted-foreground">
        <Link href={links.cookies as Route} className="hover:text-foreground hover:underline">
          {copy.cookiePolicy}
        </Link>
        {" · "}
        <Link href={links.privacy as Route} className="hover:text-foreground hover:underline">
          {copy.privacyPolicy}
        </Link>
      </p>
    </Card>
  );
}
