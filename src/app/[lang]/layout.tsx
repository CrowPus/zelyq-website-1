import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { baseMetadata, SiteShell, siteViewport } from "@/components/site-shell";
import { isLocale } from "@/i18n/config";
import { localeParams } from "@/i18n/server";
import "../globals.css";

export const dynamicParams = false;
export const generateStaticParams = localeParams;
export const viewport = siteViewport;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? baseMetadata(lang) : {};
}

/** The root of every translated page: English at "/", other languages at "/de", "/ja"… */
export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <SiteShell lang={lang}>{children}</SiteShell>;
}
