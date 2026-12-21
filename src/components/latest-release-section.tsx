import { Section } from "@/components/section";
import { releases } from "@/content/community";
import { localeInfo, type Locale } from "@/i18n/config";
import { lhref } from "@/i18n/link";
import { getT } from "@/i18n/translate";

/** The newest release: version, date, one line, and its first highlights in cells. */
export function LatestReleaseSection({ lang }: { lang: Locale }) {
  const t = getT(lang);
  const latest = releases[0];
  if (!latest) return null;
  const date = new Date(`${latest.date}T00:00:00Z`).toLocaleDateString(localeInfo[lang].tag, {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <Section id="latest" label={t("Latest release")} link={{ href: lhref(lang, "/changelog"), text: t("Changelog") }}>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <p className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">v{latest.version}</p>
        <time dateTime={latest.date} className="font-mono text-sm text-muted-foreground">
          {date}
        </time>
      </div>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{t(latest.summary)}</p>
      <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-3">
        {latest.highlights.slice(0, 3).map((h) => (
          <li key={h.title} className="bg-background p-6">
            <h3 className="font-semibold">{t(h.title)}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(h.body)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
