import Image from "next/image";
import { screenshotSrc, screenshots, type ScreenshotName } from "@/content/screenshots";
import { cn } from "@/lib/utils";

/**
 * A product screenshot. The light capture shows in light mode and the dark one in dark mode,
 * switched by CSS so there's no flash. Pass `alt` to give the description in the page's language.
 */
export function Screenshot({
  name,
  alt,
  priority = false,
  sizes = "(min-width: 1180px) 1100px, 100vw",
  className,
}: {
  name: ScreenshotName;
  alt?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const s = screenshots[name];
  const text = alt ?? s.alt;
  return (
    <figure className={cn("overflow-hidden rounded-lg border bg-card", className)}>
      <Image
        src={screenshotSrc(name, "light")}
        alt={text}
        width={s.light.w}
        height={s.light.h}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full dark:hidden"
      />
      <Image
        src={screenshotSrc(name, "dark")}
        alt={text}
        width={s.dark.w}
        height={s.dark.h}
        sizes={sizes}
        priority={priority}
        className="hidden h-auto w-full dark:block"
      />
    </figure>
  );
}
