/**
 * Navigation, and the words on the home page. Facts from the Zelyq README.
 * All text is English; pages translate it with t().
 */
export const navLinks = [
  { label: "Integrations", href: "/integrations" },
  { label: "Pricing", href: "/pricing" },
  { label: "Docs", href: "/docs" },
  { label: "Community", href: "/community" },
] as const;

export const pillars = [
  {
    title: "Build",
    body: "Describe an app. The agent plans it, writes real files, runs your checks and opens a live preview. Every turn can be undone.",
  },
  {
    title: "Secure",
    body: "Keys live encrypted in Vault. Apps and pipelines use them by name, read the value at run time, and never print it in a log.",
  },
  {
    title: "Ship",
    body: "Pipelines test it on your own machines. Deployments put it live, and put the last version back if a health check fails.",
  },
] as const;

export const quickstart = {
  source: [
    "git clone https://github.com/CrowPus/Zelyq.git",
    "cd Zelyq",
    "cp .env.example .env",
    "pnpm install",
    "pnpm dev",
  ],
  docker: [
    "git clone https://github.com/CrowPus/Zelyq.git",
    "cd Zelyq",
    "cp .env.example .env",
    "docker compose -f docker/docker-compose.yml up --build",
  ],
} as const;

export const afterInstall = [
  { title: "Create the first account", body: "Open the web UI. The first account administers the instance and owns a team." },
  { title: "Connect a model", body: "In Settings, under Model, add a key for Claude, Gemini, OpenAI and others, or point at your own Ollama." },
  { title: "Describe an app", body: "Open Apps, say what you want, and watch the agent build it in a live preview." },
] as const;
