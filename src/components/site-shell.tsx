import type { Metadata, Viewport } from "next";
import { Privacy, type PrivacyCopy } from "@/components/privacy";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig } from "@/config/site";
import { localeInfo, type Locale } from "@/i18n/config";
import { lhref } from "@/i18n/link";
import { getT } from "@/i18n/translate";

/** What every page says about itself unless it says otherwise ("Pricing · Zelyq"). */
export function baseMetadata(lang: Locale): Metadata {
  const t = getT(lang);
  const description = t(siteConfig.description);
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: siteConfig.name, template: `%s · ${siteConfig.name}` },
    description,
    applicationName: siteConfig.name,
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: siteConfig.name,
      description,
      url: siteConfig.url,
      locale: localeInfo[lang].tag.replace("-", "_"),
    },
    twitter: { card: "summary_large_image", title: siteConfig.name, description },
  };
}

export const siteViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafb" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0f11" },
  ],
};

/**
 * The page around every page: <html> in the right language, header, framed column, footer.
 * Both root layouts use it — the translated marketing pages and the English docs.
 */
/** Every word of the privacy note and the consent card, in the page's language. */
function privacyCopy(lang: Locale): PrivacyCopy {
  const t = getT(lang);
  return {
    close: t("Close"),
    noTracking: t("No tracking here"),
    noTrackingBody: t("We don't follow you around the web, so there is nothing to accept."),
    rows: [t("Advertising cookies"), t("Analytics"), t("Third-party trackers")],
    gotIt: t("Got it"),
    cookiePolicy: t("Cookie policy"),
    privacyPolicy: t("Privacy policy"),
    closeReject: t("Close and reject all"),
    yourChoice: t("Your privacy, your choice"),
    yourChoiceBody: t(
      "We use no outside analytics. We'd only like to know which of our ads bring people to Zelyq. Nothing is loaded until you choose, and you can change your mind any time.",
    ),
    showDetails: t("Choose what to allow"),
    hideDetails: t("Hide the details"),
    necessary: t("Necessary"),
    necessaryBody: t("Keeps the site working and remembers this choice. No cookies."),
    alwaysOn: t("Always on"),
    marketing: t("Marketing"),
    marketingBody: t("Measures which ads bring people to Zelyq, and may show you our ads on other sites."),
    acceptAll: t("Accept all"),
    rejectAll: t("Reject all"),
    save: t("Save my choice"),
  };
}

export function SiteShell({
  lang,
  translatable = true,
  children,
}: {
  lang: Locale;
  /** False on pages that exist only in English (docs): the language switcher is hidden. */
  translatable?: boolean;
  children: React.ReactNode;
}) {
  return (
    // next-themes sets the class on <html> before React does: the warning that would cause is expected.
    <html lang={lang} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <TooltipProvider>
            <SiteHeader lang={lang} translatable={translatable} />
            <div className="frame flex min-h-[calc(100dvh-4rem)] flex-col">
              <main className="flex-1">{children}</main>
              <SiteFooter lang={lang} />
            </div>
            <Toaster />
            <Privacy
              copy={privacyCopy(lang)}
              links={{ cookies: lhref(lang, "/legal/cookies"), privacy: lhref(lang, "/legal/privacy") }}
            />
          </TooltipProvider>
        </ThemeProvider>
        {/* Zelyq's element inspector: lets the person point at something in the preview. It does nothing until Zelyq's editor asks it to. */}
        <script src="/zelyq-inspector.js" defer />
      </body>
    </html>
  );
}
