import type { Route } from "next";

/**
 * The docs' order: sections (the tabs), groups (the sidebar's headings) and pages.
 * Each slug has a page in src/content/docs/<slug>.md; `title` here is its short name for menus.
 */
export type DocLink = { slug: string; title: string };
export type DocGroup = { title: string; pages: DocLink[] };
export type DocSection = { id: string; title: string; groups: DocGroup[] };

const p = (slug: string, title: string): DocLink => ({ slug, title });

export const docSections: DocSection[] = [
  {
    id: "start",
    title: "Get started",
    groups: [
      {
        title: "Start here",
        pages: [
          p("introduction", "What is Zelyq?"),
          p("quickstart", "Zelyq Cloud"),
          p("installation", "Install Zelyq"),
          p("models", "Connect a model"),
          p("first-app", "Your first app"),
        ],
      },
      { title: "Learn", pages: [p("tutorial", "From an app to production"), p("glossary", "Glossary")] },
      { title: "Help", pages: [p("ai-tools", "Docs in your AI tool"), p("troubleshooting", "Troubleshooting"), p("community", "Help and licence")] },
    ],
  },
  {
    id: "build",
    title: "Build",
    groups: [
      {
        title: "Apps",
        pages: [
          p("apps", "The app editor"),
          p("stacks", "Stacks"),
          p("requests", "Write good requests"),
          p("history", "Undo and history"),
          p("variables", "Variables"),
          p("attachments", "Attachments and voice"),
        ],
      },
      {
        title: "The agent",
        pages: [
          p("modes", "Modes"),
          p("specialists", "Specialists"),
          p("commands", "Commands"),
          p("cinematic", "Cinematic scroll"),
          p("skills", "Skills"),
        ],
      },
      { title: "Studio", pages: [p("studio-images", "Images"), p("studio-video", "Video")] },
      { title: "Your own AI tools", pages: [p("agents", "Outside agents")] },
    ],
  },
  {
    id: "secure",
    title: "Secure",
    groups: [
      { title: "Secrets", pages: [p("vault", "Vault"), p("service-keys", "Service keys")] },
      {
        title: "People",
        pages: [p("teams", "Teams and roles"), p("team-settings", "Team settings"), p("account", "Your account")],
      },
      { title: "Protection", pages: [p("security", "Security")] },
    ],
  },
  {
    id: "ship",
    title: "Ship",
    groups: [
      {
        title: "Pipelines",
        pages: [
          p("pipelines", "Overview"),
          p("pipeline-editor", "The editor"),
          p("pipeline-file", "The file"),
          p("pipeline-steps", "Steps"),
          p("pipeline-stages", "Stages and templates"),
          p("pipeline-inputs", "Inputs and chaining"),
          p("pipeline-results", "Outputs, services, tests"),
          p("pipeline-triggers", "Triggers"),
          p("runners", "Runners"),
          p("pipeline-plugins", "Plugins"),
        ],
      },
      {
        title: "Deployments",
        pages: [
          p("deployments", "Overview"),
          p("environments", "Environments"),
          p("deploy-step", "The deploy step"),
          p("domains", "Domains and HTTPS"),
          p("rollback", "Promote and roll back"),
        ],
      },
      {
        title: "Mobile apps",
        pages: [p("mobile-builds", "Build for phones"), p("app-stores", "App Store and Google Play")],
      },
      { title: "Operate", pages: [p("ops", "Ops"), p("notifications", "Notifications")] },
    ],
  },
  {
    id: "integrate",
    title: "Integrate",
    groups: [
      {
        title: "Services",
        pages: [
          p("integrations", "Overview"),
          p("github", "GitHub"),
          p("supabase", "Supabase"),
          p("figma", "Figma"),
          p("connected-services", "Other services"),
        ],
      },
      { title: "Build on Zelyq", pages: [p("api", "API and OAuth")] },
    ],
  },
  {
    id: "self-host",
    title: "Self-host",
    groups: [
      {
        title: "Run Zelyq",
        pages: [
          p("self-hosting", "Choose a set-up"),
          p("docker", "Docker Compose"),
          p("server", "On a server"),
          p("https", "HTTPS and proxies"),
          p("preview-domains", "Preview domains"),
        ],
      },
      {
        title: "Keep it safe",
        pages: [
          p("isolation", "Isolation"),
          p("strict-sandbox", "Strict sandbox"),
          p("single-sign-on", "Single sign-on"),
          p("backups", "Backups"),
          p("upgrading", "Upgrade"),
        ],
      },
      {
        title: "Administer",
        pages: [
          p("server-settings", "Server settings"),
          p("storage", "Storage"),
          p("managed-mode", "Managed mode"),
        ],
      },
    ],
  },
  {
    id: "reference",
    title: "Reference",
    groups: [
      { title: "Settings", pages: [p("configuration", "Configuration")] },
      {
        title: "Extend the agent",
        pages: [p("mcp-servers", "MCP servers"), p("agent-plugins", "Agent plugins"), p("stack-manifest", "The stack file")],
      },
      {
        title: "Internals",
        pages: [
          p("architecture", "Architecture"),
          p("admin-api", "Admin API"),
          p("runtime-protocol", "Runtime protocol"),
        ],
      },
    ],
  },
];

/** Every page in reading order. */
export const docPages: DocLink[] = docSections.flatMap((s) => s.groups.flatMap((g) => g.pages));

export function docHref(slug: string): Route {
  return (slug ? `/docs/${slug}` : "/docs") as Route;
}

/** The section and group a page is in. */
export function docPlace(slug: string): { section: DocSection; group: DocGroup } | undefined {
  for (const section of docSections)
    for (const group of section.groups) if (group.pages.some((x) => x.slug === slug)) return { section, group };
  return undefined;
}

/** A section opens at its first page. */
export const sectionHref = (s: DocSection): Route => docHref(s.groups[0]?.pages[0]?.slug ?? "");

/** The pages before and after `slug` (no wrap-around). */
export function docNeighbours(slug: string): { prev?: DocLink; next?: DocLink } {
  const i = docPages.findIndex((x) => x.slug === slug);
  return i === -1 ? {} : { prev: docPages[i - 1], next: docPages[i + 1] };
}
