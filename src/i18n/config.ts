/**
 * Website languages — the same nine the Zelyq app ships in. English lives at "/",
 * every other language under its own prefix ("/de/features"). Docs stay English.
 */
export const locales = ["en", "fr", "de", "es", "pt", "zh", "hi", "it", "ja"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Each language in its own name, and the tag for <html lang> and hreflang. */
export const localeInfo: Record<Locale, { name: string; short: string; tag: string }> = {
  en: { name: "English", short: "EN", tag: "en" },
  fr: { name: "Français", short: "FR", tag: "fr" },
  de: { name: "Deutsch", short: "DE", tag: "de" },
  es: { name: "Español", short: "ES", tag: "es" },
  pt: { name: "Português (Brasil)", short: "PT", tag: "pt-BR" },
  zh: { name: "简体中文", short: "中文", tag: "zh-CN" },
  hi: { name: "हिन्दी", short: "HI", tag: "hi" },
  it: { name: "Italiano", short: "IT", tag: "it" },
  ja: { name: "日本語", short: "日本語", tag: "ja" },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Paths that are never translated: they keep the same address in every language. */
function isUnlocalized(path: string): boolean {
  return /^(https?:|mailto:)/.test(path) || path === "/docs" || path.startsWith("/docs/") || path.startsWith("/docs#");
}

/** "/features" in German → "/de/features"; English and docs stay as they are. */
export function localizePath(lang: Locale, path: string): string {
  if (lang === defaultLocale || isUnlocalized(path)) return path;
  const cut = path.search(/[?#]/);
  const base = cut === -1 ? path : path.slice(0, cut);
  const rest = cut === -1 ? "" : path.slice(cut);
  return `/${lang}${base === "/" ? "" : base}${rest}`;
}

/** "/de/features" → { lang: "de", path: "/features" }; "/features" → English. */
export function splitLocale(pathname: string): { lang: Locale; path: string } {
  const first = pathname.split("/")[1];
  if (isLocale(first) && first !== defaultLocale) {
    const path = pathname.slice(first.length + 1) || "/";
    return { lang: first, path };
  }
  return { lang: defaultLocale, path: pathname || "/" };
}
