import { AlertTriangleIcon, ArrowRightIcon, InfoIcon, LightbulbIcon, OctagonAlertIcon, SquareIcon } from "lucide-react";
import type { Token, Tokens } from "marked";
import type { Route } from "next";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { CopyButton } from "@/components/copy-button";
import { DocTabs } from "@/components/docs/doc-tabs";
import { highlight } from "@/lib/docs/highlight";
import type { Block, Heading } from "@/lib/docs/parse";
import { cn } from "@/lib/utils";

/** Draws a parsed docs page (src/lib/docs/parse.ts) with the site's own type, tables and code blocks. */
export function DocBlocks({ blocks }: { blocks: Block[] }): ReactNode {
  return blocks.map((b, i) => <BlockView key={i} block={b} />);
}

function BlockView({ block }: { block: Block }) {
  if (block.kind === "tokens") return <Blocks tokens={block.tokens} />;
  if (block.kind === "tabs") {
    return <DocTabs tabs={block.tabs.map((t) => ({ label: t.label, content: <DocBlocks blocks={t.blocks} /> }))} />;
  }
  if (block.kind === "cards") {
    return (
      <div className={cn("mt-6 grid gap-px overflow-hidden rounded-lg border bg-border", block.cards.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
        {block.cards.map((c) => (
          <Link key={c.href} href={c.href as Route} className="group flex flex-col bg-card p-5 transition-colors hover:bg-muted">
            <span className="flex items-center justify-between gap-2 font-medium">
              {c.title}
              <ArrowRightIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
              />
            </span>
            <span className="mt-1.5 text-sm leading-6 text-muted-foreground">
              <Inline tokens={paragraphTokens(c.text)} />
            </span>
          </Link>
        ))}
      </div>
    );
  }
  return (
    <ol className="mt-8">
      {block.steps.map((s, i) => (
        <li key={s.id} className="relative pb-10 pl-12 last:pb-2">
          {i < block.steps.length - 1 ? <span aria-hidden="true" className="absolute top-8 bottom-0 left-[13px] w-px bg-border" /> : null}
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 flex size-7 items-center justify-center rounded-md border bg-card font-mono text-xs text-primary"
          >
            {i + 1}
          </span>
          <h3 id={s.id} className="scroll-mt-32 text-lg leading-7 font-semibold">
            <Inline tokens={paragraphTokens(s.title)} />
          </h3>
          <DocBlocks blocks={s.blocks} />
        </li>
      ))}
    </ol>
  );
}

function Blocks({ tokens }: { tokens: Token[] }): ReactNode {
  return tokens.map((t, i) => <Fragment key={i}>{drawBlock(t)}</Fragment>);
}

function drawBlock(t: Token): ReactNode {
  switch (t.type) {
    case "heading":
      return <HeadingView heading={t as Heading} />;
    case "paragraph":
      return (
        <p className="mt-4 leading-7 text-foreground/85">
          <Inline tokens={t.tokens} />
        </p>
      );
    // A list item's own line.
    case "text":
      return <Inline tokens={t.tokens ?? [t]} />;
    case "list":
      return <ListView list={t as Tokens.List} />;
    case "code":
      return <CodeView code={t as Tokens.Code} />;
    case "table":
      return <TableView table={t as Tokens.Table} />;
    case "blockquote":
      return <QuoteView quote={t as Tokens.Blockquote} />;
    case "hr":
      return <hr className="mt-10" />;
    case "space":
    case "checkbox":
      return null;
    default:
      throw new Error(`Docs: no way to draw a "${t.type}" (${t.raw.slice(0, 60)})`);
  }
}

function HeadingView({ heading }: { heading: Heading }) {
  const Tag = heading.depth === 2 ? "h2" : heading.depth === 3 ? "h3" : "h4";
  return (
    <Tag
      id={heading.id}
      className={cn(
        "group scroll-mt-32 font-semibold",
        heading.depth === 2 && "mt-14 text-2xl first:mt-8",
        heading.depth === 3 && "mt-10 text-lg",
        heading.depth > 3 && "mt-8 text-base",
      )}
    >
      <a href={`#${heading.id}`} className="outline-offset-4">
        <Inline tokens={heading.tokens} />
        <span aria-hidden="true" className="ml-2 font-normal text-primary opacity-0 transition-opacity group-hover:opacity-100">
          #
        </span>
      </a>
    </Tag>
  );
}

function ListView({ list }: { list: Tokens.List }) {
  const tasks = list.items.some((i) => i.task);
  const Tag = list.ordered ? "ol" : "ul";
  return (
    <Tag
      start={list.ordered && list.start !== 1 ? Number(list.start) : undefined}
      className={cn(
        "mt-4 space-y-2 leading-7 text-foreground/85",
        tasks ? "list-none" : "pl-6 marker:text-primary",
        !tasks && (list.ordered ? "list-decimal" : "list-disc"),
      )}
    >
      {list.items.map((item, i) =>
        tasks ? (
          <li key={i} className="flex gap-3">
            <SquareIcon aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-primary" />
            <div>
              <Blocks tokens={item.tokens} />
            </div>
          </li>
        ) : (
          <li key={i} className="pl-1 [&>ol]:mt-2 [&>p:first-child]:mt-0 [&>ul]:mt-2">
            <Blocks tokens={item.tokens} />
          </li>
        ),
      )}
    </Tag>
  );
}

/** A code block (its first line may say title="name"): always dark, coloured at build time, with a copy button. */
async function CodeView({ code }: { code: Tokens.Code }) {
  const [lang = "text"] = (code.lang ?? "text").split(/\s+/);
  const title = /title="([^"]+)"/.exec(code.lang ?? "")?.[1];
  const lines = await highlight(code.text, lang);
  return (
    <div className="relative mt-5 overflow-hidden rounded-lg border bg-terminal text-terminal-foreground">
      {title ? (
        <div className="border-b border-white/10 py-2 pr-12 pl-4 font-mono text-xs break-all text-terminal-foreground/60">{title}</div>
      ) : null}
      <CopyButton text={code.text} label="Copy code" className={cn("absolute right-1 z-10", title ? "top-0" : "top-1 bg-terminal")} />
      <pre tabIndex={0} className="overflow-x-auto p-4 pr-12 font-mono text-[13px] leading-relaxed">
        <code>
          {lines.map((line, i) => (
            <Fragment key={i}>
              {line.map((part, j) => (
                <span key={j} style={part.color ? { color: part.color } : undefined}>
                  {part.text}
                </span>
              ))}
              {i < lines.length - 1 ? "\n" : null}
            </Fragment>
          ))}
        </code>
      </pre>
    </div>
  );
}

