import de from "@/locales/de.json";
import es from "@/locales/es.json";
import fr from "@/locales/fr.json";
import hi from "@/locales/hi.json";
import it from "@/locales/it.json";
import ja from "@/locales/ja.json";
import pt from "@/locales/pt.json";
import zh from "@/locales/zh.json";
import type { Locale } from "@/i18n/config";

/**
 * Translation, the same way the Zelyq app does it: the English text is its own key,
 * so a missing translation shows English instead of a key nobody can read.
 *
 *   t("Connect {count} services once for your team.", { count: 16 })
 */
export type Vars = Record<string, string | number>;
export type T = (text: string, vars?: Vars) => string;

export const catalogs: Record<Exclude<Locale, "en">, Record<string, string>> = { fr, de, es, pt, zh, hi, it, ja };

export function interpolate(text: string, vars?: Vars): string {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (m, name: string) => (name in vars ? String(vars[name]) : m));
}

export function getT(lang: Locale): T {
  const catalog = lang === "en" ? undefined : catalogs[lang];
  return (text, vars) => interpolate(catalog?.[text] || text, vars);
}
