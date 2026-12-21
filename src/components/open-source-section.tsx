import Link from "next/link";
import { GithubIcon } from "@/components/github-icon";
import { Section, SectionIntro } from "@/components/section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { lhref } from "@/i18n/link";
import { getT } from "@/i18n/translate";

const facts = [
  { title: "Self-hosted", body: "Runs on your laptop or your server. SQLite to start, PostgreSQL when you grow." },
  { title: "No telemetry", body: "Zelyq sends nothing to its maintainers. Your code, keys and prompts stay with you." },
  { title: "AGPL-3.0", body: "Free and open source, with a commercial license for teams that need one." },
] as const;

export function OpenSourceSection({ lang }: { lang: Locale }) {
  const t = getT(lang);
  return (
    <Section id="open-source" label={t("Open source")} link={{ href: siteConfig.links.github, text: "GitHub" }}>
      <SectionIntro
        title={t("Built in the open. Owned by you.")}
        lead={t("Zelyq is early and moving fast. Star the repository, open an issue, or send a pull request.")}
      />
      <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
        {facts.map((f) => (
          <div key={f.title}>
            <h3 className="text-lg font-semibold">{t(f.title)}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{t(f.body)}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap gap-3">
        <Button asChild size="lg">
          <a href={siteConfig.links.github} target="_blank" rel="noreferrer">
            <GithubIcon /> {t("Star on GitHub")}
          </a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href={lhref(lang, "/community")}>{t("Get involved")}</Link>
        </Button>
      </div>
    </Section>
  );
}
