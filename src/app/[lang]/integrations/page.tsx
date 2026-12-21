import { BotIcon } from "lucide-react";
import type { Metadata } from "next";
import { BrandMark } from "@/components/brand-mark";
import { IntegrationsBrowser } from "@/components/integrations-browser";
import { PageHero } from "@/components/page-hero";
import { Section, SectionIntro } from "@/components/section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { agentClients, integrationCategories, integrationSafety, integrations } from "@/content/integrations";
import { alternates, pageLocale } from "@/i18n/server";
import { brandIcons } from "@/lib/brand-icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/integrations">): Promise<Metadata> {
  const { lang, t } = await pageLocale(params);
  return {
    title: t("Integrations"),
    description: t(
      "Connect GitHub, GitLab, Supabase, Stripe, Vercel, Cloudflare, Linear, Slack and more once — Zelyq's agents and Ops work with them, and tokens never leave Zelyq.",
    ),
    alternates: alternates(lang, "/integrations"),
  };
}

const agentRules = [
  { title: "Permissions, one by one", body: "Off, Allowed or Needs approval — for code, commands, pushes, pipelines, deploys and Studio." },
  { title: "A person approves what matters", body: "Pushes, pipeline runs and deployment changes wait in the Inbox." },
  { title: "Safe to undo", body: "An undo point is taken before an agent changes an app. Secret values are never shown." },
];

export default async function IntegrationsPage({ params }: PageProps<"/[lang]/integrations">) {
  const { t } = await pageLocale(params);
  const items = integrations.map((i) => ({ ...i, description: t(i.description), categoryLabel: t(i.category) }));
  const categories = integrationCategories.map((c) => ({ value: c, label: t(c) }));

  return (
    <>
      <PageHero
        eyebrow={t("Integrations")}
        title={t("Works with the tools you already use.")}
        body={t("Connect {count} services once for your team. The build agent and Ops work with them through Zelyq, and keys never leave it.", {
          count: integrations.length,
        })}
      >
        <Button asChild size="lg">
          <a href={siteConfig.links.signUp}>{t("Start building")}</a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href="https://github.com/CrowPus/Zelyq/blob/main/docs/connectors.md" target="_blank" rel="noreferrer">
            {t("How connections work")}
          </a>
        </Button>
      </PageHero>

      <Section id="all" label={`${t("All integrations")} · ${integrations.length}`}>
        <IntegrationsBrowser
          items={items}
          categories={categories}
          copy={{
            search: t("Search integrations"),
            all: t("All"),
            filter: t("Filter by category"),
            empty: t("No integration matches “{query}”. Try another name or category."),
          }}
        />
      </Section>

      <Section
        id="agents"
        label={t("Bring your own agent")}
        link={{ href: "https://github.com/CrowPus/Zelyq/blob/main/docs/agents.md", text: t("Agents docs") }}
      >
        <SectionIntro
          title={t("Your AI tool, working inside Zelyq.")}
          lead={t(
            "Let the coding agent you already pay for work in Zelyq with its own model, limited to the apps, pipelines and environments you choose.",
          )}
        />
        <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-3 lg:grid-cols-6">
          {agentClients.map((a) => {
            const icon = a.icon ? brandIcons[a.icon] : undefined;
            return (
              <li key={a.name} className="flex flex-col items-center justify-center gap-3 bg-background px-4 py-7 text-center text-foreground/80">
                {icon ? <BrandMark icon={icon} mono className="size-6" /> : <BotIcon className="size-6" strokeWidth={1.75} />}
                <span className="text-sm font-medium">{t(a.name)}</span>
              </li>
            );
          })}
        </ul>
        <div className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {agentRules.map((x) => (
            <div key={x.title}>
              <h3 className="font-semibold">{t(x.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(x.body)}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="security" label={t("Safe by design")} link={{ href: "/docs/security", text: t("Security") }}>
        <SectionIntro title={t("Connected, not exposed.")} />
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {integrationSafety.map((s) => (
            <div key={s.title} className="bg-background p-7">
              <h3 className="font-semibold">{t(s.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(s.body)}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
