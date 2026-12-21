import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig } from "@/config/site";
import { localeInfo, type Locale } from "@/i18n/config";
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
    <html lang={localeInfo[lang].tag} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <TooltipProvider>
            <SiteHeader lang={lang} translatable={translatable} />
            <div className="frame flex min-h-[calc(100dvh-4rem)] flex-col">
              <main className="flex-1">{children}</main>
              <SiteFooter lang={lang} />
            </div>
            <Toaster />
          </TooltipProvider>
        </ThemeProvider>
        {/* Zelyq's element inspector: lets the person point at something in the preview. It does nothing until Zelyq's editor asks it to. */}
        <script src="/zelyq-inspector.js" defer />
      </body>
    </html>
  );
}
