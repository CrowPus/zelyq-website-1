/**
 * One entry per product area. Each becomes a page at /features/<slug>.
 * Facts come from the Zelyq README; keep them in step with the repo.
 */
import type { ScreenshotName } from "@/content/screenshots";

export type FeatureSlug = "apps" | "vault" | "pipelines" | "deployments" | "ops" | "studio" | "teams";

export type Feature = {
  slug: FeatureSlug;
  name: string;
  /** A real product screenshot; features without one show a drawn mockup. */
  screenshot?: ScreenshotName;
  /** One short line for menus and cards. */
  summary: string;
  /** The page's big headline. */
  headline: string;
  intro: string;
  capabilities: { title: string; body: string }[];
  faq: { q: string; a: string }[];
};

export const featureList: Feature[] = [
  {
    slug: "apps",
    name: "Apps",
    screenshot: "dashboard",
    summary: "An AI agent that builds real apps in files you own.",
    headline: "Describe it. The agent builds it — in real files.",
    intro:
      "Tell Zelyq what you want. The agent plans the work, writes the files, runs the commands and opens a live preview. It runs your project's typecheck or build and looks for crashes before it tells you it's done.",
    capabilities: [
      { title: "Architect Mode", body: "Plan first. Review the agent's plan, change it, then let it build." },
      { title: "Auto Mode", body: "Hand over the whole task and let the agent work it through end to end." },
      { title: "Specialist agents", body: "Call in Designer, DevOps, Security/QA or Cinematic agents for focused work." },
      { title: "Checks before “done”", body: "Typecheck, build and crash checks run before the agent reports back." },
      { title: "Revert any turn", body: "Every turn is a checkpoint. Don't like it? Roll that turn back." },
      { title: "Plain files on disk", body: "No lock-in. Open the project in your editor, commit it, take it anywhere." },
    ],
    faq: [
      { q: "Which models can the agent use?", a: "Claude, Gemini, OpenAI, DeepSeek, Mistral, Grok, Groq, OpenRouter, or any OpenAI-compatible endpoint such as Ollama or vLLM." },
      { q: "Where does the code live?", a: "In ordinary files in your Zelyq workspace, on your own machine or server. The agent does send what it reads to the model provider you choose — run your own model to keep it on your network." },
      { q: "Is the agent sandboxed?", a: "Not in the default local mode, which runs commands as your user. Container and remote modes add isolation — see the Security docs before sharing an instance." },
    ],
  },
  {
    slug: "vault",
    name: "Vault",
    screenshot: "vault",
    summary: "Encrypted secrets your apps and pipelines read at run time.",
    headline: "Secrets that never touch your code.",
    intro:
      "Vault stores API keys, tokens and passwords encrypted with AES-256-GCM. Apps and pipelines reference them as vault://NAME and read the value at run time, so secrets stay out of files, prompts and logs.",
    capabilities: [
      { title: "AES-256-GCM", body: "Every value is encrypted at rest with authenticated encryption." },
      { title: "Versioned", body: "Rotate a secret and keep its history. Roll back if a rotation goes wrong." },
      { title: "Protected flag", body: "Mark the secrets that matter most so they need extra care to change." },
      { title: "Audit trail", body: "Every change to a secret is recorded: who, what and when." },
      { title: "Masked in logs", body: "Values are masked wherever they would show up in build or app output." },
      { title: "vault:// references", body: "One name works in apps and pipelines alike — no copying values around." },
    ],
    faq: [
      { q: "Can the AI agent see my secret values?", a: "No. The agent works with names like vault://STRIPE_KEY; the app reads the value when it runs." },
      { q: "Where are secrets stored?", a: "In your own Zelyq database, on your own server. Nothing is sent to a third party." },
    ],
  },
  {
    slug: "pipelines",
    name: "Pipelines",
    screenshot: "pipeline",
    summary: "YAML pipelines in throwaway containers or on your own machines.",
    headline: "CI that runs where you want it to.",
    intro:
      "A pipeline is a short YAML file, or a picture you edit by clicking. Zelyq runs it in a throwaway container on the Zelyq server, or on your own Linux, macOS and Windows machines — a machine joins with one install command and connects out over HTTPS, so it needs no open ports.",
    capabilities: [
      { title: "Your own machines", body: "Install the runner with one command. It connects out to Zelyq — no open ports. SSH works too." },
      { title: "Matrix builds", body: "Test across versions and platforms from a single definition." },
      { title: "Parallel stages", body: "Run independent stages side by side and finish sooner." },
      { title: "Plugins", body: "Reuse common steps instead of copying shell scripts between pipelines." },
      { title: "JUnit reports", body: "See test results per run, not just a wall of log output." },
      { title: "Triggers", body: "Start on git pushes, pull requests, schedules and more." },
    ],
    faq: [
      { q: "Do I need a separate CI service?", a: "No. Pipelines are part of Zelyq and run on the Zelyq server or on machines you connect with the runner." },
      { q: "How do pipelines get secrets?", a: "Reference them as vault://NAME. Values are masked in the logs." },
    ],
  },
  {
    slug: "deployments",
    name: "Deployments",
    summary: "Per-environment deploys with approvals and automatic rollback.",
    headline: "Ship to production without holding your breath.",
    intro:
      "Deploy each app from a pipeline to environments such as staging and production, each on one of your machines with its own variables. Zelyq builds the image on your machine — no registry needed — and puts the previous version back by itself if the new one fails its health check.",
    capabilities: [
      { title: "Environments", body: "Staging and production, each on your own machine with its own variables — the test key on one, the live key on the other." },
      { title: "Automatic rollback", body: "If a new version fails its health check, the previous one is put back by itself." },
      { title: "Your domain, HTTPS", body: "Your own domain with HTTPS and no downtime between versions." },
      { title: "Promote", body: "Ship the exact image tested on staging to production, without building it again." },
      { title: "Live logs and metrics", body: "Logs, CPU and memory, restart and stop, and one-click rollback." },
      { title: "Approvals and freezes", body: "Protected environments wait for an admin. A freeze stops all deploys during a release." },
    ],
    faq: [
      { q: "Where do apps get deployed?", a: "To the machines in your own environments — the ones you connect to Zelyq." },
      { q: "What counts as a failed deploy?", a: "A release whose health check fails. Zelyq then rolls back to the last good version." },
    ],
  },
  {
    slug: "ops",
    name: "Ops",
    screenshot: "ops",
    summary: "Your DevOps engineer: it plans, waits for approval, and proves every change.",
    headline: "A DevOps engineer that shows its work.",
    intro:
      "Ask Ops, typed or aloud, to put an app online, ship a new version, set up a domain, or explain why something is slow. It looks freely, but every change is a plan of exact steps that waits for your approval — and a step only counts as done when Zelyq's own check passes.",
    capabilities: [
      { title: "Looks first, then plans", body: "Every change is a list of exact steps that waits for approval. A step that can't be undone is confirmed on its own." },
      { title: "Proves every change", body: "Zelyq checks the result itself. A step is done only when its check passes." },
      { title: "Always watching", body: "Sites and apps checked every minute, machines every five, certificates and domains daily — without using a model." },
      { title: "Alerts where you are", body: "By email, Telegram, Slack or Discord." },
      { title: "Ships to the app stores", body: "For an Expo app it writes the listing, makes the screenshots, builds, signs and submits once you approve." },
      { title: "Only what you assign", body: "An admin grants environments, machines, pipelines and code one by one. Ops sees secret names, never values." },
    ],
    faq: [
      { q: "Can Ops change things without asking?", a: "No. It can look freely, but every change is a plan that waits for a person's approval." },
      { q: "Does monitoring use AI tokens?", a: "No. Sites, machines, certificates and domains are checked on a schedule without using a model." },
    ],
  },
  {
    slug: "studio",
    name: "Studio",
    summary: "Generate images and video for your apps on your own keys.",
    headline: "Art direction, built in.",
    intro:
      "Studio generates images and video for your apps and drops them straight into your projects. It uses your own provider accounts, so you pay the provider directly and nothing is marked up.",
    capabilities: [
      { title: "Image generation", body: "Create images with OpenAI, Google or xAI models." },
      { title: "Video generation", body: "Create video with Google Veo or xAI." },
      { title: "Into your app", body: "Place what you make directly into a project's files." },
      { title: "Your accounts", body: "Billed to your own provider keys — no Zelyq markup." },
      { title: "A library", body: "Everything you generate stays in Studio to reuse later." },
      { title: "Works with agents", body: "The agents can request media while they build." },
    ],
    faq: [
      { q: "Do I need a separate subscription?", a: "No. Add your own OpenAI, Google or xAI key and Studio uses it." },
    ],
  },
  {
    slug: "teams",
    name: "Teams",
    summary: "Roles, an activity log, and scoped keys for outside agents.",
    headline: "Built for teams, not just one developer.",
    intro:
      "Invite your team and give each person the access they need. Every change is recorded in the activity log, and outside agents can work with keys scoped to exactly the apps and permissions you choose.",
    capabilities: [
      { title: "Viewer", body: "See apps, pipelines and deployments without changing anything." },
      { title: "Editor", body: "Build apps and run pipelines day to day." },
      { title: "Admin", body: "Manage environments, Vault and the team's settings." },
      { title: "Owner", body: "Full control of the team, its members and its settings." },
      { title: "Activity log", body: "See who did what, and when, across the whole team." },
      { title: "Outside agents", body: "Give an external agent a key limited to the apps and actions you allow." },
    ],
    faq: [
      { q: "Can I require approval for risky actions?", a: "Yes. Pushes, pipeline runs and deploys can wait for a person to approve them." },
    ],
  },
];

export function getFeature(slug: string): Feature | undefined {
  return featureList.find((f) => f.slug === slug);
}

/** The features before and after `slug`, wrapping around, for "next/previous" links. */
export function neighbours(slug: FeatureSlug): { prev: Feature; next: Feature } {
  const i = featureList.findIndex((f) => f.slug === slug);
  const n = featureList.length;
  return { prev: featureList[(i - 1 + n) % n]!, next: featureList[(i + 1) % n]! };
}
