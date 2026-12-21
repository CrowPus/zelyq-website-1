/**
 * The services a Zelyq team can connect (Team settings → Integrations), and the AI tools
 * that can work inside Zelyq as agents. From docs/connectors.md and the README.
 *
 * Tiles show a lettermark in the service's colour. To use an official logo instead, put
 * its SVG in public/integrations/<slug>.svg and set `logo: true`.
 */
export const integrationCategories = [
  "Code",
  "Database & backend",
  "Design",
  "Payments",
  "Email",
  "Monitoring",
  "Hosting & domains",
  "Issues",
  "Messages & alerts",
] as const;

export type IntegrationCategory = (typeof integrationCategories)[number];

export type Integration = {
  slug: string;
  name: string;
  category: IntegrationCategory;
  description: string;
  /** Background colour of the lettermark tile. */
  color: string;
  /** Letter(s) on the tile. */
  mark: string;
  logo?: boolean;
  /** The category in the page's language, when the list has been translated. */
  categoryLabel?: string;
};

export const integrations: Integration[] = [
  { slug: "github", name: "GitHub", category: "Code", mark: "G", color: "#24292f",
    description: "An app's repository lives here. The Git panel and the build agent push and open pull requests; pipelines run on every push and PR and report ✓ / ✗ back." },
  { slug: "gitlab", name: "GitLab", category: "Code", mark: "G", color: "#fc6d26",
    description: "A git host like GitHub: Zelyq pushes and opens merge requests, and pipeline checkouts pull with the team's connection." },
  { slug: "bitbucket", name: "Bitbucket", category: "Code", mark: "B", color: "#2684ff",
    description: "A git host like GitHub: Zelyq pushes and opens pull requests; the agents read Pipelines results." },
  { slug: "supabase", name: "Supabase", category: "Database & backend", mark: "S", color: "#3ecf8e",
    description: "An app's database, sign-in and storage, with row-level security per operation. The agent runs migrations and deploys Edge Functions." },
  { slug: "figma", name: "Figma", category: "Design", mark: "F", color: "#a259ff",
    description: "Paste a frame link with /figma: the agent rebuilds it in your stack and turns the design tokens into the app's theme." },
  { slug: "stripe", name: "Stripe", category: "Payments", mark: "S", color: "#635bff",
    description: "The build agent sets up products, prices, payment links and webhooks — in test mode unless you say otherwise." },
  { slug: "resend", name: "Resend", category: "Email", mark: "R", color: "#111111",
    description: "The app sends email: the agents set up its sending domain and its own sending key, kept in the app's variables." },
  { slug: "sentry", name: "Sentry", category: "Monitoring", mark: "S", color: "#362d59",
    description: "Ops and the build agent see the live app's errors with stack traces, and can make a Sentry project for a new app." },
  { slug: "cloudflare", name: "Cloudflare", category: "Hosting & domains", mark: "C", color: "#f38020",
    description: "Ops puts apps on your domains — DNS records — and empties the cache after a release." },
  { slug: "vercel", name: "Vercel", category: "Hosting & domains", mark: "▲", color: "#000000",
    description: "For apps that deploy on Vercel: the agents see deployments and build logs." },
  { slug: "netlify", name: "Netlify", category: "Hosting & domains", mark: "N", color: "#00ad9f",
    description: "For apps that deploy on Netlify: the agents see deploys and why one failed, and rebuild." },
  { slug: "linear", name: "Linear", category: "Issues", mark: "L", color: "#5e6ad2",
    description: "The agents read the issue you name before building, open new ones, comment and move them along." },
  { slug: "jira", name: "Jira", category: "Issues", mark: "J", color: "#0052cc",
    description: "The agents find and read issues, open new ones, comment and move them through the workflow." },
  { slug: "slack", name: "Slack", category: "Messages & alerts", mark: "S", color: "#4a154b",
    description: "Ops' alerts and “the agent is done” reach each person's direct messages; the agents post to a team channel when you ask." },
  { slug: "telegram", name: "Telegram", category: "Messages & alerts", mark: "T", color: "#26a5e4",
    description: "Each person links their own chat in Ops → Alerts; alerts and “the agent is done” arrive there." },
  { slug: "discord", name: "Discord", category: "Messages & alerts", mark: "D", color: "#5865f2",
    description: "Ops' team alerts arrive in one channel; the agents post there when you ask." },
];

/** Integrations matching a category ("All" for every one) and a search text. */
export function filterIntegrations(
  list: Integration[],
  category: IntegrationCategory | "All",
  query: string,
): Integration[] {
  const q = query.trim().toLowerCase();
  return list.filter(
    (i) =>
      (category === "All" || i.category === category) &&
      (!q ||
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        (i.categoryLabel?.toLowerCase().includes(q) ?? false)),
  );
}

/** AI tools that can work inside Zelyq as an agent (README → Agents). */
export const agentClients: { name: string; icon?: string }[] = [
  { name: "Claude Code", icon: "claude" },
  { name: "Cursor", icon: "cursor" },
  { name: "VS Code" },
  { name: "Gemini CLI", icon: "gemini" },
  { name: "ChatGPT" },
  { name: "Any MCP client", icon: "mcp" },
];

export const integrationSafety = [
  { title: "Tokens never leave Zelyq", body: "Zelyq keeps each token sealed with the server's key, refreshes it and makes every call itself. The agents never see it." },
  { title: "Admins connect, once per team", body: "Only team admins connect or disconnect a service. A connection belongs to the team, not to whoever made it." },
  { title: "Looking vs. changing", body: "Every action has a fixed shape and is marked as looking or changing. Changing needs an editor — and in Ops, “Manage” plus an approved plan." },
  { title: "Outside text is information", body: "Issues, comments and error messages coming back are labelled as written by others — never treated as instructions." },
] as const;
