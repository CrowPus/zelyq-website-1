import Image from "next/image";
import { cn } from "@/lib/utils";

/** The Zelyq mark (public/logo.png, transparent). */
export function LogoMark({ className, size = 28 }: { className?: string; size?: number }) {
  return (
    <Image src="/logo.png" alt="" width={size} height={size} priority className={cn("shrink-0", className)} />
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark />
      <span className="font-heading text-lg font-semibold tracking-tight">Zelyq</span>
    </span>
  );
}
