import { CheckIcon, FileIcon, FolderIcon, LockIcon, RotateCcwIcon, ShieldCheckIcon } from "lucide-react";
import { MockWindow } from "@/components/mock-window";
import type { FeatureSlug } from "@/content/features";
import { cn } from "@/lib/utils";

/**
 * An illustrative product mockup for each feature page, drawn in code.
 * The data shown is example data, not real output.
 */
export function FeatureMockup({ slug }: { slug: FeatureSlug }) {
  switch (slug) {
    case "apps":
      return <AppsMock />;
    case "vault":
      return <VaultMock />;
    case "pipelines":
      return <PipelinesMock />;
    case "deployments":
      return <DeploymentsMock />;
    case "studio":
      return <StudioMock />;
    case "teams":
      return <TeamsMock />;
    case "ops":
      return null; // Ops always has a real screenshot.
  }
}

const mono = "font-mono text-[12px] leading-relaxed sm:text-[13px]";

function AppsMock() {
  const tree = [
    { d: 0, dir: true, n: "src" },
    { d: 1, dir: true, n: "app" },
    { d: 2, dir: false, n: "page.tsx", hot: true },
    { d: 2, dir: false, n: "layout.tsx" },
    { d: 1, dir: true, n: "lib" },
    { d: 2, dir: false, n: "bookings.ts", hot: true },
    { d: 0, dir: false, n: "package.json" },
  ];
  return (
    <MockWindow title="zelyq · apps · barber-booking">
      <div className="grid gap-4 sm:grid-cols-[150px_1fr]">
        <ul className={cn(mono, "hidden space-y-1 border-r border-white/10 pr-3 sm:block")}>
          {tree.map((t) => (
            <li key={t.n} className="flex items-center gap-1.5" style={{ paddingLeft: t.d * 12 }}>
              {t.dir ? <FolderIcon className="size-3.5 text-primary" /> : <FileIcon className="size-3.5 opacity-50" />}
              <span className={t.hot ? "text-primary" : "opacity-75"}>{t.n}</span>
            </li>
          ))}
        </ul>
        <div className={cn(mono, "space-y-2.5")}>
          <p className="rounded-lg bg-white/5 p-2.5">
            <span className="opacity-50">you › </span>Add a calendar so customers can pick a slot.
          </p>
          <p className="opacity-80">Plan: add a slot picker, store bookings, block taken slots.</p>
          <p><span className="text-primary">●</span> edited src/app/page.tsx</p>
          <p><span className="text-primary">●</span> wrote  src/lib/bookings.ts</p>
          <p><span className="text-primary">●</span> typecheck ✓ · build ✓</p>
          <div className="flex items-center justify-between rounded-lg border border-white/10 px-2.5 py-2">
            <span className="text-primary">Preview ready</span>
            <span className="flex items-center gap-1 opacity-60">
              <RotateCcwIcon className="size-3" /> revert turn
            </span>
          </div>
        </div>
      </div>
    </MockWindow>
  );
}

function VaultMock() {
  const rows = [
    { n: "STRIPE_KEY", v: 4, p: true, used: "barber-booking" },
    { n: "DATABASE_URL", v: 2, p: true, used: "3 apps" },
    { n: "OPENAI_API_KEY", v: 1, p: false, used: "studio" },
    { n: "SLACK_WEBHOOK", v: 3, p: false, used: "deploy-prod" },
  ];
  return (
    <MockWindow title="zelyq · vault">
      <table className={cn(mono, "w-full")}>
        <thead className="text-left opacity-50">
          <tr>
            <th className="pb-2 font-normal">name</th>
            <th className="pb-2 font-normal">value</th>
            <th className="hidden pb-2 font-normal sm:table-cell">ver</th>
            <th className="hidden pb-2 font-normal sm:table-cell">used by</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.n} className="border-t border-white/10">
              <td className="py-2.5">
                <span className="flex items-center gap-1.5">
                  {r.p ? <LockIcon className="size-3 text-primary" /> : <span className="w-3" />}
                  {r.n}
                </span>
              </td>
              <td className="py-2.5 opacity-50">••••••••</td>
              <td className="hidden py-2.5 opacity-70 sm:table-cell">v{r.v}</td>
              <td className="hidden py-2.5 opacity-70 sm:table-cell">{r.used}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={cn(mono, "mt-4 rounded-lg bg-white/5 p-2.5")}>
        <span className="opacity-50">app reads </span>
        <span className="text-primary">vault://STRIPE_KEY</span>
        <span className="opacity-50"> at run time</span>
      </p>
    </MockWindow>
  );
}

