/**
 * The data addresses the old site served and the deploy checks still ask for: /plans-source,
 * /faq-source and /legal-source/<text>. Each passes Zelyq Accounts' answer through unchanged, in
 * the language asked for (?lang=de), cached for an hour. Nothing about the visitor is sent on.
 */
import { isLocale, type Locale } from "@/i18n/config";
import { ACCOUNTS_URL } from "@/lib/plans";

export function langParam(request: Request): Locale {
  const lang = new URL(request.url).searchParams.get("lang");
  return isLocale(lang) ? lang : "en";
}

export async function passThrough(path: string): Promise<Response> {
  try {
    const res = await fetch(`${ACCOUNTS_URL}${path}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return unavailable(res.status === 404 ? 404 : 502);
    return new Response(await res.arrayBuffer(), {
      headers: {
        "Content-Type": res.headers.get("content-type") ?? "application/octet-stream",
        "Cache-Control": "public, max-age=300",
        // The website shows this content on its own pages; the raw copy stays out of search results.
        "X-Robots-Tag": "noindex",
      },
    });
  } catch {
    return unavailable(502);
  }
}

function unavailable(status: number): Response {
  return Response.json({ error: "Zelyq Accounts could not be reached just now." }, { status, headers: { "Cache-Control": "no-store" } });
}
