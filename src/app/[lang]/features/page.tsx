import type { Metadata } from "next";
import { FeatureVisual } from "@/components/feature-visual";
import { PageHero } from "@/components/page-hero";
import { Section, SectionIntro } from "@/components/section";
import { featureList } from "@/content/features";
import { lhref } from "@/i18n/link";
import { alternates, pageLocale } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/features">): Promise<Metadata> {
  const { lang, t } = await pageLocale(params);
  return {
    title: t("Features"),
    description: t(
      "Apps, Vault, Pipelines, Deployments, Ops, Studio and Teams: everything Zelyq gives you to build, secure and ship apps on your own machines.",
    ),
    alternates: alternates(lang, "/features"),
  };
}

export default async function FeaturesPage({ params }: PageProps<"/[lang]/features">) {
  const { lang, t } = await pageLocale(params);
  return (
    <>
      <PageHero
        eyebrow={t("Features")}
        title={t("Everything between an idea and production.")}
        body={t(
          "The agent builds it, Vault keeps its secrets, Pipelines test it, Deployments ship it and Ops keeps it running — with Studio and Teams around them.",
        )}
      />
      {featureList.map((f) => (
        <Section
          key={f.slug}
          id={f.slug}
          label={t(f.name)}
          link={{ href: lhref(lang, `/features/${f.slug}`), text: t("More about {name}", { name: t(f.name) }) }}
        >
          <SectionIntro title={t(f.headline)} lead={t(f.intro)} />
          <div className={f.screenshot ? "mt-12" : "mt-12 max-w-3xl"}>
            <FeatureVisual feature={f} t={t} />
          </div>
        </Section>
      ))}
    </>
  );
}
