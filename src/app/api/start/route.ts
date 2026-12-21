/**
 * GET /api/start?prompt=…&stack=…&lang=…: the composer's form, for browsers without JavaScript
 * (with it, the page sends people on itself). Goes to sign-up, and from there into the app with
 * the idea and stack (src/lib/start.ts). Campaign keys the page passes along are kept.
 */
import { isLocale } from "@/i18n/config";
import { startUrl } from "@/lib/start";

const SOURCE_KEYS = ["utm_source", "utm_medium", "utm_campaign", "ad", "ref"];

export function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const lang = q.get("lang");
  const target = new URL(startUrl({ prompt: q.get("prompt") ?? "", stack: q.get("stack"), lang: isLocale(lang) ? lang : "en" }));
  for (const key of SOURCE_KEYS) {
    const value = q.get(key);
    if (value && /^[\p{L}\p{N} ._~+-]{1,80}$/u.test(value)) target.searchParams.set(key, value);
  }
  return Response.redirect(target.toString(), 303);
}
