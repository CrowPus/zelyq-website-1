"use client";

import type { Route } from "next";
import Link from "next/link";
import { FeatureIcon } from "@/components/feature-icon";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import type { FeatureSlug } from "@/content/features";

type Item = { slug: FeatureSlug; name: string; summary: string; href: Route };

/** The "Product" dropdown: one cell per feature page, in a bordered grid. Text arrives translated. */
export function ProductMenu({ label, allLabel, allHref, items }: { label: string; allLabel: string; allHref: Route; items: Item[] }) {
  return (
    <NavigationMenu viewport={false}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="bg-transparent px-3 font-normal text-muted-foreground hover:bg-transparent hover:text-foreground data-[state=open]:bg-transparent data-[state=open]:text-foreground">
            {label}
          </NavigationMenuTrigger>
          <NavigationMenuContent className="!rounded-md !p-0">
            <ul className="grid w-[600px] grid-cols-2 gap-px bg-border">
              {items.map((f) => (
                <li key={f.slug} className="bg-popover">
                  <NavigationMenuLink asChild>
                    <Link href={f.href} className="flex-row items-start gap-3 rounded-none p-4">
                      <FeatureIcon slug={f.slug} className="size-8" />
                      <span>
                        <span className="block text-sm font-medium text-foreground">{f.name}</span>
                        <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{f.summary}</span>
                      </span>
                    </Link>
                  </NavigationMenuLink>
                </li>
              ))}
              <li className="bg-popover">
                <NavigationMenuLink asChild>
                  <Link href={allHref} className="h-full justify-center rounded-none p-4 font-mono text-[13px] text-primary">
                    {allLabel} →
                  </Link>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
