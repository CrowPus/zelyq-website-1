import { ArrowUpRightIcon } from "lucide-react";
import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { releases } from "@/content/community";
import { localeInfo, type Locale } from "@/i18n/config";
import { alternates, pageLocale } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/changelog">): Promise<Metadata> {
  const { lang, t } = await pageLocale(params);
  return { title: t("Changelog"), description: t("What's new in each Zelyq release."), alternates: alternates(lang, "/changelog") };
}

function formatDate(iso: string, lang: Locale) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(localeInfo[lang].tag, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function ChangelogPage({ params }: PageProps<"/[lang]/changelog">) {
  const { lang, t } = await pageLocale(params);
  return (
    <>
      <PageHero
        eyebrow={t("Changelog")}
        title={t("What's new in Zelyq.")}
        body={t("The highlights of every release. Zelyq is pre-1.0, so read the full notes before you upgrade.")}
      >
        <Button asChild size="lg" variant="outline">
          <a href={siteConfig.links.changelogFile} target="_blank" rel="noreferrer">
            {t("Full changelog")} <ArrowUpRightIcon />
          </a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={siteConfig.links.releasesFeed} target="_blank" rel="noreferrer">
            {t("Releases feed")} <ArrowUpRightIcon />
          </a>
        </Button>
      </PageHero>

      {releases.map((r, i) => (
        <article key={r.version} id={`v${r.version}`} className="grid scroll-mt-20 border-t lg:grid-cols-[260px_1fr] lg:divide-x">
          <header className="px-5 pt-12 sm:px-10 lg:py-14 lg:pl-14">
            <div className="lg:sticky lg:top-24">
              <h2 className="text-3xl font-semibold tracking-[-0.035em]">v{r.version}</h2>
              <time dateTime={r.date} className="mt-2 block font-mono text-xs text-muted-foreground">
                {formatDate(r.date, lang)}
              </time>
              {i === 0 ? <p className="label-mono mt-4 text-primary">{t("Latest")}</p> : null}
              <a
                href={`${siteConfig.links.releases}/tag/v${r.version}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 font-mono text-[13px] text-muted-foreground hover:text-foreground"
              >
                {t("On GitHub")} <ArrowUpRightIcon className="size-3.5" />
              </a>
            </div>
          </header>
          <div className="px-5 pt-6 pb-12 sm:px-10 lg:py-14 lg:pr-14">
            <p className="max-w-2xl text-xl leading-relaxed">{t(r.summary)}</p>
            <ul className="mt-8 divide-y border-y">
              {r.highlights.map((h) => (
                <li key={h.title} className="grid gap-1 py-5 sm:grid-cols-[220px_1fr] sm:gap-6">
                  <h3 className="font-semibold">{t(h.title)}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{t(h.body)}</p>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </>
  );
}
