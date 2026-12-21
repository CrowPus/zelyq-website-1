import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";

/**
 * Marks a request this proxy has already served from /en. The standalone server (the Docker image)
 * runs the proxy again on the rewritten /en address; without the mark it would redirect back to "/"
 * and loop. A visitor sending it only gets /en/… served instead of redirected: harmless.
 */
const SERVED_FROM_EN = "x-zelyq-served-from-en";

/**
 * English is served at "/", but its pages live under app/[lang] like every other language.
 * So "/features" is quietly served from "/en/features", and "/en/features" redirects to
 * "/features" so each page has one address. "/de/…", "/ja/…" pass through. Docs, the API,
 * files and Next's own paths are never touched (see `matcher`).
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split("/")[1];

  if (first === defaultLocale) {
    if (request.headers.get(SERVED_FROM_EN) === "1") return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (isLocale(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  url.search = search;
  const headers = new Headers(request.headers);
  headers.set(SERVED_FROM_EN, "1");
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = {
  matcher: [
    // Everything except: Next internals, the API and /healthz, docs, metadata files and anything with a file extension.
    "/((?!_next|api|healthz|docs|sitemap\\.xml|robots\\.txt|manifest\\.webmanifest|opengraph-image|icon|apple-icon|favicon\\.ico|.*\\.[\\w]+$).*)",
  ],
};
