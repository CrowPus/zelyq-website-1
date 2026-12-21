"use client";

import { CheckIcon } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { formatMoney, yearlySaving, type Plans } from "@/lib/plans";
import { cn } from "@/lib/utils";

export type PlanGridCopy = {
  billing: string;
  monthly: string;
  yearly: string;
  /** "save up to {percent}" */
  save: string;
  free: string;
  perMonth: string;
  perYear: string;
  noCard: string;
  /** "{amount} a month, paid once a year" */
  monthlyFromYear: string;
  monthOnly: string;
  vatIncluded: string;
  startFree: string;
  /** "Start with {plan}" */
  startWith: string;
  selfHosted: string;
  selfHostedNote: string;
  selfHostedLines: string[];
  selfHost: string;
  /** "More storage: {price} a month for each extra {size}." */
  storageMonth: string;
  /** "More storage: {price} a year for each extra {size}." */
  storageYear: string;
};

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (m, k: string) => vars[k] ?? m);

/** The hosted plans as Accounts sends them, then the self-hosted option, with a monthly / yearly switch. */
export function PlanGrid({
  lang,
  data,
  copy,
  signUpHref,
  selfHostHref,
}: {
  lang: Locale;
  data: Plans;
  copy: PlanGridCopy;
  signUpHref: string;
  selfHostHref: string;
}) {
  const [yearly, setYearly] = useState(false);
  const hasYear = data.plans.some((p) => p.year);
  const saving = yearlySaving(data.plans);
  const money = (m: Parameters<typeof formatMoney>[0]) => formatMoney(m, lang);
  const percent = new Intl.NumberFormat(lang === "en" ? "en" : lang, { style: "percent" }).format(saving / 100);
  const storage = data.extraStorage;
  // A free option reads "€0" in the same currency as the paid plans, so every card lines up; "Free" if none has a price.
  const currency = data.plans.find((p) => p.month)?.month?.currency;
  const zero = currency ? money({ amount: 0, currency }) : copy.free;

  return (
    <div>
      {hasYear ? (
        <div role="group" aria-label={copy.billing} className="mb-8 inline-flex rounded-md border p-1 font-mono text-[13px]">
          {[
            { on: !yearly, label: copy.monthly, set: false },
            { on: yearly, label: copy.yearly, set: true, extra: saving > 0 ? fill(copy.save, { percent }) : null },
          ].map((o) => (
            <button
              key={o.label}
              type="button"
              aria-pressed={o.on}
              onClick={() => setYearly(o.set)}
              className={cn(
                "inline-flex items-center gap-2 rounded-[0.3rem] px-3 py-1.5 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                o.on ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {o.label}
              {o.extra ? <span className="text-primary">{o.extra}</span> : null}
            </button>
          ))}
        </div>
      ) : null}

      <ul
        className={cn(
          "grid gap-px overflow-hidden rounded-md border bg-border sm:grid-cols-2",
          data.plans.length + 1 >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        )}
      >
        {data.plans.map((plan) => {
          const price = yearly ? (plan.year ?? plan.month) : plan.month;
          const perYear = yearly && !!plan.year;
          const note = plan.free
            ? copy.noCard
            : perYear && plan.year
              ? fill(copy.monthlyFromYear, { amount: money({ ...plan.year, amount: Math.round(plan.year.amount / 12) }) })
              : yearly
                ? copy.monthOnly
                : copy.vatIncluded;
          return (
            <li key={plan.id} className="flex flex-col bg-background p-6 sm:p-7">
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-5 flex min-h-12 items-baseline gap-2">
                {plan.free ? (
                  <span className="text-4xl font-semibold tracking-tight tabular-nums">{zero}</span>
                ) : price ? (
                  <>
                    <span className="text-4xl font-semibold tracking-tight tabular-nums">{money(price)}</span>
                    <span className="text-sm text-muted-foreground">{perYear ? copy.perYear : copy.perMonth}</span>
                  </>
                ) : (
                  <span className="text-2xl font-semibold">{plan.label}</span>
                )}
              </p>
              <p className="mt-1 min-h-10 text-sm text-muted-foreground">{note}</p>
              <Button asChild className="mt-6 w-full" variant={plan.free ? "default" : "outline"}>
                <a href={signUpHref}>{plan.free ? copy.startFree : fill(copy.startWith, { plan: plan.name })}</a>
              </Button>
              <dl className="mt-7 divide-y border-t text-sm">
                {plan.limits.map((l) => (
                  <div key={l.key} className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-muted-foreground">{l.name}</dt>
                    <dd className="font-mono text-[13px] tabular-nums">{l.value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          );
        })}

        <li className="flex flex-col bg-background p-6 sm:p-7">
          <h3 className="text-lg font-semibold">{copy.selfHosted}</h3>
          <p className="mt-5 flex min-h-12 items-baseline">
            <span className="text-4xl font-semibold tracking-tight tabular-nums">{zero}</span>
          </p>
          <p className="mt-1 min-h-10 text-sm text-muted-foreground">{copy.selfHostedNote}</p>
          <Button asChild variant="outline" className="mt-6 w-full">
            <Link href={selfHostHref as Route}>{copy.selfHost}</Link>
          </Button>
          <ul className="mt-7 divide-y border-t text-sm">
            {copy.selfHostedLines.map((line) => (
              <li key={line} className="flex items-start gap-2.5 py-2.5">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                {line}
              </li>
            ))}
          </ul>
        </li>
      </ul>

      {storage ? (
        <p className="mt-6 text-sm text-muted-foreground">
          {yearly && storage.year
            ? fill(copy.storageYear, { price: money(storage.year), size: storage.size })
            : fill(copy.storageMonth, { price: money(storage.month), size: storage.size })}
        </p>
      ) : null}
    </div>
  );
}
