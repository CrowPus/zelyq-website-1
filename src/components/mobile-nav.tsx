"use client";

import { MenuIcon } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FeatureIcon } from "@/components/feature-icon";
import { Flag } from "@/components/flag";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { siteConfig } from "@/config/site";
import type { FeatureSlug } from "@/content/features";
import { localeInfo, localizePath, locales, splitLocale, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

type Copy = {
  product: string;
  menu: string;
  startBuilding: string;
  signIn: string;
  star: string;
  language: string;
  zelyq: string;
};

/** The phone menu. All text arrives translated from the header. */
export function MobileNav({
  lang,
  translatable,
  copy,
  features,
  nav,
}: {
  lang: Locale;
  translatable: boolean;
  copy: Copy;
  features: { slug: FeatureSlug; name: string; href: Route }[];
  nav: { label: string; href: Route }[];
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const { path } = splitLocale(usePathname() ?? "/");
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label={copy.menu}>
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-80 overflow-y-auto">
        <SheetHeader>
          <SheetTitle>
            <Logo />
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4 pb-6">
          <p className="label-mono px-3 pt-2 pb-1 text-muted-foreground">{copy.product}</p>
          {features.map((f) => (
            <Link
              key={f.slug}
              href={f.href}
              onClick={close}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
            >
              <FeatureIcon slug={f.slug} className="size-8" />
              {f.name}
            </Link>
          ))}
          <p className="label-mono mt-3 px-3 pt-2 pb-1 text-muted-foreground">{copy.zelyq}</p>
          {nav.map((l) => (
            <Link key={l.href} href={l.href} onClick={close} className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted">
              {l.label}
            </Link>
          ))}
          {translatable ? (
            <>
              <p className="label-mono mt-3 px-3 pt-2 pb-1 text-muted-foreground">{copy.language}</p>
              <div className="grid grid-cols-2 gap-1 px-1">
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={localizePath(l, path) as Route}
                    hrefLang={localeInfo[l].tag}
                    onClick={close}
                    className={cn(
                      "flex items-center gap-2 rounded-md border px-2.5 py-2 text-xs",
                      l === lang ? "border-primary text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Flag lang={l} />
                    <span className="truncate">{localeInfo[l].name.split(" ")[0]}</span>
                  </Link>
                ))}
              </div>
            </>
          ) : null}
          <div className="mt-5 flex flex-col gap-2 border-t pt-5">
            <Button asChild>
              <a href={siteConfig.links.signUp}>{copy.startBuilding}</a>
            </Button>
            <Button asChild variant="outline">
              <a href={siteConfig.links.signIn}>{copy.signIn}</a>
            </Button>
            <Button asChild variant="ghost">
              <a href={siteConfig.links.github} target="_blank" rel="noreferrer">
                {copy.star}
              </a>
            </Button>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
