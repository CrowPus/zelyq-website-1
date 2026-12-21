import { BR, CN, DE, ES, FR, IN, IT, JP, US } from "country-flag-icons/react/3x2";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

/**
 * The flag shown beside each language. SVG, not emoji: Windows draws emoji flags as two letters.
 * Portuguese is the Brazilian variant (pt-BR), so it takes Brazil's flag.
 */
const flags: Record<Locale, typeof US> = { en: US, fr: FR, de: DE, es: ES, pt: BR, zh: CN, hi: IN, it: IT, ja: JP };

export function Flag({ lang, className }: { lang: Locale; className?: string }) {
  const Svg = flags[lang];
  return (
    <Svg
      aria-hidden
      className={cn("h-3 w-[18px] shrink-0 rounded-[2px] shadow-[0_0_0_1px_var(--border)]", className)}
    />
  );
}
