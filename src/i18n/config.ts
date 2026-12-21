/**
 * Website languages — the same nine the Zelyq app ships in. Every language lives under its own
 * prefix ("/en/features", "/de/features"); "/" sends visitors to the language their browser asks
 * for (src/proxy.ts). Docs stay English, at /docs.
 */
export const locales = ["en", "fr", "de", "es", "pt", "zh", "hi", "it", "ja"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/**
 * Each language in its own name, and its tag for hreflang and og:locale ("pt-BR"). <html lang>
 * uses the code in the address ("pt"), which is what browsers and checks read from the page.
 */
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

/** "/features" in German → "/de/features", in English → "/en/features"; docs stay as they are. */
export function localizePath(lang: Locale, path: string): string {
  if (isUnlocalized(path)) return path;
  const cut = path.search(/[?#]/);
  const base = cut === -1 ? path : path.slice(0, cut);
  const rest = cut === -1 ? "" : path.slice(cut);
  return `/${lang}${base === "/" ? "" : base}${rest}`;
}

/** "/de/features" → { lang: "de", path: "/features" }; a path without a language counts as English. */
export function splitLocale(pathname: string): { lang: Locale; path: string } {
  const first = pathname.split("/")[1];
  if (isLocale(first)) {
    const path = pathname.slice(first.length + 1) || "/";
    return { lang: first, path };
  }
  return { lang: defaultLocale, path: pathname || "/" };
}

/**
 * The language to open "/" in, from the browser's Accept-Language header: the first one we have,
 * by the browser's order of preference ("de-AT,de;q=0.9,en;q=0.8" → "de"); English otherwise.
 */
export function negotiateLocale(acceptLanguage: string | null | undefined): Locale {
  const wanted = (acceptLanguage ?? "")
    .split(",")
    .map((part, i) => {
      const [tag = "", ...params] = part.trim().split(";");
      const q = Number(params.find((p) => p.trim().startsWith("q="))?.trim().slice(2) ?? "1");
      return { base: tag.trim().toLowerCase().split("-")[0], q: Number.isFinite(q) ? q : 0, i };
    })
    .filter((w) => w.base && w.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i);
  return wanted.map((w) => w.base).find(isLocale) ?? defaultLocale;
}
