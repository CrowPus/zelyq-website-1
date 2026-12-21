import { CheckIcon, FilmIcon, ImageIcon, LockIcon, RotateCcwIcon, ShieldIcon } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { featureIcons } from "@/components/feature-icon";
import { Rich } from "@/components/rich";
import { Section, SectionIntro } from "@/components/section";
import { featureList, type FeatureSlug } from "@/content/features";
import type { Locale } from "@/i18n/config";
import { lhref } from "@/i18n/link";
import { getT, type T } from "@/i18n/translate";
import { cn } from "@/lib/utils";

/**
 * The platform as a bento: each part a card with one sentence (its key phrase brought forward)
 * and a small drawing of what it actually does. Drawings are code, not screenshots, and carry
 * almost no words, so they read the same in every language. Apps gets the wide card.
 */
export function PlatformBento({ lang }: { lang: Locale }) {
  const t = getT(lang);
  const card = (slug: FeatureSlug) => featureList.find((f) => f.slug === slug)!;
  const cards: { slug: FeatureSlug; text: string; art: React.ReactNode; className?: string; wide?: boolean }[] = [
    {
      slug: "apps",
      wide: true,
      className: "lg:col-span-2",
      text: t("Describe it in a sentence. **The agent builds it in real files**, checks its work and keeps every turn undoable."),
      art: <AppsArt />,
    },
    { slug: "vault", text: t("**Encrypted secrets** that your apps and pipelines read at run time, by name."), art: <VaultArt /> },
    { slug: "pipelines", text: t("YAML pipelines in **throwaway containers or on your own machines**."), art: <PipelinesArt t={t} /> },
    { slug: "deployments", text: t("**Staging and production** on your own machines, with automatic rollback."), art: <DeploymentsArt /> },
    { slug: "ops", text: t("A DevOps engineer that **plans, waits for approval and proves every change**."), art: <OpsArt t={t} /> },
    { slug: "studio", text: t("Generate **images and video** for your apps, on your own provider keys."), art: <StudioArt /> },
    { slug: "teams", text: t("**Roles and an activity log** for the team, scoped keys for outside agents."), art: <TeamsArt /> },
  ];

  return (
    <Section id="platform" label={t("Platform")} link={{ href: lhref(lang, "/features"), text: t("All features") }}>
      <SectionIntro title={t("Everything between an idea and production.")} lead={t("Each part works on its own, and better with the rest.")} />
      <div className="mt-12 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => {
          const f = card(c.slug);
          const Icon = featureIcons[c.slug];
          return (
            <Link
              key={c.slug}
              href={lhref(lang, `/features/${c.slug}`) as Route}
              className={cn(
                "group relative flex min-h-[400px] flex-col overflow-hidden bg-background transition-colors hover:bg-[color-mix(in_oklch,var(--muted)_45%,var(--background))]",
                c.wide && "sm:col-span-2 lg:flex-row",
                c.className,
              )}
            >
              <div className={cn("relative z-10 p-7", c.wide && "lg:flex lg:w-[46%] lg:flex-col")}>
                <h3 className="flex items-center gap-2.5 text-[15px] font-medium">
                  <Icon className="size-4 text-muted-foreground transition-colors group-hover:text-primary" strokeWidth={1.75} />
                  {t(f.name)}
                </h3>
                <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                  <Rich text={c.text} />
                </p>
                {c.wide ? (
                  <ul className="mt-6 space-y-2 text-sm lg:mt-auto">
                    {[t("Architect Mode and Auto Mode"), t("Checks before “done”"), t("Revert any turn")].map((line) => (
                      <li key={line} className="flex items-center gap-2.5">
                        <CheckIcon className="size-4 text-primary" /> {line}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <div className={cn("relative mt-auto h-[210px] shrink-0", c.wide && "lg:mt-0 lg:h-auto lg:flex-1")}>{c.art}</div>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}

/* ── The drawings ─────────────────────────────────────────────────────────────────────── */

const panel = "rounded-md border bg-background/80 shadow-[0_1px_0_0_color-mix(in_oklch,var(--foreground)_4%,transparent)]";
const mono = "font-mono text-[11px] leading-none";
/** A line of code, drawn as a bar: width in %, tone by kind. */
const Bar = ({ w, tone = "muted", indent = 0 }: { w: number; tone?: "muted" | "primary" | "warm" | "violet"; indent?: number }) => (
  <span
    className={cn(
      "block h-[7px] rounded-full",
      tone === "muted" && "bg-foreground/12",
      tone === "primary" && "bg-primary/55",
      tone === "warm" && "bg-chart-3/50",
      tone === "violet" && "bg-chart-4/50",
    )}
    style={{ width: `${w}%`, marginLeft: indent * 14 }}
  />
);

/** Apps: an editor where the agent is writing a file, with the checks that run before it reports back. */
function AppsArt() {
  const files = [
    { name: "app/", dir: true },
    { name: "page.tsx", active: true },
    { name: "layout.tsx" },
    { name: "api/", dir: true },
    { name: "route.ts" },
    { name: "package.json" },
  ];
  const lines: [number, Parameters<typeof Bar>[0]["tone"], number][] = [
    [38, "violet", 0],
    [62, "muted", 0],
    [0, "muted", 0],
    [44, "primary", 0],
    [70, "muted", 1],
    [52, "warm", 2],
    [64, "muted", 2],
    [30, "muted", 1],
    [48, "primary", 1],
    [18, "muted", 0],
  ];
  return (
    <div className="absolute inset-0 overflow-hidden px-7 pb-0 lg:py-8 lg:pr-0 lg:pl-2">
      <div className={cn(panel, "flex h-full min-h-[200px] translate-y-2 flex-col overflow-hidden rounded-b-none lg:translate-x-2 lg:translate-y-0 lg:rounded-r-none")}>
        <div className="flex items-center gap-1.5 border-b px-3 py-2.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full bg-foreground/15" />
          ))}
          <span className={cn(mono, "ml-3 rounded border-x border-t bg-muted/60 px-2 py-1 text-foreground/80")}>page.tsx</span>
        </div>
        <div className="flex flex-1">
          <ul className={cn(mono, "hidden w-32 shrink-0 space-y-2.5 border-r py-3 pl-3 text-muted-foreground sm:block")}>
            {files.map((f) => (
              <li key={f.name} className={cn(!f.dir && "pl-3", f.active && "text-foreground")}>
                {f.name}
              </li>
            ))}
          </ul>
          <div className="flex-1 space-y-[9px] py-3.5 pr-4 pl-4">
            {lines.map(([w, tone, indent], i) => (w ? <Bar key={i} w={w} tone={tone} indent={indent} /> : <span key={i} className="block h-[7px]" />))}
            <span className="flex items-center gap-1" style={{ marginLeft: 14 }}>
              <Bar w={22} tone="primary" />
              <span className="h-3 w-[2px] bg-primary motion-safe:animate-pulse" />
            </span>
          </div>
        </div>
        <div className={cn(mono, "flex flex-wrap items-center gap-x-4 gap-y-2 border-t px-3 py-2.5 text-muted-foreground")}>
          <span className="flex items-center gap-1.5">
            <CheckIcon className="size-3 text-emerald-500" /> typecheck
          </span>
          <span className="flex items-center gap-1.5">
            <CheckIcon className="size-3 text-emerald-500" /> build
          </span>
          <span className="flex items-center gap-1.5">
            <RotateCcwIcon className="size-3" /> turn 4
          </span>
        </div>
      </div>
    </div>
  );
}

/** Vault: secrets by name, values never shown, each with its version. */
function VaultArt() {
  const rows = [
    { name: "STRIPE_KEY", v: 3, guard: true },
    { name: "DATABASE_URL", v: 1 },
    { name: "OPENAI_KEY", v: 2 },
  ];
  return (
    <div className="absolute inset-x-7 top-2 bottom-6">
      <div className={cn(panel, "divide-y")}>
        {rows.map((r) => (
          <div key={r.name} className={cn(mono, "flex items-center gap-2 px-3 py-3")}>
            <LockIcon className="size-3 shrink-0 text-muted-foreground" />
            <span className="min-w-0 truncate text-foreground/85">{r.name}</span>
            {r.guard ? <ShieldIcon className="size-3 shrink-0 text-primary" /> : null}
            <span className="ml-auto shrink-0 text-muted-foreground/70">••••</span>
            <span className="shrink-0 rounded border px-1 py-0.5 text-muted-foreground">v{r.v}</span>
          </div>
        ))}
      </div>
      <div className={cn(mono, "mt-3 inline-flex rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1.5 text-primary")}>
        vault://STRIPE_KEY
      </div>
    </div>
  );
}

/** Pipelines: a run going through its stages. */
function PipelinesArt({ t }: { t: T }) {
  const stages = [
    { label: t("Approve"), time: "0:02", state: "done" },
    { label: t("Set up"), time: "0:41", state: "done" },
    { label: t("Test"), time: "1:12", state: "running" },
    { label: t("Deploy"), time: "", state: "waiting" },
  ] as const;
  return (
    <div className="absolute inset-x-7 top-1 bottom-6">
      <ol className="relative space-y-2 before:absolute before:top-3 before:bottom-3 before:left-[9px] before:w-px before:bg-border">
        {stages.map((s) => (
          <li key={s.label} className={cn(panel, "relative flex items-center gap-3 px-3 py-2")}>
            <span
              className={cn(
                "relative -ml-[1px] flex size-[19px] shrink-0 items-center justify-center rounded-full border bg-background",
                s.state === "done" && "border-emerald-500/50 text-emerald-500",
                s.state === "running" && "border-primary/60",
              )}
            >
              {s.state === "done" ? <CheckIcon className="size-3" /> : null}
              {s.state === "running" ? (
                <span className="size-[11px] rounded-full border-2 border-primary/25 border-t-primary motion-safe:animate-spin" />
              ) : null}
            </span>
            <span className={cn("truncate text-[13px]", s.state === "waiting" ? "text-muted-foreground" : "text-foreground/90")}>{s.label}</span>
            <span className={cn(mono, "ml-auto text-muted-foreground")}>{s.time}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Deployments: the image tested on staging, promoted to production; the last good one ready to come back. */
function DeploymentsArt() {
  const env = (name: string, version: string, live: boolean) => (
    <div className={cn(panel, "flex items-center gap-2.5 px-3 py-3")}>
      <span className={cn("size-2 rounded-full", live ? "bg-emerald-500 shadow-[0_0_0_3px_color-mix(in_oklch,var(--color-emerald-500)_20%,transparent)]" : "bg-foreground/25")} />
      <span className={cn(mono, "text-foreground/85")}>{name}</span>
      <span className={cn(mono, "ml-auto rounded border px-1.5 py-1 text-muted-foreground")}>{version}</span>
    </div>
  );
  return (
    <div className="absolute inset-x-7 top-1 bottom-6 flex flex-col">
      {env("staging", "a4f2c1", true)}
      <div className="relative flex flex-1 items-center justify-center">
        <span className="absolute inset-y-1 left-1/2 w-px bg-gradient-to-b from-emerald-500/50 to-primary/60" />
        <span className={cn(mono, "relative rounded-full border bg-background px-2.5 py-1.5 text-muted-foreground")}>promote a4f2c1</span>
      </div>
      {env("production", "a4f2c1", true)}
      <div className={cn(mono, "mt-2.5 flex items-center gap-1.5 pl-1 text-muted-foreground")}>
        <RotateCcwIcon className="size-3" /> 9be07d
      </div>
    </div>
  );
}

/** Ops: you ask, it answers with a plan of exact steps, and waits for your approval. */
function OpsArt({ t }: { t: T }) {
  return (
    <div className="absolute inset-x-7 top-0 bottom-6 flex flex-col gap-2.5">
      <div className="ml-auto w-[68%] space-y-2 rounded-lg rounded-br-sm bg-primary/15 px-3 py-2.5">
        <Bar w={92} tone="primary" />
        <Bar w={56} tone="primary" />
      </div>
      <div className={cn(panel, "w-[88%] space-y-2.5 rounded-bl-sm px-3 py-3")}>
        {[78, 64, 84].map((w, i) => (
          <div key={w} className="flex items-center gap-2.5">
            <span className={cn(mono, "w-3 text-muted-foreground")}>{i + 1}</span>
            <Bar w={w} />
          </div>
        ))}
        <div className="flex justify-end pt-1">
          <span className="rounded-md bg-primary px-2.5 py-1.5 text-[11px] leading-none font-medium text-primary-foreground">{t("Approve")}</span>
        </div>
      </div>
    </div>
  );
}

/** Studio: a library of generated images and clips. */
function StudioArt() {
  const tiles = [
    "from-primary/45 to-chart-2/25",
    "",
    "from-chart-4/45 to-primary/20",
    "film",
    "from-chart-3/40 to-chart-5/25",
    "from-chart-2/40 to-chart-4/25",
    "film",
    "",
  ];
  return (
    <div className="absolute inset-x-7 top-1 bottom-0 [mask-image:linear-gradient(to_bottom,black_65%,transparent)]">
      <div className="grid grid-cols-4 gap-2.5">
        {tiles.map((g, i) => (
          <div
            key={i}
            className={cn(
              "flex aspect-square items-center justify-center rounded-md border",
              g && g !== "film" ? cn("bg-gradient-to-br", g) : "bg-muted/40 text-muted-foreground",
            )}
          >
            {g === "film" ? <FilmIcon className="size-4" strokeWidth={1.5} /> : g ? null : <ImageIcon className="size-4" strokeWidth={1.5} />}
          </div>
        ))}
      </div>
      <div className={cn(mono, "mt-3 flex gap-2 text-muted-foreground")}>
        <span className="rounded-full border px-2 py-1">/video</span>
        <span className="rounded-full border px-2 py-1">/cinematic</span>
      </div>
    </div>
  );
}

/** Teams: who can do what, and a record of what they did. */
function TeamsArt() {
  const people = [
    { initials: "AK", role: "owner", tone: "bg-primary/25 text-primary" },
    { initials: "MB", role: "admin", tone: "bg-chart-4/25 text-chart-4" },
    { initials: "SL", role: "editor", tone: "bg-chart-3/25 text-chart-3" },
    { initials: "RT", role: "viewer", tone: "bg-chart-2/25 text-chart-2" },
  ];
  return (
    <div className="absolute inset-x-7 top-1 bottom-0 [mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
      <div className={cn(panel, "divide-y")}>
        {people.map((p, i) => (
          <div key={p.initials} className="flex items-center gap-2.5 px-3 py-2.5">
            <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold", p.tone)}>{p.initials}</span>
            <Bar w={[46, 38, 52, 34][i] ?? 40} />
            <span className={cn(mono, "ml-auto rounded border px-1.5 py-1 text-muted-foreground")}>{p.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
