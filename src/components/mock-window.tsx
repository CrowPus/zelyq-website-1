import { cn } from "@/lib/utils";

/** A dark app-window frame for the product mockups on feature pages. */
export function MockWindow({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border bg-terminal text-terminal-foreground",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[oklch(0.7_0.19_25)]" />
        <span className="size-2.5 rounded-full bg-[oklch(0.82_0.15_85)]" />
        <span className="size-2.5 rounded-full bg-[oklch(0.78_0.17_150)]" />
        <span className="ml-3 truncate font-mono text-xs text-terminal-foreground/50">{title}</span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}
