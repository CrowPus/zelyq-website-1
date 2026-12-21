import type { Route } from "next";
import Link from "next/link";
import { GithubIcon } from "@/components/github-icon";
import { Logo } from "@/components/logo";
import { PrivacySettingsButton } from "@/components/privacy";
import { siteConfig } from "@/config/site";
import { featureList } from "@/content/features";
import type { Locale } from "@/i18n/config";
import { lhref } from "@/i18n/link";
import { getT } from "@/i18n/translate";
import { cancelHref, withdrawHref } from "@/lib/legal";

type FooterLink = { label: string; href: string };

export function SiteFooter({ lang }: { lang: Locale }) {
  const t = getT(lang);
  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: t("Product"),
      links: [
        ...featureList.map((f) => ({ label: t(f.name), href: lhref(lang, `/features/${f.slug}`) })),
        { label: t("Integrations"), href: lhref(lang, "/integrations") },
        { label: t("Pricing"), href: lhref(lang, "/pricing") },
      ],
    },
    {
      title: t("Resources"),
      links: [
        { label: t("Documentation"), href: "/docs" },
        { label: t("Installation"), href: "/docs/installation" },
        { label: t("Self-hosting"), href: "/docs/self-hosting" },
        { label: t("Security"), href: "/docs/security" },
        { label: t("Changelog"), href: lhref(lang, "/changelog") },
        { label: t("Roadmap"), href: lhref(lang, "/roadmap") },
      ],
    },
    {
      title: t("Project"),
      links: [
        { label: t("Community"), href: lhref(lang, "/community") },
        { label: "GitHub", href: siteConfig.links.github },
        { label: t("Discussions"), href: siteConfig.links.discussions },
        { label: t("Contributing"), href: siteConfig.links.contributing },
        { label: t("License"), href: lhref(lang, "/community#license") },
      ],
    },
    {
      title: t("Legal"),
      links: [
        { label: t("Legal notice"), href: lhref(lang, "/legal/imprint") },
        { label: t("Privacy"), href: lhref(lang, "/legal/privacy") },
        { label: t("Terms"), href: lhref(lang, "/legal/terms") },
        { label: t("Cookies"), href: lhref(lang, "/legal/cookies") },
        { label: t("All legal texts"), href: lhref(lang, "/legal") },
      ],
    },
  ];

  return (
    <footer className="border-t">
      <div className="grid md:grid-cols-2 md:divide-x lg:grid-cols-[1.3fr_repeat(4,1fr)]">
        <div className="px-5 py-10 sm:px-10 lg:pl-14">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {t("The open-source developer platform for building, securing and shipping apps on your own machines.")}
          </p>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-[13px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <GithubIcon className="size-4" /> CrowPus/Zelyq
          </a>
        </div>
        {columns.map((c) => (
          <div key={c.title} className="border-t px-5 py-10 sm:px-10 md:px-8 lg:border-t-0">
            <h3 className="label-mono text-muted-foreground">{c.title}</h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {c.links.map((l) =>
                l.href.startsWith("/") ? (
                  <li key={l.label}>
                    <Link href={l.href as Route} className="text-foreground/80 transition-colors hover:text-foreground">
                      {l.label}
                    </Link>
                  </li>
                ) : (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noreferrer" className="text-foreground/80 transition-colors hover:text-foreground">
                      {l.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2 border-t px-5 py-5 font-mono text-xs text-muted-foreground lg:flex-row lg:justify-between sm:px-10 lg:px-14">
        <p>© {new Date().getFullYear()} Zelyq · AGPL-3.0</p>
        <p>{t("“Zelyq” is a trademark of Dee Empire.")}</p>
        <p className="flex flex-wrap gap-x-5 gap-y-1">
          <PrivacySettingsButton label={t("Privacy settings")} className="transition-colors hover:text-foreground" />
          <a href={cancelHref(lang)} className="transition-colors hover:text-foreground">
            {t("Cancel contracts here")}
          </a>
          <a href={withdrawHref(lang)} className="transition-colors hover:text-foreground">
            {t("Withdraw from contract here")}
          </a>
        </p>
      </div>
    </footer>
  );
}
