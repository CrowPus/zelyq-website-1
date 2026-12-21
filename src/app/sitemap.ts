import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { docHref, docPages } from "@/content/docs-nav";
import { featureList } from "@/content/features";
import { localeInfo, localizePath, locales } from "@/i18n/config";
import { absoluteUrl } from "@/lib/utils";

/** Every page in every language, each listing its translations; docs once, in English. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/features", priority: 0.8, changeFrequency: "monthly" },
    ...featureList.map((f) => ({ path: `/features/${f.slug}`, priority: 0.7, changeFrequency: "monthly" as const })),
    { path: "/integrations", priority: 0.7, changeFrequency: "monthly" },
    { path: "/pricing", priority: 0.8, changeFrequency: "monthly" },
    { path: "/changelog", priority: 0.6, changeFrequency: "weekly" },
    { path: "/roadmap", priority: 0.5, changeFrequency: "monthly" },
    { path: "/community", priority: 0.5, changeFrequency: "monthly" },
  ];

  const translated = pages.flatMap((p) => {
    const languages = Object.fromEntries(locales.map((l) => [localeInfo[l].tag, `${siteConfig.url}${localizePath(l, p.path)}`]));
    return locales.map((lang) => ({
      url: `${siteConfig.url}${localizePath(lang, p.path)}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: lang === "en" ? p.priority : p.priority * 0.9,
      alternates: { languages },
    }));
  });

  const docs = docPages.map((p) => ({
    url: absoluteUrl(docHref(p.slug)),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...translated, ...docs];
}