function TableView({ table }: { table: Tokens.Table }) {
  const headless = table.header.every((h) => !h.text.trim());
  return (
    <div tabIndex={0} className="mt-5 overflow-x-auto rounded-lg border">
      <table className="w-full text-left text-sm">
        {headless ? null : (
          <thead className="bg-muted/60">
            <tr>
              {table.header.map((h, i) => (
                <th key={i} className="px-4 py-2.5 font-medium">
                  <Inline tokens={h.tokens} />
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className={cn("align-top", (i > 0 || !headless) && "border-t")}>
              {row.map((cell, j) => (
                <td key={j} className="min-w-28 px-4 py-3 leading-6 text-foreground/85">
                  <Inline tokens={cell.tokens} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const callouts = {
  NOTE: { label: "Note", icon: InfoIcon, box: "border-primary/30 bg-accent/50", mark: "text-primary" },
  TIP: { label: "Tip", icon: LightbulbIcon, box: "border-primary/30 bg-accent/50", mark: "text-primary" },
  IMPORTANT: { label: "Important", icon: InfoIcon, box: "border-primary/30 bg-accent/50", mark: "text-primary" },
  WARNING: { label: "Warning", icon: AlertTriangleIcon, box: "border-chart-3/40 bg-chart-3/10", mark: "text-chart-3" },
  CAUTION: { label: "Caution", icon: OctagonAlertIcon, box: "border-chart-5/40 bg-chart-5/10", mark: "text-chart-5" },
} as const;

function QuoteView({ quote }: { quote: Tokens.Blockquote }) {
  const first = quote.tokens[0] as Tokens.Paragraph | undefined;
  const kind = /^\[!([A-Z]+)\]/.exec(first?.text ?? "")?.[1] as keyof typeof callouts | undefined;
  const style = callouts[kind && kind in callouts ? kind : "NOTE"];
  const tokens = kind && first ? [withoutMarker(first), ...quote.tokens.slice(1)] : quote.tokens;
  const Icon = style.icon;
  return (
    <aside className={cn("mt-6 flex gap-3 rounded-lg border p-4", style.box)}>
      <Icon aria-hidden="true" className={cn("mt-0.5 size-4.5 shrink-0", style.mark)} />
      <div className="min-w-0 text-sm [&_p]:mt-2 [&_p]:leading-6 [&>p:first-of-type]:mt-0">
        <span className="sr-only">{style.label}: </span>
        <Blocks tokens={tokens} />
      </div>
    </aside>
  );
}

/** "[!NOTE]" and the line break after it, taken off the callout's first paragraph. */
function withoutMarker(p: Tokens.Paragraph): Tokens.Paragraph {
  const [head, ...rest] = p.tokens;
  const text = (head as Tokens.Text).text.replace(/^\[![A-Z]+\]\n?/, "");
  return { ...p, tokens: text ? [{ ...(head as Tokens.Text), text }, ...rest] : rest };
}

const paragraphTokens = (tokens: Token[]): Token[] => (tokens[0] as Tokens.Paragraph | undefined)?.tokens ?? [];

/** Words in a line: bold, code, links. */
export function Inline({ tokens }: { tokens?: Token[] }): ReactNode {
  return (tokens ?? []).map((t, i) => <Fragment key={i}>{drawInline(t)}</Fragment>);
}

function drawInline(t: Token): ReactNode {
  switch (t.type) {
    case "text":
      return "tokens" in t && t.tokens ? <Inline tokens={t.tokens} /> : decode(t.text as string);
    case "escape":
      return decode(t.text as string);
    // "<name>" written as plain text: shown as it is. Docs contain no HTML.
    case "html":
      return t.raw;
    case "strong":
      return (
        <strong className="font-semibold text-foreground">
          <Inline tokens={t.tokens} />
        </strong>
      );
    case "em":
      return (
        <em>
          <Inline tokens={t.tokens} />
        </em>
      );
    case "del":
      return <Inline tokens={t.tokens} />;
    case "br":
      return <br />;
    case "codespan": {
      const code = t.text as string;
      return (
        // A name stays in one piece; only what is longer than a phone's line may break.
        <code
          className={cn(
            "rounded-sm border bg-muted px-1 py-0.5 font-mono text-[0.85em] text-foreground",
            code.length > 32 ? "[overflow-wrap:anywhere]" : "whitespace-nowrap",
          )}
        >
          {code}
        </code>
      );
    }
    case "link":
      return (
        <DocLink href={t.href as string}>
          <Inline tokens={t.tokens} />
        </DocLink>
      );
    case "checkbox":
      return null;
    default:
      throw new Error(`Docs: no way to draw "${t.type}" in a line (${t.raw.slice(0, 60)})`);
  }
}

function DocLink({ href, children }: { href: string; children: ReactNode }) {
  const look = "font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";
  if (href.startsWith("/")) {
    return (
      <Link href={href as Route} className={look}>
        {children}
      </Link>
    );
  }
  const out = /^https?:/.test(href);
  return (
    <a href={href} className={look} {...(out ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}

const entities: Record<string, string> = { "&lt;": "<", "&gt;": ">", "&amp;": "&", "&quot;": '"', "&#39;": "'", "&nbsp;": "\u00a0" };
const decode = (s: string) => s.replace(/&(?:lt|gt|amp|quot|#39|nbsp);/g, (m) => entities[m] ?? m);
