/**
 * The legal texts are written in the Zelyq admin and published by Zelyq Accounts
 * (accounts.zelyq.dev/legal/<text>, in English and German). This site only shows them: the text is
 * taken out of the published page as it stands, so there is one source only. Same as the old site.
 */
import { localizePath, type Locale } from "@/i18n/config";
import { ACCOUNTS_URL, accountsHref } from "@/lib/plans";

export type LegalText = { title: string; meta: string[]; body: string };

/** The texts, in the order the old site listed them; names and lines are translated on this site. */
export const legalDocs = [
  { slug: "imprint", name: "Legal notice", line: "Who runs Zelyq and how to reach us." },
  { slug: "privacy", name: "Privacy policy", line: "Which personal data we process, why, and your rights." },
  { slug: "terms", name: "Terms of service", line: "The terms for the hosted Zelyq service." },
  { slug: "withdrawal", name: "Right of withdrawal", line: "How consumers can withdraw from a paid plan." },
  { slug: "acceptable-use", name: "Acceptable use", line: "What Zelyq may and may not be used for." },
  { slug: "dpa", name: "Data processing agreement", line: "How we process personal data on your behalf." },
  { slug: "subprocessors", name: "Subprocessors", line: "The providers that process data for us." },
  { slug: "cookies", name: "Cookies", line: "Each cookie and browser store we use." },
] as const;
export type LegalSlug = (typeof legalDocs)[number]["slug"];
export const isLegalSlug = (s: string): s is LegalSlug => legalDocs.some((d) => d.slug === s);

/** Published in English and German: German pages show German, every other language English. */
export const legalLang = (lang: Locale): "en" | "de" => (lang === "de" ? "de" : "en");

/** The cancel and withdraw buttons German law asks for, on Zelyq Accounts. */
export const cancelHref = (lang: Locale) => accountsHref("/cancel", lang);
export const withdrawHref = (lang: Locale) => accountsHref("/withdraw", lang);
export const officialHref = (slug: string, lang: Locale) =>
  `${ACCOUNTS_URL}/legal/${slug}${legalLang(lang) === "de" ? "?lang=de" : ""}`;

/** Cloudflare hides e-mail addresses from scrapers; put them back as they are. */
function addresses(html: string): string {
  const decode = (hex: string) => {
    const key = Number.parseInt(hex.slice(0, 2), 16);
    let out = "";
    for (let i = 2; i < hex.length; i += 2) out += String.fromCharCode(Number.parseInt(hex.slice(i, i + 2), 16) ^ key);
    return out.replace(/[<>&"]/g, "");
  };
  return html
    .replace(/<a[^>]*href="\/cdn-cgi\/l\/email-protection#([0-9a-f]+)"[^>]*>[\s\S]*?<\/a>/g, (_, hex: string) => `<a href="mailto:${decode(hex)}">${decode(hex)}</a>`)
    .replace(/<a[^>]*data-cfemail="([0-9a-f]+)"[^>]*>[\s\S]*?<\/a>/g, (_, hex: string) => `<a href="mailto:${decode(hex)}">${decode(hex)}</a>`)
    .replace(/<span[^>]*data-cfemail="([0-9a-f]+)"[^>]*>[\s\S]*?<\/span>/g, (_, hex: string) => decode(hex));
}

/** Title, version lines and body out of a page Accounts published; null if it isn't one. */
export function readLegal(page: string, lang: Locale = "en"): LegalText | null {
  const title = page.match(/<h1>([^<]+)<\/h1>/)?.[1];
  const article = page.match(/<article class="prose">([\s\S]*?)<\/article>/)?.[1];
  if (!title || !article) return null;
  const meta = [...(page.match(/<div class="doc-meta">([\s\S]*?)<\/div>/)?.[1] ?? "").matchAll(/<span>([^<]*)<\/span>/g)].map(
    (m) => m[1] ?? "",
  );
  const body = addresses(article)
    // Only our own published text, and nothing in it runs.
    .replace(/<(script|style|iframe|object|embed|form)\b[\s\S]*?(<\/\1>|$)/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\b(href|src)\s*=\s*"\s*javascript:[^"]*"/gi, "")
    // The cancel and withdraw pages are on Accounts; links between legal texts stay on this site.
    .replace(/href="(?:https:\/\/accounts\.zelyq\.dev)?\/(cancel|withdraw)"/g, `href="${ACCOUNTS_URL}/$1"`)
    .replace(/href="(?:https:\/\/accounts\.zelyq\.dev)?\/legal\/([a-z-]+)/g, (_, slug: string) => `href="${localizePath(lang, `/legal/${slug}`)}`);
  // Texts without second-level headings start at the third; keep the outline whole.
  const outline = /<h2/.test(body) ? body : body.replace(/<(\/?)h3/g, "<$1h2").replace(/<(\/?)h4/g, "<$1h3");
  const plain = (text: string) => text.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"');
  return { title: plain(title), meta: meta.map(plain), body: outline.replace(/<(\/?)h1\b/g, "<$1h2") };
}

/** The published text as it is now, cached for an hour; null if Accounts has no such text. */
export async function getLegal(slug: LegalSlug, lang: Locale): Promise<LegalText | null> {
  try {
    const res = await fetch(officialHref(slug, lang), {
      headers: { "user-agent": "zelyq-website" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    return res.ok ? readLegal(await res.text(), lang) : null;
  } catch {
    return null;
  }
}
