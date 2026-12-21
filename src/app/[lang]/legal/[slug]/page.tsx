import { ArrowUpRightIcon } from "lucide-react";
import type { Metadata, Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LegalNav } from "@/components/legal-nav";
import { localizePath, locales } from "@/i18n/config";
import { alternates, pageLocale } from "@/i18n/server";
import { getLegal, isLegalSlug, legalDocs, legalLang, officialHref } from "@/lib/legal";

/** Texts change in the admin; the page picks up what Accounts publishes, at most an hour later. */
export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => legalDocs.map((d) => ({ lang, slug: d.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/legal/[slug]">): Promise<Metadata> {
  const { lang, t } = await pageLocale(params);
  const { slug } = await params;
  const doc = legalDocs.find((d) => d.slug === slug);
  if (!doc) return {};
  return { title: t(doc.name), description: t(doc.line), alternates: alternates(lang, `/legal/${slug}`) };
}

export default async function LegalPage({ params }: PageProps<"/[lang]/legal/[slug]">) {
  const { lang, t } = await pageLocale(params);
  const { slug } = await params;
  if (!isLegalSlug(slug)) notFound();
  const text = await getLegal(slug, lang);
  // The build stops rather than publish a legal page without its text; once live, a failed refresh
  // keeps showing the last text that loaded.
  if (!text) throw new Error(`The legal text "${slug}" could not be read from Zelyq Accounts.`);
  const textLang = legalLang(lang);

  return (
    <section className="grid lg:grid-cols-[280px_1fr] lg:divide-x">
      <div className="border-b px-5 py-8 sm:px-10 lg:border-b-0 lg:py-14 lg:pl-14">
        <LegalNav lang={lang} current={slug} />
      </div>
      <div className="px-5 py-10 sm:px-10 lg:py-14 lg:pr-14">
        {textLang !== lang ? (
          <p className="mb-8 rounded-md border px-4 py-3 text-sm text-muted-foreground">
            {t("This text is available in English and German. It is shown in English here.")}{" "}
            <Link href={localizePath("de", `/legal/${slug}`) as Route} hrefLang="de" lang="de" className="text-foreground underline underline-offset-4">
              Auf Deutsch lesen
            </Link>
          </p>
        ) : null}
        <article lang={textLang} className="max-w-3xl">
          <h1 className="text-4xl leading-tight font-semibold sm:text-5xl">{text.title}</h1>
          {text.meta.length ? <p className="mt-4 font-mono text-xs text-muted-foreground">{text.meta.join(" · ")}</p> : null}
          {/* Our own text as Accounts publishes it, cleaned in src/lib/legal.ts: nothing in it runs. */}
          <div className="legal-body mt-10" dangerouslySetInnerHTML={{ __html: text.body }} />
        </article>
        <p className="mt-14 border-t pt-6">
          <a
            href={officialHref(slug, lang)}
            className="inline-flex items-center gap-1.5 font-mono text-[13px] text-muted-foreground hover:text-foreground"
          >
            {t("Earlier versions on Zelyq Accounts")} <ArrowUpRightIcon className="size-3.5" />
          </a>
        </p>
      </div>
    </section>
  );
}
