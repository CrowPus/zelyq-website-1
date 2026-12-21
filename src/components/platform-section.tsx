import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { featureIcons } from "@/components/feature-icon";
import { Section, SectionIntro } from "@/components/section";
import { featureList } from "@/content/features";
import type { Locale } from "@/i18n/config";
import { lhref } from "@/i18n/link";
import { getT } from "@/i18n/translate";

const onHome = ["apps", "vault", "pipelines", "deployments", "ops", "studio"] as const;

/** The product, one bordered cell per part, in a single grid. */
export function PlatformSection({ lang }: { lang: Locale }) {
  const t = getT(lang);
  const items = onHome.map((s) => featureList.find((f) => f.slug === s)!);
  return (
    <Section id="platform" label={t("Platform")} link={{ href: lhref(lang, "/features"), text: t("All features") }}>
      <SectionIntro title={t("Six parts. One place.")} lead={t("Each part works on its own, and better with the rest.")} />
      <div className="mt-12 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {items.map((f) => {
          const Icon = featureIcons[f.slug];
          return (
            <Link
              key={f.slug}
              href={lhref(lang, `/features/${f.slug}`)}
              className="group flex flex-col bg-background p-7 transition-colors hover:bg-muted"
            >
              <Icon className="size-5 text-muted-foreground transition-colors group-hover:text-primary" strokeWidth={1.75} />
              <h3 className="mt-6 text-lg font-semibold">{t(f.name)}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{t(f.summary)}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-[13px] text-muted-foreground transition-colors group-hover:text-foreground">
                {t("Learn more")} <ArrowRightIcon className="size-3.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
