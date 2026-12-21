import { marked, type Token, type Tokens } from "marked";

/**
 * Docs pages are Markdown (GitHub's flavour) plus three blocks:
 *   :::steps   "### Title" starts each step
 *   :::tabs    "@tab Name" starts each tab
 *   :::cards   a list of "- [Title](/address) — what it is"
 * Each ends with ":::" on a line of its own. Callouts are GitHub's: "> [!NOTE]".
 */
export type Block =
  | { kind: "tokens"; tokens: Token[] }
  | { kind: "steps"; steps: { id: string; title: Token[]; blocks: Block[] }[] }
  | { kind: "tabs"; tabs: { label: string; blocks: Block[] }[] }
  | { kind: "cards"; cards: { title: string; href: string; text: Token[] }[] };

export type TocEntry = { id: string; text: string; level: 2 | 3 };
export type Heading = Tokens.Heading & { id: string };
export type ParsedDoc = {
  title: string;
  description: string;
  body: string;
  blocks: Block[];
  toc: TocEntry[];
  /** Every id a link may point at. */
  ids: string[];
  /** Plain text by heading, for search. */
  sections: { id: string; heading: string; text: string }[];
};

/** GitHub's heading ids, so addresses stay the same as in the repository's own docs. */
export function slugify(text: string): string {
  return plain(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_\s-]/gu, "")
    .replace(/\s/g, "-");
}

/** Markdown marks taken out of a short text. */
export function plain(text: string): string {
  return text
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*]/g, "")
    .trim();
}

export function parseDoc(source: string): ParsedDoc {
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(source);
  const field = (name: string) => new RegExp(`^${name}: (.*)$`, "m").exec(fm?.[1] ?? "")?.[1]?.trim() ?? "";
  const body = source.slice(fm?.[0].length ?? 0).trim();

  const seen = new Map<string, number>();
  const ids: string[] = [];
  const toc: TocEntry[] = [];
  const stepIds = new Set<string>();
  const sections: ParsedDoc["sections"] = [{ id: "", heading: "", text: "" }];
  const addText = (s: string) => {
    const last = sections[sections.length - 1]!;
    last.text = `${last.text} ${s}`.trim();
  };

  const headingId = (raw: string): string => {
    const base = slugify(raw);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    const id = n ? `${base}-${n}` : base;
    ids.push(id);
    sections.push({ id, heading: plain(raw), text: "" });
    return id;
  };

  const tokens = (md: string): Block => {
    const list = marked.lexer(md, { gfm: true });
    for (const t of list) {
      if (t.type === "heading") {
        const h = t as Heading;
        h.id = headingId(h.text);
        if (h.depth === 2 || h.depth === 3) toc.push({ id: h.id, text: plain(h.text), level: h.depth });
      } else if (t.type !== "space") {
        addText(searchText(t));
      }
    }
    return { kind: "tokens", tokens: list.filter((t) => t.type !== "space") };
  };

  const parse = (md: string): Block[] =>
    splitContainers(md).map((part): Block => {
      if (part.name === null) return tokens(part.text);
      if (part.name === "steps") {
        return {
          kind: "steps",
          steps: splitAt(part.text, /^### (.*)$/).map((s) => {
            const id = headingId(s.label);
            toc.push({ id, text: plain(s.label), level: toc.some((e) => e.level === 2 && !stepIds.has(e.id)) ? 3 : 2 });
            stepIds.add(id);
            return { id, title: marked.lexer(s.label), blocks: parse(s.text) };
          }),
        };
      }
      if (part.name === "tabs") {
        return { kind: "tabs", tabs: splitAt(part.text, /^@tab (.*)$/).map((s) => ({ label: s.label, blocks: parse(s.text) })) };
      }
      if (part.name === "cards") {
        const cards = [...part.text.matchAll(/^- \[(.+?)\]\((.+?)\) — (.+)$/gm)].map((m) => ({
          title: m[1]!,
          href: m[2]!,
          text: marked.lexer(m[3]!),
        }));
        return { kind: "cards", cards };
      }
      throw new Error(`Unknown block :::${part.name}`);
    });

  const blocks = parse(body);
  return { title: field("title"), description: field("description"), body, blocks, toc, ids, sections };
}

/** Cuts ":::name … :::" blocks out of the text around them, leaving code fences alone. */
function splitContainers(md: string): { name: string | null; text: string }[] {
  const out: { name: string | null; text: string }[] = [];
  let current: { name: string | null; lines: string[] } = { name: null, lines: [] };
  let fence = "";
  const push = () => {
    const text = current.lines.join("\n");
    if (text.trim()) out.push({ name: current.name, text });
  };
  for (const line of md.split("\n")) {
    const f = /^\s*(`{3,})/.exec(line)?.[1];
    if (f) fence = fence ? (f.length >= fence.length ? "" : fence) : f;
    const open = !fence && current.name === null ? /^:::([a-z]+)$/.exec(line) : null;
    if (open) {
      push();
      current = { name: open[1]!, lines: [] };
    } else if (!fence && !f && current.name !== null && line === ":::") {
      push();
      current = { name: null, lines: [] };
    } else current.lines.push(line);
  }
  if (current.name !== null) throw new Error(`:::${current.name} is not closed`);
  push();
  return out;
}

function splitAt(md: string, marker: RegExp): { label: string; text: string }[] {
  const out: { label: string; lines: string[] }[] = [];
  let fence = false;
  for (const line of md.split("\n")) {
    if (/^\s*```/.test(line)) fence = !fence;
    const m = fence ? null : marker.exec(line);
    if (m) out.push({ label: m[1]!.trim(), lines: [] });
    else out[out.length - 1]?.lines.push(line);
  }
  return out.map((s) => ({ label: s.label, text: s.lines.join("\n").trim() }));
}

function searchText(t: Token): string {
  if (t.type === "code") return (t as Tokens.Code).text.replace(/\s+/g, " ");
  return plain(t.raw.replace(/[|>#]|\[![A-Z]+\]|:?-{3,}:?/g, " ")).replace(/\s+/g, " ");
}
