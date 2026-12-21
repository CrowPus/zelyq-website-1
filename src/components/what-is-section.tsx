import Link from "next/link";
import { Section, SectionIntro } from "@/components/section";
import { Button } from "@/components/ui/button";
import { pillars } from "@/content/home";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/translate";

export function WhatIsSection({ lang }: { lang: Locale }) {
  const t = getT(lang);
  return (
    <Section id="what-is-zelyq" label={t("What is Zelyq")} link={{ href: "/docs", text: t("Read the docs") }}>
      <SectionIntro
        title={t("From the first prompt to production, on machines you own.")}
        lead={t(
          "Zelyq replaces the AI app builder, the secrets manager, the CI service and the deploy tool with one self-hosted platform. Use the model you choose. Nothing is sent home.",
        )}
      />
      <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
        {pillars.map((p) => (
          <div key={p.title}>
            <h3 className="text-lg font-semibold">{t(p.title)}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{t(p.body)}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button asChild size="lg">
          <Link href="/docs/installation">{t("Install Zelyq")}</Link>
        </Button>
        <span className="text-sm text-muted-foreground">{t("Linux, macOS and Windows · Node 20.12+ or Docker")}</span>
      </div>
    </Section>
  );
}
