import { brandFill, type BrandIcon } from "@/lib/brand-icons";
import { cn } from "@/lib/utils";

/**
 * A brand's logo as an inline SVG: in its own colour (or the text colour if near-black),
 * or in the current text colour with `mono`.
 */
export function BrandMark({ icon, className, mono = false }: { icon: BrandIcon; className?: string; mono?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("size-5", className)}
      fill={mono ? "currentColor" : brandFill(icon.hex)}
    >
      <path d={icon.path} />
    </svg>
  );
}
