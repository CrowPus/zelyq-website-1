import { StarIcon } from "lucide-react";
import { GithubIcon } from "@/components/github-icon";
import { siteConfig } from "@/config/site";
import { formatStars, getGithubStars } from "@/lib/github-stars";
import { cn } from "@/lib/utils";

/** "GitHub ☆ Star | 15": opens the repository; the count is live, cached for an hour. */
export async function GithubStarButton({ label = "Star", className }: { label?: string; className?: string }) {
  const stars = await getGithubStars();
  return (
    <a
      href={siteConfig.links.github}
      target="_blank"
      rel="noreferrer"
      aria-label={stars === null ? `${label}: GitHub` : `${label}: GitHub (${stars})`}
      className={cn(
        "group inline-flex h-8 items-stretch overflow-hidden rounded-md border font-mono text-[13px] text-muted-foreground transition-colors hover:text-foreground",
        className,
      )}
    >
      <span className="flex items-center gap-1.5 px-2.5 transition-colors group-hover:bg-muted">
        <GithubIcon className="size-3.5" />
        <StarIcon className="size-3.5" />
        {label}
      </span>
      {stars === null ? null : (
        <span className="flex items-center border-l bg-muted/50 px-2.5 text-foreground tabular-nums">{formatStars(stars)}</span>
      )}
    </a>
  );
}
