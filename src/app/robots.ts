import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/utils";

/** /robots.txt: every page may be indexed, except the API and the raw legal copies (the legal pages show them). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/legal-source/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
