"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

/**
 * Light and dark: the `dark` class on <html>, set before first paint (no flash). Follows the
 * OS until the person picks; their pick is saved in local storage as "zelyq.theme" (named so the
 * Cookie policy can list it).
 */
export function ThemeProvider(props: ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
      storageKey="zelyq.theme"
      {...props}
    />
  );
}
