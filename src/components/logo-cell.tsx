import { HashIcon } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { brandIcons } from "@/lib/brand-icons";
import { cn } from "@/lib/utils";

/**
 * One square cell of the integrations wall: the mark in grey, in its own colour on hover.
 * Slack has no published mark in Simple Icons, so it shows a hash.
 */
export function LogoCell({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const icon = brandIcons[slug];
  return (
    <div
      className={cn(
        "group/cell flex h-36 w-40 shrink-0 flex-col items-center justify-center gap-4 border-r bg-background transition-colors hover:bg-muted sm:w-44",
        className,
      )}
    >
      {icon ? (
        <span className="text-muted-foreground transition-colors group-hover/cell:text-foreground">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7 fill-current group-hover/cell:hidden">
            <path d={icon.path} />
          </svg>
          <BrandMark icon={icon} className="hidden size-7 group-hover/cell:block" />
        </span>
      ) : (
        <HashIcon className="size-7 text-muted-foreground transition-colors group-hover/cell:text-foreground" />
      )}
      <span className="text-[15px] font-medium text-muted-foreground transition-colors group-hover/cell:text-foreground">
        {name}
      </span>
    </div>
  );
}
