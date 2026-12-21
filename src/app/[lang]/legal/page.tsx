import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { lhref } from "@/i18n/link";
import { alternates, pageLocale } from "@/i18n/server";
import { cancelHref, legalDocs, withdrawHref } from "@/lib/legal";

export async function generateMetadata({ params }: PageProps<"/[lang]/legal">): Promise<Metadata> {
  const { lang, t } = await pageLocale(params);
  return {
    title: t("Legal"),
    description: t("The legal notice, privacy policy, terms and policies that apply to Zelyq."),
    alternates: alternates(lang, "/legal"),
  };
}

export default async function LegalIndex({ params }: PageProps<"/[lang]/legal">) {
  const { lang, t } = await pageLocale(params);
  const tile = "group flex flex-col gap-1.5 bg-background p-6 transition-colors hover:bg-muted/40 sm:p-7";
  return (
    <>
      <PageHero
        eyebrow={t("Legal")}
        title={t("The notices, terms and policies that apply to Zelyq.")}
        body={t("Published on Zelyq Accounts, in English and German.")}
      />
      <section className="border-t px-5 py-14 sm:px-10 lg:px-14">
        <ul className="grid gap-px overflow-hidden rounded-md border bg-border sm:grid-cols-2">
          {legalDocs.map((d) => (
            <li key={d.slug} className="contents">
              <Link href={lhref(lang, `/legal/${d.slug}`)} className={tile}>
                <span className="flex items-center justify-between gap-4 font-medium">
                  {t(d.name)}
                  <ArrowRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="text-sm text-muted-foreground">{t(d.line)}</span>
              </Link>
            </li>
          ))}
          {[
            { href: cancelHref(lang), name: t("Cancel contracts here"), line: t("Cancel a paid plan, without signing in.") },
            { href: withdrawHref(lang), name: t("Withdraw from contract here"), line: t("Withdraw within 14 days of buying, as a consumer.") },
          ].map((l) => (
            <li key={l.href} className="contents">
              <a href={l.href} className={tile}>
                <span className="flex items-center justify-between gap-4 font-medium">
                  {l.name}
                  <ArrowUpRightIcon className="size-4 text-muted-foreground" />
                </span>
                <span className="text-sm text-muted-foreground">{l.line}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
