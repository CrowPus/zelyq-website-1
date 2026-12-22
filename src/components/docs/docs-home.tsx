import { ArrowRightIcon, CloudIcon, type LucideIcon, ServerIcon } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/brand-mark";
import { CopyButton } from "@/components/copy-button";
import { DocsSearchButton } from "@/components/docs/docs-search";
import { siteConfig } from "@/config/site";
import { docHref } from "@/content/docs-nav";
import { stacks } from "@/content/stacks";
import { brandIcons } from "@/lib/brand-icons";
import { getDoc } from "@/lib/docs/load";

const starts: { slug: string; icon: LucideIcon; title: string; text: string; meta: string }[] = [
  { slug: "quickstart", icon: CloudIcon, title: "Start on Zelyq Cloud", text: "Create an account, connect a model and build. Nothing to install.", meta: "app.zelyq.dev" },
  { slug: "installation", icon: ServerIcon, title: "Install it yourself", text: "Run Zelyq on your computer, or on a server for your team.", meta: "Node 20.12+, pnpm 9 or Docker" },
];

/** What people come for, by what they want to do. Titles are the pages' own. */
const areas: { title: string; line: string; slugs: string[] }[] = [
  { title: "Build", line: "Make an app with the agent, in real files.", slugs: ["apps", "stacks", "requests", "modes", "commands", "studio-images"] },
  { title: "Secure", line: "Keep keys safe and decide who may do what.", slugs: ["vault", "variables", "service-keys", "teams", "security"] },
  { title: "Ship", line: "Test every change and run it on your machines.", slugs: ["pipelines", "pipeline-triggers", "runners", "deployments", "domains", "rollback", "ops"] },
];

const more: { title: string; slugs: string[] }[] = [
  { title: "Integrate", slugs: ["github", "supabase", "figma", "connected-services", "agents", "api"] },
  { title: "Self-host", slugs: ["self-hosting", "server", "https", "isolation", "backups", "upgrading"] },
  { title: "Reference", slugs: ["configuration", "pipeline-file", "deploy-step", "mcp-servers", "admin-api", "architecture"] },
  { title: "Help", slugs: ["troubleshooting", "glossary", "tutorial", "community"] },
];

const agentPrompt = `Read ${siteConfig.url}/llms.txt, then help me set up a Zelyq pipeline that tests this project and deploys it to my own server.`;

export function DocsHome() {
  return (
    <div>
      <section className="px-5 py-14 sm:px-10 lg:py-20">
        <h1 className="text-4xl font-semibold sm:text-5xl">Zelyq documentation</h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Build an app with an agent, keep its secrets safe, and ship it to machines you own.
        </p>
        <div className="mt-8">
          <DocsSearchButton large />
        </div>
      </section>

      <section aria-label="Start" className="grid border-t md:grid-cols-2 md:divide-x">
        {starts.map((s) => (
          <Link key={s.slug} href={docHref(s.slug)} className="group flex flex-col px-5 py-8 transition-colors hover:bg-muted max-md:border-b sm:p-10">
            <s.icon aria-hidden="true" className="size-6 text-primary" />
            <span className="mt-5 flex items-center gap-2 text-xl font-semibold tracking-tight">
              {s.title}
              <ArrowRightIcon aria-hidden="true" className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
            </span>
            <span className="mt-2 max-w-sm leading-7 text-muted-foreground">{s.text}</span>
            <span className="mt-6 font-mono text-xs text-muted-foreground">{s.meta}</span>
          </Link>
        ))}
      </section>

      <Block title="Start from a stack" line="Five complete starting projects. The code is ordinary and stays yours." href={docHref("stacks")} link="Compare them">
        <ul className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {stacks.map((s) => (
            <li key={s.id} className="flex bg-card">
              <Link href={`/docs/stacks#${stackAnchor[s.id]}` as Route} className="flex flex-1 flex-col p-5 transition-colors hover:bg-muted">
                <span className="flex h-7 gap-2">
                  {s.icons.map((i) => (brandIcons[i] ? <BrandMark key={i} icon={brandIcons[i]} className="size-6" /> : null))}
                </span>
                <span className="mt-4 font-medium">{s.name}</span>
                <span className="mt-1 text-sm leading-6 text-muted-foreground">{s.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Block>

      <section aria-label="Product" className="grid border-t lg:grid-cols-3 lg:divide-x">
        {areas.map((a) => (
          <div key={a.title} className="px-5 py-8 max-lg:border-b sm:p-10">
            <h2 className="text-xl font-semibold">{a.title}</h2>
            <p className="mt-1.5 leading-7 text-muted-foreground">{a.line}</p>
            <PageList slugs={a.slugs} />
          </div>
        ))}
      </section>

      <Block
        title="Learn it once, end to end"
        line="Keep a secret, test an app, deploy it to your own machine, roll it back, and run it on every push."
        href={docHref("tutorial")}
        link="Follow the walk-through"
      />

      <Block
        title="Using an AI tool?"
        line="Connect the docs MCP server, or give your assistant this prompt. Every page is also plain Markdown, listed in one file."
        href={docHref("ai-tools")}
        link="Connect your AI tool"
      >
        <div className="relative rounded-lg border bg-terminal py-4 pr-12 pl-5 font-mono text-[13px] leading-relaxed text-terminal-foreground">
          {agentPrompt}
          <CopyButton text={agentPrompt} label="Copy the prompt" className="absolute top-2.5 right-2" />
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          The MCP server is at <code className="font-mono text-foreground">{siteConfig.url}/mcp</code>, and{" "}
          <a href="/llms.txt" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-primary">
            llms.txt
          </a>{" "}
          lists the pages. To let your tool work on your Zelyq apps, create an{" "}
          <Link href="/docs/agents" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-primary">
            outside agent
          </Link>
          .
        </p>
      </Block>

      <section aria-label="More" className="grid border-t sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
        {more.map((m) => (
          <div key={m.title} className="px-5 py-8 sm:p-10">
            <h2 className="text-lg font-semibold">{m.title}</h2>
            <PageList slugs={m.slugs} />
          </div>
        ))}
      </section>
    </div>
  );
}

const stackAnchor: Record<(typeof stacks)[number]["id"], string> = {
  "vite-react": "react--vite",
  nextjs: "nextjs",
  "expo-react-native": "expo",
  "react-fastapi": "react--python-backend",
  nestjs: "nestjs-api",
};

function PageList({ slugs }: { slugs: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {slugs.map((slug) => (
        <li key={slug}>
          <Link href={docHref(slug)} className="text-foreground/85 underline decoration-transparent underline-offset-4 transition-colors hover:text-primary hover:decoration-primary/40">
            {getDoc(slug)!.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Block({ title, line, href, link, children }: { title: string; line: string; href?: Route; link?: string; children?: ReactNode }) {
  return (
    <section className="border-t px-5 py-10 sm:px-10 lg:py-12">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div className="max-w-xl">
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="mt-1.5 leading-7 text-muted-foreground">{line}</p>
        </div>
        {href ? (
          <Link href={href} className="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
            {link} <ArrowRightIcon aria-hidden="true" className="size-3.5" />
          </Link>
        ) : null}
      </div>
      {children ? <div className="mt-6">{children}</div> : null}
    </section>
  );
}
