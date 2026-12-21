import type { Metadata } from "next";
import { GetStartedSection } from "@/components/get-started-section";
import { HeroSection } from "@/components/hero-section";
import { IntegrationsSection } from "@/components/integrations-section";
import { LatestReleaseSection } from "@/components/latest-release-section";
import { ModelsSection } from "@/components/models-section";
import { OpenSourceSection } from "@/components/open-source-section";
import { PlatformSection } from "@/components/platform-section";
import { WhatIsSection } from "@/components/what-is-section";
import { siteConfig } from "@/config/site";
import { alternates, pageLocale } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang, t } = await pageLocale(params);
  return {
    title: { absolute: `Zelyq — ${t(siteConfig.tagline)}` },
    description: t(siteConfig.description),
    alternates: alternates(lang, "/"),
  };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await pageLocale(params);
  return (
    <>
      <HeroSection lang={lang} />
      <WhatIsSection lang={lang} />
      <PlatformSection lang={lang} />
      <GetStartedSection lang={lang} />
      <IntegrationsSection lang={lang} />
      <ModelsSection lang={lang} />
      <LatestReleaseSection lang={lang} />
      <OpenSourceSection lang={lang} />
    </>
  );
}
