/**
 * Plans, prices and the pricing questions, read from Zelyq Accounts — the one place the admin sets them.
 * No price lives in this repository. Each answer is cached for an hour; if Accounts can't be reached,
 * the loaders return null and the page says so instead of showing a number that may be wrong.
 */
import { localeInfo, localizePath, type Locale } from "@/i18n/config";

export const ACCOUNTS_URL = "https://accounts.zelyq.dev";

export type Money = { amount: number; currency: string };
export type PlanLimit = { key: string; name: string; value: string };
export type Plan = {
  id: string;
  name: string;
  free: boolean;
  month: Money | null;
  year: Money | null;
  /** Shown instead of a price when a paid plan has none, e.g. "On request". */
  label: string | null;
  limits: PlanLimit[];
};
export type Plans = {
  plans: Plan[];
  extraStorage: { size: string; month: Money; year: Money | null } | null;
  /** False: paid plans are listed but can't be bought yet. */
  onSale: boolean;
  /** True: checkout charges nothing. */
  testPayments: boolean;
};
export type FaqItem = { q: string; a: string; link: { url: string; label: string } | null };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const isStr = (v: unknown): v is string => typeof v === "string";
const isMoney = (v: unknown): v is Money => isObj(v) && Number.isInteger(v.amount) && (v.amount as number) >= 0 && isStr(v.currency);
const isMoneyOrNull = (v: unknown) => v === null || isMoney(v);

export function isPlans(v: unknown): v is Plans {
  if (!isObj(v) || !Array.isArray(v.plans) || v.plans.length === 0) return false;
  const plansOk = v.plans.every(
    (p) =>
      isObj(p) &&
      isStr(p.id) &&
      isStr(p.name) &&
      typeof p.free === "boolean" &&
      isMoneyOrNull(p.month) &&
      isMoneyOrNull(p.year) &&
      (p.label === null || isStr(p.label)) &&
      Array.isArray(p.limits) &&
      p.limits.every((l) => isObj(l) && isStr(l.key) && isStr(l.name) && isStr(l.value)),
  );
  const storage = v.extraStorage;
  const storageOk = storage === null || (isObj(storage) && isStr(storage.size) && isMoney(storage.month) && isMoneyOrNull(storage.year));
  return plansOk && storageOk && typeof v.onSale === "boolean" && typeof v.testPayments === "boolean";
}

async function getJson(path: string): Promise<unknown> {
  try {
    const res = await fetch(`${ACCOUNTS_URL}${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

/** The plans in the page's language: Accounts translates plan names and limits itself. */
export async function getPlans(lang: Locale): Promise<Plans | null> {
  const body = await getJson(`/public/plans?lang=${lang}`);
  return isPlans(body) ? body : null;
}

/** The questions marked as being about pricing, only if Accounts answered in this language. */
export async function getPricingFaq(lang: Locale): Promise<FaqItem[] | null> {
  const body = await getJson(`/public/faq?lang=${lang}`);
  if (!isObj(body) || !Array.isArray(body.groups)) return null;
  // Older answers don't say their language: those are English.
  if ((isStr(body.lang) ? body.lang : "en") !== lang) return null;
  const items = body.groups
    .flatMap((g) => (isObj(g) && Array.isArray(g.items) ? g.items : []))
    .filter((i): i is Record<string, unknown> => isObj(i) && i.pricing === true && isStr(i.q) && isStr(i.a))
    .map((i) => ({
      q: i.q as string,
      a: i.a as string,
      link: isObj(i.link) && isStr(i.link.url) && isStr(i.link.label) ? { url: i.link.url, label: i.link.label } : null,
    }));
  return items.length ? items : null;
}

/**
 * The questions were written for the old site; send their links to where those pages live now.
 * Returns null for a link that would lead nowhere useful (such as back to this page).
 */
export function faqHref(url: string, lang: Locale): string | null {
  if (/^(https?:|mailto:)/.test(url)) return url;
  const [path = "", hash] = url.split("#");
  const withHash = (p: string) => (hash ? `${p}#${hash}` : p);
  if (path === "/pricing") return null;
  if (path === "/self-host") return "/docs/self-hosting";
  if (path === "/license") return localizePath(lang, "/community#license");
  if (path === "/product") return localizePath(lang, "/features");
  const product = /^\/product\/([a-z-]+)$/.exec(path);
  if (product) return withHash(localizePath(lang, `/features/${product[1]}`));
  const legal = /^\/legal\/([a-z-]+)$/.exec(path);
  // Legal texts are published by Accounts, in English and German.
  if (legal) return `${ACCOUNTS_URL}/legal/${legal[1]}${lang === "de" ? "?lang=de" : ""}`;
  return null;
}

/** 800 eur → "€8", 799 → "€7.99", in the page's language. */
export function formatMoney({ amount, currency }: Money, lang: Locale): string {
  const whole = amount % 100 === 0;
  // en-IE: euro amounts written the way English readers in Europe expect (€8, not 8 €).
  return new Intl.NumberFormat(lang === "en" ? "en-IE" : localeInfo[lang].tag, {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(amount / 100);
}

/** The largest saving a yearly price gives over twelve monthly ones, in whole percent (rounded down). */
export function yearlySaving(plans: Plan[]): number {
  return Math.max(
    0,
    ...plans.map((p) => (p.month && p.year && p.month.amount > 0 ? Math.floor((1 - p.year.amount / (p.month.amount * 12)) * 100) : 0)),
  );
}

/** A page of Zelyq Accounts in the site's language. */
export function accountsHref(path: string, lang: Locale): string {
  return `${ACCOUNTS_URL}${path}${lang === "en" ? "" : `?lang=${lang}`}`;
}
