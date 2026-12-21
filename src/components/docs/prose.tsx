import { AlertTriangleIcon, InfoIcon } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { cn } from "@/lib/utils";

/** Building blocks for docs pages, so every page reads the same. */

export function DocHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className="border-b pb-8">
      <h1 className="text-4xl font-semibold sm:text-5xl">{title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{description}</p>
    </header>
  );
}

export function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mt-12 scroll-mt-24 text-2xl font-semibold">
      <a href={`#${id}`} className="hover:text-primary">
        {children}
      </a>
    </h2>
  );
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="mt-8 text-lg font-semibold">{children}</h3>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 leading-7 text-foreground/85">{children}</p>;
}

export function UL({ children }: { children: React.ReactNode }) {
  return <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-foreground/85 marker:text-primary">{children}</ul>;
}

export function OL({ children }: { children: React.ReactNode }) {
  return <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-foreground/85 marker:text-primary">{children}</ol>;
}

export function C({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-md border bg-muted px-1.5 py-0.5 font-mono text-[0.85em] break-words text-foreground">
      {children}
    </code>
  );
}

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/** A code block. `shell` prefixes each line with a prompt. */
export function CodeBlock({ code, title, shell = false }: { code: string; title?: string; shell?: boolean }) {
  const lines = code.replace(/\n$/, "").split("\n");
  return (
    <div className="mt-5 overflow-hidden rounded-lg border bg-terminal text-terminal-foreground">
      <div className="flex items-center justify-between border-b border-white/10 py-1.5 pr-2 pl-4">
        <span className="font-mono text-xs text-terminal-foreground/50">{title ?? (shell ? "bash" : "")}</span>
        <CopyButton text={lines.join("\n")} />
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
        <code>
          {lines.map((l, i) => (
            <div key={i}>
              {shell && l && !l.startsWith("#") ? <span className="select-none text-primary">$ </span> : null}
              <span className={l.startsWith("#") ? "text-terminal-foreground/45" : undefined}>{l || " "}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}

export function Callout({
  kind = "info",
  title,
  children,
}: {
  kind?: "info" | "warning";
  title: string;
  children: React.ReactNode;
}) {
  const Icon = kind === "warning" ? AlertTriangleIcon : InfoIcon;
  return (
    <div
      className={cn(
        "mt-6 flex gap-3 rounded-lg border p-4",
        kind === "warning"
          ? "border-chart-3/40 bg-chart-3/10"
          : "border-primary/30 bg-accent/60",
      )}
    >
      <Icon className={cn("mt-0.5 size-5 shrink-0", kind === "warning" ? "text-chart-3" : "text-primary")} />
      <div className="text-sm leading-6">
        <p className="font-semibold">{title}</p>
        <div className="mt-1 text-foreground/80">{children}</div>
      </div>
    </div>
  );
}

/** A two- or three-column reference table. */
export function RefTable({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-lg border">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted/60">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-2.5 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t align-top">
              {r.map((cell, j) => (
                <td key={j} className="px-4 py-3 leading-6 text-foreground/85">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
