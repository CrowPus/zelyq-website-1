import type { Route } from "next";
import { localizePath, type Locale } from "@/i18n/config";

/** An internal link in the page's language, typed for next/link. */
export function lhref(lang: Locale, path: string): Route {
  return localizePath(lang, path) as Route;
}
