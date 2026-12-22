import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, negotiateLocale } from "@/i18n/config";

/**
 * Every language lives under its own prefix: "/en/features", "/de/features".
 * - "/" sends visitors to the language their browser asks for (English if we don't have it).
 * - An address without a language ("/pricing", an old or hand-typed link) goes to its English page.
 * - The short legal addresses the old site answered (/imprint, /impressum, /privacy, /datenschutz,
 *   /terms, /agb) go to the legal page, the German words in German.
 * - "/de/…", "/ja/…" pass through.
 * Docs, the docs MCP server (/mcp), the API, /healthz, the data addresses (/plans-source, /faq-source, /legal-source), files and
 * Next's own paths never come here (see `matcher`).
 */
const LEGAL_SHORTCUTS: Record<string, string> = {
  "/imprint": "/en/legal/imprint",
  "/impressum": "/de/legal/imprint",
  "/privacy": "/en/legal/privacy",
  "/datenschutz": "/de/legal/privacy",
  "/terms": "/en/legal/terms",
  "/agb": "/de/legal/terms",
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (isLocale(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  const legal = LEGAL_SHORTCUTS[pathname.replace(/\/$/, "")];
  if (legal) {
    url.pathname = legal;
    return NextResponse.redirect(url, 308);
  }
  if (pathname === "/") {
    url.pathname = `/${negotiateLocale(request.headers.get("accept-language"))}`;
    // Temporary and per browser language: caches must not hand one visitor's choice to the next.
    const res = NextResponse.redirect(url, 307);
    res.headers.set("Vary", "Accept-Language");
    return res;
  }
  url.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: [
    // Everything except: Next internals, the API, health and data addresses, docs, metadata files and anything with a file extension.
    "/((?!_next|api|healthz|plans-source|faq-source|legal-source|tracking-source|docs|mcp|sitemap\\.xml|robots\\.txt|manifest\\.webmanifest|opengraph-image|icon|apple-icon|favicon\\.ico|.*\\.[\\w]+$).*)",
  ],
};