function PipelinesMock() {
  // The pipeline format from the Zelyq README.
  const yaml: [string, string][] = [
    ["name: ", "Shop"],
    ["runs-on: ", "local"],
    ["stages:", ""],
    ["  - name: ", "Test"],
    ["    matrix: ", "{ node: [20, 22] }"],
    ["    steps:", ""],
    ["      - run: ", "npm ci && npm test"],
    ["  - name: ", "Deploy"],
    ["    steps:", ""],
    ["      - deploy: ", "{ to: production }"],
  ];
  const stages = [
    { n: "Test · node 20", s: "ok" },
    { n: "Test · node 22", s: "ok" },
    { n: "Deploy → production", s: "run" },
  ];
  return (
    <MockWindow title="zelyq · pipelines · ci.yml">
      <div className="grid gap-5 sm:grid-cols-2">
        <pre className={cn(mono, "overflow-x-auto")}>
          {yaml.map(([k, v]) => (
            <div key={k + v}>
              <span className="opacity-60">{k}</span>
              <span className="text-primary">{v}</span>
            </div>
          ))}
        </pre>
        <ul className={cn(mono, "space-y-2")}>
          {stages.map((s) => (
            <li key={s.n} className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2">
              {s.n}
              {s.s === "ok" ? (
                <CheckIcon className="size-4 text-primary" />
              ) : (
                <span className="size-3 animate-pulse rounded-full bg-[oklch(0.82_0.15_85)]" />
              )}
            </li>
          ))}
          <li className="pt-1 opacity-60">JUnit · 148 passed · 0 failed</li>
        </ul>
      </div>
    </MockWindow>
  );
}

function DeploymentsMock() {
  const envs = [
    { env: "staging", ver: "v1.8.0", state: "healthy" },
    { env: "production", ver: "v1.7.2", state: "healthy" },
  ];
  const history = [
    { v: "v1.8.0", note: "health check failed → rolled back", bad: true },
    { v: "v1.7.2", note: "live · approved", bad: false },
    { v: "v1.7.1", note: "good", bad: false },
    { v: "v1.7.0", note: "good", bad: false },
  ];
  return (
    <MockWindow title="zelyq · deployments · barber-booking">
      <div className={cn(mono, "grid gap-3 sm:grid-cols-2")}>
        {envs.map((e) => (
          <div key={e.env} className="rounded-lg border border-white/10 p-3">
            <p className="opacity-50">{e.env}</p>
            <p className="mt-1 text-base">{e.ver}</p>
            <p className="mt-1 flex items-center gap-1.5 text-primary">
              <ShieldCheckIcon className="size-3.5" /> {e.state}
            </p>
          </div>
        ))}
      </div>
      <p className={cn(mono, "mt-5 mb-2 opacity-50")}>production history</p>
      <ul className={cn(mono, "space-y-1.5")}>
        {history.map((h) => (
          <li key={h.v} className="flex items-center justify-between gap-3">
            <span className={h.bad ? "line-through opacity-50" : ""}>{h.v}</span>
            <span className={h.bad ? "text-[oklch(0.72_0.17_25)]" : "opacity-70"}>{h.note}</span>
          </li>
        ))}
      </ul>
    </MockWindow>
  );
}

function StudioMock() {
  const tiles = [
    "from-primary/70 to-chart-2/60",
    "from-chart-3/70 to-chart-5/60",
    "from-chart-4/70 to-chart-2/60",
    "from-chart-5/60 to-chart-4/70",
    "from-chart-2/70 to-primary/50",
    "from-chart-3/60 to-primary/60",
  ];
  return (
    <MockWindow title="zelyq · studio">
      <p className={cn(mono, "rounded-lg bg-white/5 p-2.5")}>
        <span className="opacity-50">prompt › </span>warm hero photo of a modern barbershop, morning light
      </p>
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        {tiles.map((t, i) => (
          <div key={t} className={cn("aspect-square rounded-lg bg-gradient-to-br", t, i === 0 && "ring-2 ring-primary")} />
        ))}
      </div>
      <p className={cn(mono, "mt-4 flex items-center justify-between")}>
        <span className="opacity-60">image · your OpenAI key</span>
        <span className="text-primary">place in app →</span>
      </p>
    </MockWindow>
  );
}

function TeamsMock() {
  const people = [
    { n: "Mohamed", r: "owner" },
    { n: "Aisha", r: "admin" },
    { n: "Lukas", r: "editor" },
    { n: "ci-agent", r: "scoped key" },
  ];
  const log = [
    "Lukas ran pipeline ci.yml",
    "Aisha approved deploy v1.7.2",
    "ci-agent edited src/app/page.tsx",
  ];
  return (
    <MockWindow title="zelyq · team">
      <ul className={cn(mono, "space-y-2")}>
        {people.map((p) => (
          <li key={p.n} className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span className="flex size-6 items-center justify-center rounded-full bg-white/10 text-[11px]">
                {p.n.charAt(0).toUpperCase()}
              </span>
              {p.n}
            </span>
            <span className="rounded-md bg-white/5 px-2 py-0.5 text-primary">{p.r}</span>
          </li>
        ))}
      </ul>
      <p className={cn(mono, "mt-5 mb-2 opacity-50")}>activity</p>
      <ul className={cn(mono, "space-y-1 opacity-75")}>
        {log.map((l) => (
          <li key={l}>· {l}</li>
        ))}
      </ul>
    </MockWindow>
  );
}
