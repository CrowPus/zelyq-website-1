import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { lhref } from "@/i18n/link";
import { getT } from "@/i18n/translate";
import { cancelHref, legalDocs, withdrawHref } from "@/lib/legal";
import { cn } from "@/lib/utils";

/** Every legal text, then the cancel and withdraw buttons on Zelyq Accounts. */
export function LegalNav({ lang, current }: { lang: Locale; current?: string }) {
  const t = getT(lang);
  const item = "block rounded-md px-3 py-1.5 text-sm hyphens-auto transition-colors";
  return (
    <nav aria-label={t("Legal texts")} className="lg:sticky lg:top-24">
      <ul className="space-y-0.5">
        {legalDocs.map((d) => (
          <li key={d.slug}>
            <Link
              href={lhref(lang, `/legal/${d.slug}`)}
              aria-current={current === d.slug ? "page" : undefined}
              className={cn(item, current === d.slug ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:text-foreground")}
            >
              {t(d.name)}
            </Link>
          </li>
        ))}
      </ul>
      <ul className="mt-4 space-y-0.5 border-t pt-4">
        {[
          { href: cancelHref(lang), label: t("Cancel contracts here") },
          { href: withdrawHref(lang), label: t("Withdraw from contract here") },
        ].map((l) => (
          <li key={l.href}>
            <a href={l.href} className={cn(item, "flex items-center justify-between gap-2 text-muted-foreground hover:text-foreground")}>
              {l.label} <ArrowUpRightIcon className="size-3.5 shrink-0" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
