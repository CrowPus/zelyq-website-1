import Image from "next/image";
import { BrandMark } from "@/components/brand-mark";
import type { Integration } from "@/content/integrations";
import { brandIcons } from "@/lib/brand-icons";
import { cn } from "@/lib/utils";

const tile =
  "flex size-11 shrink-0 items-center justify-center rounded-md border bg-background text-foreground";

/**
 * A service's square tile with its logo: an SVG you placed in public/integrations/<slug>.svg
 * (`logo: true`), else its Simple Icons mark, else a lettermark in its colour.
 */
export function IntegrationTile({ integration, className }: { integration: Integration; className?: string }) {
  if (integration.logo) {
    return (
      <span className={cn(tile, className)}>
        <Image src={`/integrations/${integration.slug}.svg`} alt="" width={22} height={22} />
      </span>
    );
  }
  const icon = brandIcons[integration.slug];
  if (icon) {
    return (
      <span className={cn(tile, className)}>
        <BrandMark icon={icon} className="size-[22px]" />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn(tile, "border-0 font-heading text-base font-semibold text-white", className)}
      style={{ backgroundColor: integration.color }}
    >
      {integration.mark}
    </span>
  );
}
