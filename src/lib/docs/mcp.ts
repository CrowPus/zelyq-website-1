import { siteConfig } from "@/config/site";
import { docHref, docPages, docSections } from "@/content/docs-nav";
import { searchEntries } from "./entries";
import { docAsMarkdown, getDoc } from "./load";
import { slugify } from "./parse";
import { searchDocs } from "./search";

/**
 * The docs MCP server (https://zelyq.dev/mcp): any AI tool that speaks the Model Context Protocol can search and
 * read these docs. Public and read-only: no account, no key, no state kept between calls. This file answers one
 * JSON-RPC message; src/app/mcp/route.ts carries it over HTTP ("Streamable HTTP", answered as plain JSON).
 *
 * Not to be confused with Zelyq's agent gateway (/agent-gateway/mcp on a Zelyq server), which lets an AI tool
 * work on a team's apps with a key from that team.
 */

/** Newest first. A client asking for one of these gets it; any other gets the newest. */
export const protocolVersions = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

type Message = { jsonrpc?: unknown; id?: unknown; method?: unknown; params?: unknown };
type Result = { content: { type: "text"; text: string }[]; isError?: boolean };
export type Reply = { jsonrpc: "2.0"; id: string | number | null } & ({ result: unknown } | { error: { code: number; message: string } });

const ok = (id: string | number, result: unknown): Reply => ({ jsonrpc: "2.0", id, result });
const fail = (id: string | number | null, code: number, message: string): Reply => ({ jsonrpc: "2.0", id, error: { code, message } });
const text = (t: string, isError = false): Result => ({ content: [{ type: "text", text: t }], ...(isError ? { isError } : {}) });
const pageUrl = (slug: string, id = "") => `${siteConfig.url}${docHref(slug)}${id ? `#${id}` : ""}`;

const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

export const tools = [
  {
    name: "search_docs",
    title: "Search the Zelyq docs",
    description:
      "Searches every page and heading of the Zelyq documentation (zelyq.dev/docs): building apps with the agent, Vault, pipelines, deployments, integrations, self-hosting and configuration. Returns the best matches with their address and a short excerpt. Read a match in full with read_doc.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "A few words or a question, such as \"roll back a deploy\" or \"ZELYQ_PREVIEW_HOST\"." },
        limit: { type: "integer", minimum: 1, maximum: 20, default: 8, description: "How many matches to return." },
      },
      required: ["query"],
      additionalProperties: false,
    },
    annotations: readOnly,
  },
  {
    name: "read_doc",
    title: "Read a Zelyq docs page",
    description:
      "Returns one page of the Zelyq documentation as Markdown. Give the page's name or address, such as \"vault\", \"/docs/vault\" or a full https://zelyq.dev/docs/… address. Add #heading to get only that part, such as \"vault#add-a-secret\".",
    inputSchema: {
      type: "object",
      properties: { page: { type: "string", description: "The page's name or address, optionally with #heading." } },
      required: ["page"],
      additionalProperties: false,
    },
    annotations: readOnly,
  },
  {
    name: "list_docs",
    title: "List the Zelyq docs",
    description: "Lists every page of the Zelyq documentation by section, with its name and one line about it.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: readOnly,
  },
];

const instructions =
  "The Zelyq documentation. Zelyq is an open-source developer platform: an AI agent builds apps in real files, and Vault, Pipelines and Deployments secure and ship them to the user's own machines. Use search_docs to find the page that answers a question, then read_doc to read it before answering. Quote settings, commands and file contents exactly as the page gives them, and give the page's address so the user can check.";

/** Answers one JSON-RPC message. Notifications and replies from the client get nothing back (null). */
export function handleMcp(raw: unknown): Reply | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return fail(null, -32600, "Invalid request");
  const msg = raw as Message;
  const id = typeof msg.id === "string" || typeof msg.id === "number" ? msg.id : null;
  if (typeof msg.method !== "string") return id === null ? null : fail(id, -32600, "Invalid request");
  if (id === null) return null;
  if (msg.jsonrpc !== "2.0") return fail(id, -32600, "Invalid request: jsonrpc must be \"2.0\"");
  const params = (msg.params && typeof msg.params === "object" ? msg.params : {}) as Record<string, unknown>;

  switch (msg.method) {
    case "initialize": {
      const asked = typeof params.protocolVersion === "string" ? params.protocolVersion : "";
      return ok(id, {
        protocolVersion: protocolVersions.includes(asked) ? asked : protocolVersions[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "zelyq-docs", title: "Zelyq documentation", version: "1.0.0", websiteUrl: `${siteConfig.url}/docs` },
        instructions,
      });
    }
    case "ping":
      return ok(id, {});
    case "tools/list":
      return ok(id, { tools });
    case "tools/call": {
      const args = (params.arguments && typeof params.arguments === "object" ? params.arguments : {}) as Record<string, unknown>;
      if (params.name === "search_docs") return ok(id, search(args));
      if (params.name === "read_doc") return ok(id, read(args));
      if (params.name === "list_docs") return ok(id, list());
      return fail(id, -32602, `Unknown tool: ${String(params.name)}. The tools are search_docs, read_doc and list_docs.`);
    }
    default:
      return fail(id, -32601, `Method not found: ${msg.method}`);
  }
}

