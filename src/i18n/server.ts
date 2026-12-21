import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { defaultLocale, isLocale, localeInfo, localizePath, locales, type Locale } from "@/i18n/config";
import { getT, type T } from "@/i18n/translate";

/** Every page under [lang] is built once per language. */
export function localeParams() {
  return locales.map((lang) => ({ lang }));
}

/** The page's language and its translator; an unknown language is a 404. */
export async function pageLocale(params: Promise<{ lang: string }>): Promise<{ lang: Locale; t: T }> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang, t: getT(lang) };
}

/** canonical + hreflang links for a page that exists in every language. */
export function alternates(lang: Locale, path: string): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeInfo[l].tag] = `${siteConfig.url}${localizePath(l, path)}`;
  // For people whose language isn't listed: "/" picks one from the browser; elsewhere, English.
  languages["x-default"] = path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${localizePath(defaultLocale, path)}`;
  return { canonical: `${siteConfig.url}${localizePath(lang, path)}`, languages };
}
