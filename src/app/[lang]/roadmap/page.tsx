import { ArrowUpRightIcon, CheckIcon, CircleDashedIcon, CircleIcon } from "lucide-react";
import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { roadmap, roadmapProgress, type RoadmapStatus } from "@/content/community";
import { alternates, pageLocale } from "@/i18n/server";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[lang]/roadmap">): Promise<Metadata> {
  const { lang, t } = await pageLocale(params);
  return { title: t("Roadmap"), description: t("Where Zelyq is going: direction, not dates."), alternates: alternates(lang, "/roadmap") };
}

const statusMeta: Record<RoadmapStatus, { label: string; icon: typeof CircleIcon; cls: string }> = {
  done: { label: "Done", icon: CheckIcon, cls: "text-primary" },
  partial: { label: "In progress", icon: CircleDashedIcon, cls: "text-chart-3" },
  planned: { label: "Planned", icon: CircleIcon, cls: "text-muted-foreground" },
};

export default async function RoadmapPage({ params }: PageProps<"/[lang]/roadmap">) {
  const { t } = await pageLocale(params);
  const p = roadmapProgress();
  const pct = (n: number) => `${(n / p.total) * 100}%`;
  return (
    <>
      <PageHero
        eyebrow={t("Roadmap")}
        title={t("Direction, not dates.")}
        body={t(
          "An agent you can't measure, review or undo isn't something a team can adopt. So quality comes first, then the change record, then shipping.",
        )}
      >
        <Button asChild size="lg" variant="outline">
          <a href={siteConfig.links.roadmapFile} target="_blank" rel="noreferrer">
            {t("Full roadmap on GitHub")} <ArrowUpRightIcon />
          </a>
        </Button>
      </PageHero>

      <div className="border-t px-5 py-8 sm:px-10 lg:px-14">
        <div className="flex h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
          <div className="bg-primary" style={{ width: pct(p.done) }} />
          <div className="bg-chart-3" style={{ width: pct(p.partial) }} />
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-muted-foreground">
          {(["done", "partial", "planned"] as const).map((s) => {
            const M = statusMeta[s];
            return (
              <li key={s} className="flex items-center gap-1.5">
                <M.icon className={cn("size-3.5", M.cls)} />
                {t(M.label)} {p[s]}
              </li>
            );
          })}
        </ul>
      </div>

      {roadmap.map((stage, i) => (
        <section key={stage.stage} className="grid border-t lg:grid-cols-[300px_1fr] lg:divide-x">
          <header className="px-5 pt-10 sm:px-10 lg:py-12 lg:pl-14">
            <p className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
            <h2 className="mt-2 text-2xl font-semibold">{t(stage.title)}</h2>
            <p className="label-mono mt-2 text-primary">{t(stage.stage)}</p>
          </header>
          <ul className="divide-y px-5 pt-4 pb-10 sm:px-10 lg:py-8 lg:pr-14">
            {stage.items.map((item) => {
              const M = statusMeta[item.status];
              return (
                <li key={item.label} className="flex items-center justify-between gap-4 py-4">
                  <span className={item.status === "planned" ? "text-muted-foreground" : undefined}>{t(item.label)}</span>
                  <span className={cn("flex shrink-0 items-center gap-1.5 font-mono text-xs", M.cls)}>
                    <M.icon className="size-3.5" /> {t(M.label)}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <div className="flex flex-col gap-4 border-t px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
        <p className="max-w-2xl text-muted-foreground">
          {t("Anything here is open to a pull request. Comment on the issue first, so two people don't build the same thing.")}
        </p>
        <a
          href={siteConfig.links.issues}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[13px] text-muted-foreground hover:text-foreground"
        >
          {t("Open issues")} <ArrowUpRightIcon className="size-3.5" />
        </a>
      </div>
    </>
  );
}
