import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { GithubStarButton } from "@/components/github-star-button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Logo } from "@/components/logo";
import { MobileNav } from "@/components/mobile-nav";
import { ProductMenu } from "@/components/product-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { featureList } from "@/content/features";
import { navLinks } from "@/content/home";
import type { Locale } from "@/i18n/config";
import { lhref } from "@/i18n/link";
import { getT } from "@/i18n/translate";

export function SiteHeader({ lang, translatable = true }: { lang: Locale; translatable?: boolean }) {
  const t = getT(lang);
  const nav = navLinks.map((l) => ({ label: t(l.label), href: lhref(lang, l.href) }));
  const features = featureList.map((f) => ({
    slug: f.slug,
    name: t(f.name),
    summary: t(f.summary),
    href: lhref(lang, `/features/${f.slug}`),
  }));
  const copy = {
    product: t("Product"),
    allFeatures: t("All features"),
    menu: t("Open menu"),
    startBuilding: t("Start building"),
    signIn: t("Sign in"),
    star: t("Star on GitHub"),
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-10 lg:px-14">
        <div className="flex items-center gap-6">
          <Link href={lhref(lang, "/")} aria-label={t("Zelyq home")} className="shrink-0">
            <Logo />
          </Link>
          <nav className="hidden items-center lg:flex" aria-label={t("Main")}>
            <ProductMenu label={copy.product} allLabel={copy.allFeatures} allHref={lhref(lang, "/features")} items={features} />
            {nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-md px-3 py-2 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          {translatable ? <LanguageSwitcher lang={lang} label={t("Language")} className="hidden sm:inline-flex" /> : null}
          <GithubStarButton label={t("Star")} className="hidden xl:inline-flex" />
          <ThemeToggle />
          <a
            href={siteConfig.links.signIn}
            className="hidden px-2 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground md:inline"
          >
            {copy.signIn}
          </a>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={siteConfig.links.signUp}>
              {copy.startBuilding} <ArrowRightIcon />
            </a>
          </Button>
          <MobileNav
            lang={lang}
            translatable={translatable}
            copy={{ ...copy, language: t("Language"), zelyq: "Zelyq" }}
            features={features}
            nav={nav}
          />
        </div>
      </div>
    </header>
  );
}
