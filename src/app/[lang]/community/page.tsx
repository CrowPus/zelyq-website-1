import { ArrowUpRightIcon, CheckIcon, MinusIcon, XIcon } from "lucide-react";
import type { Metadata } from "next";
import { GithubIcon } from "@/components/github-icon";
import { PageHero } from "@/components/page-hero";
import { Section, SectionIntro } from "@/components/section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { alternates, pageLocale } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/community">): Promise<Metadata> {
  const { lang, t } = await pageLocale(params);
  return {
    title: t("Community"),
    description: t("Contribute to Zelyq, get help, stay up to date, and understand the license."),
    alternates: alternates(lang, "/community"),
  };
}

const ways = [
  { title: "Ask and discuss", body: "Questions, ideas and things you've built.", href: siteConfig.links.discussions, cta: "Discussions" },
  { title: "Report a bug", body: "Something broken? Open an issue with the steps to reproduce it.", href: siteConfig.links.issues, cta: "Issues" },
  { title: "Contribute", body: "Read the guide, sign off your commits, and open a pull request.", href: siteConfig.links.contributing, cta: "Contributing guide" },
  {
    title: "Report a vulnerability",
    body: "Privately, never in a public issue. Acknowledged within 3 working days.",
    href: siteConfig.links.reportVulnerability,
    cta: "Report privately",
  },
] as const;

const licenseRows: { can: string; ok: "yes" | "if" | "no"; note?: string }[] = [
  { can: "Run Zelyq for yourself, your team or your company", ok: "yes" },
  { can: "Read, modify, fork and self-host it", ok: "yes" },
  { can: "Redistribute it, modified or not, with the source", ok: "yes" },
  { can: "Run a modified Zelyq as a network service", ok: "if", note: "If you offer its users your modified source (AGPL §13)" },
  { can: "Embed it in a closed-source product", ok: "no", note: "Needs a commercial license" },
  { can: "Remove the license, copyright or branding", ok: "no" },
];

const linkCls = "inline-flex items-center gap-1.5 font-mono text-[13px] text-muted-foreground hover:text-foreground";

export default async function CommunityPage({ params }: PageProps<"/[lang]/community">) {
  const { t } = await pageLocale(params);
  return (
    <>
      <PageHero
        eyebrow={t("Community")}
        title={t("Built in the open.")}
        body={t("Zelyq is open source under the GNU AGPL-3.0. Use it, change it, and help decide what comes next.")}
      >
        <Button asChild size="lg">
          <a href={siteConfig.links.github} target="_blank" rel="noreferrer">
            <GithubIcon /> {t("Star on GitHub")}
          </a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={siteConfig.links.discussions} target="_blank" rel="noreferrer">
            {t("Join the discussion")}
          </a>
        </Button>
      </PageHero>

      <Section id="get-involved" label={t("Get involved")}>
        <div className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {ways.map((w) => (
            <a
              key={w.title}
              href={w.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col bg-background p-7 transition-colors hover:bg-muted"
            >
              <h3 className="font-semibold">{t(w.title)}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{t(w.body)}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-[13px] text-muted-foreground group-hover:text-foreground">
                {t(w.cta)} <ArrowUpRightIcon className="size-3.5" />
              </span>
            </a>
          ))}
        </div>
      </Section>

      <Section id="stay-updated" label={t("Stay in the loop")} link={{ href: siteConfig.links.releasesFeed, text: t("Releases feed") }}>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionIntro
            title={t("Hear about every release.")}
            lead={t("On GitHub, choose Watch, then Custom, then Releases — or follow the releases feed in your reader.")}
          />
          <Button asChild size="lg" className="self-start lg:self-auto">
            <a href={siteConfig.links.releases} target="_blank" rel="noreferrer">
              <GithubIcon /> {t("Watch releases")}
            </a>
          </Button>
        </div>
      </Section>

      <Section id="license" label={t("License")} link={{ href: siteConfig.links.licensing, text: "LICENSING.md" }}>
        <SectionIntro
          title={t("Open source, with a commercial option.")}
          lead={t("Zelyq is GNU AGPL-3.0. Here is the plain-language version; the binding terms are in LICENSE.")}
        />
        <div className="mt-12 overflow-hidden rounded-lg border">
          <ul className="divide-y">
            {licenseRows.map((r) => (
              <li key={r.can} className="grid gap-1 px-6 py-4 sm:grid-cols-[2rem_1fr_1fr] sm:items-center sm:gap-4">
                {r.ok === "yes" ? (
                  <CheckIcon className="size-4 text-primary" aria-label={t("Allowed")} />
                ) : r.ok === "if" ? (
                  <MinusIcon className="size-4 text-chart-3" aria-label={t("Allowed with a condition")} />
                ) : (
                  <XIcon className="size-4 text-destructive" aria-label={t("Not allowed")} />
                )}
                <p className="font-medium">{t(r.can)}</p>
                <p className="text-sm text-muted-foreground">{r.note ? t(r.note) : ""}</p>
              </li>
            ))}
          </ul>
          <div className="grid divide-y border-t sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="p-6">
              <h3 className="font-semibold">{t("Commercial license")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t("For closed-source products, a modified hosted service without publishing changes, or policies that rule out the AGPL.")}
              </p>
              <a href={`mailto:${siteConfig.links.licenseEmail}`} className="mt-4 inline-block font-mono text-[13px] text-primary hover:underline">
                {siteConfig.links.licenseEmail}
              </a>
            </div>
            <div className="p-6">
              <h3 className="font-semibold">{t("Our promise")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t(
                  "A feature that has ever been in the open-source core never moves behind the Enterprise license. Releases up to v0.1.0 stay Apache-2.0, irrevocably.",
                )}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="who" label={t("Who's behind Zelyq")}>
        <SectionIntro
          title={t("Maintained by Dee Empire, built with contributors.")}
          lead={t(
            "Zelyq is developed in the open on GitHub. Contributions come in under a Contributor License Agreement that keeps your copyright with you, and everyone follows the Code of Conduct.",
          )}
        />
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          <a href={siteConfig.links.cla} target="_blank" rel="noreferrer" className={linkCls}>
            {t("Contributor License Agreement")} <ArrowUpRightIcon className="size-3.5" />
          </a>
          <a href={siteConfig.links.codeOfConduct} target="_blank" rel="noreferrer" className={linkCls}>
            {t("Code of Conduct")} <ArrowUpRightIcon className="size-3.5" />
          </a>
        </div>
      </Section>
    </>
  );
}
