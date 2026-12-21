"use client";

import { CheckIcon, ChevronDownIcon } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Flag } from "@/components/flag";
import { localeInfo, localizePath, locales, splitLocale, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

/** "🇺🇸 EN ▾": the same page in another language. */
export function LanguageSwitcher({ lang, label, className }: { lang: Locale; label: string; className?: string }) {
  const { path } = splitLocale(usePathname() ?? "/");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={label}
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 font-mono text-[13px] text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 data-[state=open]:text-foreground",
          className,
        )}
      >
        <Flag lang={lang} />
        {localeInfo[lang].short}
        <ChevronDownIcon className="size-3 opacity-60" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel className="label-mono text-muted-foreground">{label}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {locales.map((l) => (
          <DropdownMenuItem key={l} asChild>
            <Link
              href={localizePath(l, path) as Route}
              hrefLang={localeInfo[l].tag}
              lang={localeInfo[l].tag}
              className="flex items-center gap-2.5"
            >
              <Flag lang={l} />
              <span className="flex-1">{localeInfo[l].name}</span>
              {l === lang ? <CheckIcon className="size-4 text-primary" /> : null}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
