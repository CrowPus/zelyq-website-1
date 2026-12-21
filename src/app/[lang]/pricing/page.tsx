import { ArrowRightIcon, ArrowUpRightIcon, PlusIcon } from "lucide-react";
import type { Metadata, Route } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { PlanGrid } from "@/components/plan-grid";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { alternates, pageLocale } from "@/i18n/server";
import { accountsHref, faqHref, getPlans, getPricingFaq } from "@/lib/plans";

/** Plans and prices come from Zelyq Accounts; the page is rebuilt with fresh ones at most once an hour. */
export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[lang]/pricing">): Promise<Metadata> {
  const { lang, t } = await pageLocale(params);
  return {
    title: t("Pricing"),
    description: t("Start free on the hosted Zelyq, pick a paid plan when you need more, or run the open-source version on your own machines."),
    alternates: alternates(lang, "/pricing"),
  };
}

export default async function PricingPage({ params }: PageProps<"/[lang]/pricing">) {
  const { lang, t } = await pageLocale(params);
  const [plans, faq] = await Promise.all([getPlans(lang), getPricingFaq(lang)]);
  const selfHostHref = "/docs/self-hosting";

  return (
    <>
      <PageHero
        eyebrow={t("Pricing")}
        title={t("Start free. Grow when you do.")}
        body={t(
          "Use the hosted Zelyq on a plan that fits, or run the open-source version on your own machines. You bring your own AI provider either way.",
        )}
      />

      <Section id="plans" label={t("Plans")}>
        {plans ? (
          <>
            <PlanGrid
              lang={lang}
              data={plans}
              signUpHref={accountsHref("/signup", lang)}
              selfHostHref={selfHostHref}
              copy={{
                billing: t("Billing period"),
                monthly: t("Monthly"),
                yearly: t("Yearly"),
                save: t("save up to {percent}"),
                free: t("Free"),
                perMonth: t("a month"),
                perYear: t("a year"),
                noCard: t("No payment details needed"),
                monthlyFromYear: t("{amount} a month, paid once a year"),
                monthOnly: t("Sold by the month only"),
                vatIncluded: t("VAT included"),
                startFree: t("Start free"),
                startWith: t("Start with {plan}"),
                selfHosted: t("Self-hosted"),
                selfHostedNote: t("On your own machines, under AGPL-3.0"),
                selfHostedLines: [
                  t("Every module in the open-source version"),
                  t("You set the limits"),
                  t("Your models, your machines"),
                  t("You run updates and backups"),
                ],
                selfHost: t("Self-host Zelyq"),
                storageMonth: t("More storage: {price} a month for each extra {size}."),
                storageYear: t("More storage: {price} a year for each extra {size}."),
              }}
            />
            <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
              {t(
                "Prices include VAT. Paid plans are bought for a team by its owner and renew until cancelled. AI use is billed by the provider you connect.",
              )}
              {!plans.onSale ? ` ${t("Paid plans cannot be bought yet.")}` : null}
              {plans.onSale && plans.testPayments ? ` ${t("Payments are in test mode: nothing is charged.")}` : null}
            </p>
          </>
        ) : (
          <div className="rounded-md border p-8 sm:p-10">
            <h3 className="text-xl font-semibold">{t("The plans could not be loaded just now.")}</h3>
            <p className="mt-2 max-w-xl text-muted-foreground">
              {t("Prices are only shown when they come straight from Zelyq Accounts. You can see them in your account, or try again in a moment.")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <a href={accountsHref("/signin", lang)}>
                  {t("Open Zelyq Accounts")} <ArrowUpRightIcon />
                </a>
              </Button>
              <Button asChild variant="ghost">
                <Link href={selfHostHref as Route}>{t("Self-host Zelyq")}</Link>
              </Button>
            </div>
          </div>
        )}
      </Section>

      {faq ? (
        <Section id="questions" label={t("Questions about plans")}>
          <div className="divide-y border-y">
            {faq.map((item) => {
              const href = item.link ? faqHref(item.link.url, lang) : null;
              const external = href ? /^(https?:|mailto:)/.test(href) : false;
              return (
                <details key={item.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium outline-none focus-visible:text-primary [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <PlusIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="max-w-3xl pb-6 leading-relaxed text-muted-foreground">
                    {item.a}
                    {href && item.link ? (
                      <>
                        {" "}
                        {external ? (
                          <a href={href} className="text-foreground underline underline-offset-4 hover:text-primary">
                            {item.link.label}
                          </a>
                        ) : (
                          <Link href={href as Route} className="text-foreground underline underline-offset-4 hover:text-primary">
                            {item.link.label}
                          </Link>
                        )}
                      </>
                    ) : null}
                  </p>
                </details>
              );
            })}
          </div>
        </Section>
      ) : null}

      <div className="flex flex-col gap-4 border-t px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
        <div>
          <p className="text-lg font-semibold">{t("Run it yourself")}</p>
          <p className="mt-1 text-muted-foreground">{t("The open-source version, on machines you control.")}</p>
        </div>
        <Link
          href={selfHostHref as Route}
          className="group inline-flex shrink-0 items-center gap-1.5 font-mono text-[13px] text-muted-foreground hover:text-foreground"
        >
          {t("Self-host Zelyq")} <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </>
  );
}
