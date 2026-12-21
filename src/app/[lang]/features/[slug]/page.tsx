import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FeatureVisual } from "@/components/feature-visual";
import { GithubIcon } from "@/components/github-icon";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { featureList, getFeature, neighbours } from "@/content/features";
import { locales } from "@/i18n/config";
import { lhref } from "@/i18n/link";
import { alternates, pageLocale } from "@/i18n/server";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => featureList.map((f) => ({ lang, slug: f.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/features/[slug]">): Promise<Metadata> {
  const { lang, t } = await pageLocale(params);
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) return {};
  return { title: t(f.name), description: t(f.intro), alternates: alternates(lang, `/features/${f.slug}`) };
}

export default async function FeaturePage({ params }: PageProps<"/[lang]/features/[slug]">) {
  const { lang, t } = await pageLocale(params);
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) notFound();
  const { prev, next } = neighbours(f.slug);

  return (
    <>
      <PageHero eyebrow={t(f.name)} title={t(f.headline)} body={t(f.intro)}>
        <Button asChild size="lg">
          <a href={siteConfig.links.signUp}>{t("Start building")}</a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={siteConfig.links.github} target="_blank" rel="noreferrer">
            <GithubIcon /> {t("View source")}
          </a>
        </Button>
      </PageHero>

      <div className="px-5 pb-16 sm:px-10 lg:px-14">
        <div className={f.screenshot ? "" : "max-w-3xl"}>
          <FeatureVisual feature={f} t={t} priority />
        </div>
      </div>

      <Section label={t("What you get")}>
        <div className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {f.capabilities.map((c) => (
            <div key={c.title} className="bg-background p-7">
              <h3 className="font-semibold">{t(c.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(c.body)}</p>
            </div>
          ))}
        </div>
      </Section>

      {f.faq.length > 0 ? (
        <Section label={t("Questions")} link={{ href: "/docs", text: t("Read the docs") }}>
          <Accordion type="single" collapsible className="max-w-3xl border-t" defaultValue={f.faq[0]?.q}>
            {f.faq.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="py-5 text-base">{t(item.q)}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">{t(item.a)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Section>
      ) : null}

      <nav aria-label={t("More features")} className="grid border-t sm:grid-cols-2 sm:divide-x">
        <Link href={lhref(lang, `/features/${prev.slug}`)} className="group px-5 py-8 transition-colors hover:bg-muted sm:px-10 lg:px-14">
          <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <ArrowLeftIcon className="size-3.5" /> {t("Previous")}
          </span>
          <span className="mt-2 block text-xl font-semibold">{t(prev.name)}</span>
          <span className="mt-1 block text-sm text-muted-foreground">{t(prev.summary)}</span>
        </Link>
        <Link
          href={lhref(lang, `/features/${next.slug}`)}
          className="group border-t px-5 py-8 text-right transition-colors hover:bg-muted sm:border-t-0 sm:px-10 lg:px-14"
        >
          <span className="flex items-center justify-end gap-1.5 font-mono text-xs text-muted-foreground">
            {t("Next")} <ArrowRightIcon className="size-3.5" />
          </span>
          <span className="mt-2 block text-xl font-semibold">{t(next.name)}</span>
          <span className="mt-1 block text-sm text-muted-foreground">{t(next.summary)}</span>
        </Link>
      </nav>
    </>
  );
}
