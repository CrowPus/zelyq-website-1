"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { localizePath, splitLocale } from "@/i18n/config";
import { systemText } from "@/i18n/system-text";

/** Shown for any address that isn't a page, in the language of the address. */
export default function NotFound() {
  const { lang } = splitLocale(usePathname() ?? "/");
  const s = systemText(lang);
  return (
    <div className="flex min-h-[60dvh] flex-col items-start justify-center gap-4 px-5 py-20 sm:px-10 lg:px-14">
      <p className="label-mono text-primary">404</p>
      <h1 className="text-4xl font-semibold">{s.notFoundTitle}</h1>
      <p className="max-w-md text-muted-foreground">{s.notFoundBody}</p>
      <Button asChild size="lg" className="mt-2">
        <Link href={localizePath(lang, "/") as Route}>{s.home}</Link>
      </Button>
    </div>
  );
}
