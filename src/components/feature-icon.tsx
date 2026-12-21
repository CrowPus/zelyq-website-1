import {
  BotIcon,
  GitBranchIcon,
  ImageIcon,
  KeyRoundIcon,
  RocketIcon,
  ServerCogIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react";
import type { FeatureSlug } from "@/content/features";
import { cn } from "@/lib/utils";

export const featureIcons: Record<FeatureSlug, LucideIcon> = {
  apps: BotIcon,
  vault: KeyRoundIcon,
  pipelines: GitBranchIcon,
  deployments: RocketIcon,
  ops: ServerCogIcon,
  studio: ImageIcon,
  teams: UsersIcon,
};

/** A feature's icon in a small bordered square. */
export function FeatureIcon({ slug, className }: { slug: FeatureSlug; className?: string }) {
  const Icon = featureIcons[slug];
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-md border bg-background text-foreground",
        className,
      )}
    >
      <Icon className="size-[18px]" strokeWidth={1.75} />
    </span>
  );
}