function search(args: Record<string, unknown>): Result {
  const query = typeof args.query === "string" ? args.query.trim().slice(0, 200) : "";
  if (!query) return text("Give a query: a few words or a question.", true);
  const limit = typeof args.limit === "number" && Number.isFinite(args.limit) ? Math.min(20, Math.max(1, Math.round(args.limit))) : 8;
  const hits = searchDocs(searchEntries(), query, limit);
  if (!hits.length) return text(`Nothing in the docs matches "${query}". Try other or fewer words, or list_docs to see every page.`);
  const lines = hits.map((h, i) => {
    const name = h.id ? `${h.page} › ${h.heading}` : h.page;
    const page = h.id ? `${h.slug}#${h.id}` : h.slug;
    return `${i + 1}. ${name} (${h.section})\n   ${pageUrl(h.slug, h.id)}\n   read_doc page: "${page}"\n   ${h.excerpt}`;
  });
  return text(`${lines.join("\n\n")}\n\nRead one in full with read_doc.`);
}

/** "vault", "/docs/vault#x", "https://zelyq.dev/docs/md/vault.md#x" or a page's title → its slug and heading. */
export function resolvePage(input: string): { slug: string; anchor: string } | undefined {
  const [path = "", anchor = ""] = input
    .trim()
    .replace(/^https?:\/\/[^/]+/i, "")
    .split("#");
  const slug = path
    .replace(/^\/+/, "")
    .replace(/^docs(\/|$)/, "")
    .replace(/^md\//, "")
    .replace(/\.md$/, "")
    .replace(/\/+$/, "")
    .toLowerCase();
  if (getDoc(slug)) return { slug, anchor };
  const byTitle = docPages.find((p) => p.title.toLowerCase() === input.trim().toLowerCase() || getDoc(p.slug)?.title.toLowerCase() === input.trim().toLowerCase());
  return byTitle ? { slug: byTitle.slug, anchor: "" } : undefined;
}

function read(args: Record<string, unknown>): Result {
  const input = typeof args.page === "string" ? args.page : "";
  const found = input ? resolvePage(input) : undefined;
  if (!found) return text(`There is no docs page "${input}". Use search_docs to find one, or list_docs to see them all.`, true);
  const markdown = docAsMarkdown(found.slug, siteConfig.url);
  const source = `\n\nSource: ${pageUrl(found.slug, found.anchor)}`;
  if (!found.anchor) return text(markdown.trimEnd() + source);
  const part = sectionOf(markdown, found.anchor);
  if (part) return text(part + source);
  return text(`This page has no heading "#${found.anchor}", so here is the whole page.\n\n${markdown.trimEnd()}${source}`);
}

/** From the heading whose id is `anchor` to the next heading of the same level or higher. */
export function sectionOf(markdown: string, anchor: string): string | undefined {
  const lines = markdown.split("\n");
  let fence = false;
  let start = -1;
  let level = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    if (/^\s*```/.test(line)) fence = !fence;
    const h = fence ? null : /^(#{2,6})\s+(.*)$/.exec(line);
    if (!h) continue;
    if (start === -1 && slugify(h[2]!) === anchor) {
      start = i;
      level = h[1]!.length;
    } else if (start !== -1 && h[1]!.length <= level) {
      return lines.slice(start, i).join("\n").trim();
    }
  }
  return start === -1 ? undefined : lines.slice(start).join("\n").trim();
}

function list(): Result {
  const out = docSections.map((s) => {
    const pages = s.groups.flatMap((g) => g.pages).map((p) => `- ${getDoc(p.slug)!.title} ("${p.slug}"): ${getDoc(p.slug)!.description}`);
    return `## ${s.title}\n${pages.join("\n")}`;
  });
  return text(`${out.join("\n\n")}\n\nRead a page with read_doc and its name, such as "vault".`);
}
