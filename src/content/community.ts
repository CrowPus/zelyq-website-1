/**
 * Integrations, releases and roadmap, summarised from the Zelyq repo
 * (docs/connectors.md, CHANGELOG.md, docs/roadmap.md). Keep in step with it.
 */

export const startFrom = [
  { cmd: "Import", body: "Bring in an existing GitHub repository and keep building." },
  { cmd: "/clone", body: "Rebuild a live site you own, page for page, in your project's stack." },
  { cmd: "/figma", body: "Build from a Figma frame and its design tokens." },
] as const;

export type Release = {
  version: string;
  date: string;
  summary: string;
  highlights: { title: string; body: string }[];
};

export const releases: Release[] = [
  {
    version: "0.2.0",
    date: "2026-10-21",
    summary: "Image and Video Studio, agents that make their own media, and the move to AGPL-3.0.",
    highlights: [
      { title: "Image Studio", body: "Generate original images with OpenAI, Google or xAI, in a private per-user library." },
      { title: "Video Studio", body: "Make short clips from a prompt or animate a still, with Google Veo or xAI — plus frame export for scroll-driven heroes." },
      { title: "Agents that make media", body: "Turn it on per project and the build agent can generate and place images and video, without ever holding the API key." },
      { title: "/video and /cinematic", body: "Two new slash commands: a looping background clip, or a section that plays as you scroll." },
      { title: "Evidence before “done”", body: "For large specifications the agent plans phases and can't mark one finished without a test or recorded evidence." },
      { title: "Previews behind a proxy", body: "Previews work behind a reverse proxy on your own domain, and session cookies are Secure behind TLS." },
      { title: "New license", body: "Zelyq is now GNU AGPL-3.0, with a commercial license option." },
    ],
  },
  {
    version: "0.1.0",
    date: "2026-08-22",
    summary: "The first tagged release: the agent, the runtime, teams and the editor.",
    highlights: [
      { title: "Three processes", body: "web, server and agent, over the core, runtime, db and tools packages." },
      { title: "RuntimeDriver", body: "Local and remote drivers — the single path to disk and shell." },
      { title: "Claude and Gemini", body: "A provider interface with the first two implementations." },
      { title: "Teams and roles", body: "Accounts, sessions and viewer / editor / admin / owner access on every route." },
      { title: "The editor", body: "Projects from templates, chat, file explorer, editor, live preview and snapshots." },
      { title: "Encrypted settings", body: "API keys stored with AES-256-GCM and never sent back to the browser." },
    ],
  },
];

export type RoadmapStatus = "done" | "partial" | "planned";

export const roadmap: { stage: string; title: string; items: { label: string; status: RoadmapStatus }[] }[] = [
  {
    stage: "Foundation",
    title: "The core",
    items: [
      { label: "RuntimeDriver with local and remote drivers", status: "done" },
      { label: "SQLite and PostgreSQL with schema parity", status: "done" },
      { label: "Agent loop with streaming, tools and cancellation", status: "done" },
      { label: "Accounts, teams and role-based access", status: "done" },
      { label: "Eval harness to measure prompt changes", status: "done" },
    ],
  },
  {
    stage: "Quality",
    title: "Quality you can measure",
    items: [
      { label: "Automatic typecheck and preview-log checks", status: "done" },
      { label: "Architect Mode and Auto Mode", status: "done" },
      { label: "Designer, DevOps and Security/QA agents", status: "done" },
      { label: "Editable code view in the browser", status: "done" },
    ],
  },
  {
    stage: "Trust",
    title: "A change record you can trust",
    items: [
      { label: "A snapshot and a diff for every turn", status: "done" },
      { label: "Revert to any turn in one click", status: "done" },
      { label: "Audit log of who changed what", status: "done" },
    ],
  },
  {
    stage: "Teams",
    title: "Deployable by a team",
    items: [
      { label: "Vault", status: "done" },
      { label: "Single sign-on (OIDC)", status: "done" },
      { label: "Git: commit per turn, push to a remote", status: "done" },
      { label: "Container per project with restricted egress", status: "partial" },
      { label: "Invitation links", status: "planned" },
    ],
  },
  {
    stage: "Ship",
    title: "Build, secure, ship",
    items: [
      { label: "Pipelines on the server or your own machines", status: "done" },
      { label: "Environments, deploys and automatic rollback", status: "done" },
      { label: "Kubernetes deploys", status: "planned" },
    ],
  },
  {
    stage: "Depth",
    title: "Later",
    items: [
      { label: "Skills, plugins and the / menu", status: "done" },
      { label: "Agent vision: it screenshots its own preview", status: "done" },
      { label: "Mobile apps with Expo / React Native", status: "partial" },
      { label: "/clone and /figma", status: "partial" },
      { label: "Per-project model selection in the UI", status: "planned" },
    ],
  },
];

/** Share of roadmap items in each status, for the progress bar. */
export function roadmapProgress(items = roadmap.flatMap((s) => s.items)) {
  const total = items.length;
  const count = (s: RoadmapStatus) => items.filter((i) => i.status === s).length;
  return { total, done: count("done"), partial: count("partial"), planned: count("planned") };
}
