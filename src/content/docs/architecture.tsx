import { A, C, CodeBlock, H2, P, RefTable, UL } from "@/components/docs/prose";

export function ArchitectureDoc() {
  return (
    <>
      <P>Zelyq is three main processes over four shared packages, plus a runner for your machines.</P>

      <H2 id="shape">The shape</H2>
      <CodeBlock
        title="overview"
        code={`Browser
  │  REST (state) + WebSocket (the conversation)
  ▼
apps/server ──HTTP/SSE──▶ apps/agent
  │ owns the database        │ owns the model loop
  └──────────┬───────────────┘
             ▼
     RuntimeDriver  ── the only path to disk and shell
             │
   local · container (one per project) · remote host`}
      />

      <H2 id="apps">Apps</H2>
      <RefTable
        head={["Part", "Responsibility"]}
        rows={[
          [<C key="1">apps/web</C>, "The interface: chat, editor and preview, Studio, Vault, Pipelines, Deployments."],
          [<C key="2">apps/server</C>, "Teams, apps, Vault, the pipeline engine and deploys. The only process that talks to the database."],
          [<C key="3">apps/agent</C>, <>The model loop. It never touches files itself — every tool goes through the <C>RuntimeDriver</C>.</>],
          [<C key="4">apps/runner</C>, "Installed on your machines. It connects out to Zelyq and runs pipelines and deploys."],
          [<C key="5">apps/cli</C>, <>The <C>zelyq</C> command line, e.g. <C>zelyq vault run</C>.</>],
          [<C key="6">apps/registry</C>, "The signed plugin registry."],
        ]}
      />

      <H2 id="packages">Packages</H2>
      <RefTable
        head={["Package", "Responsibility"]}
        rows={[
          [<C key="1">@zelyq/core</C>, "Domain types, the pipeline file format and the wire protocol, as Zod schemas."],
          [<C key="2">@zelyq/runtime</C>, <><C>RuntimeDriver</C> and its implementations — the only code that starts processes.</>],
          [<C key="3">@zelyq/db</C>, "Drizzle schema and migrations: SQLite by default, PostgreSQL when you scale."],
          [<C key="4">@zelyq/tools</C>, <>The agent&apos;s tools, written once against <C>RuntimeDriver</C>.</>],
        ]}
      />

      <H2 id="why">Why three processes</H2>
      <UL>
        <li><strong>The agent is the part that hangs.</strong> A model turn can run for minutes and hold a lot of memory. Isolating it keeps the API up and lets the agent move to a bigger machine.</li>
        <li><strong>The runtime is the part that is dangerous.</strong> Keeping execution behind one interface makes it swappable for a sandboxed host without touching anything else.</li>
        <li><strong>The UI changes most often.</strong> It&apos;s a static bundle that ships without rebuilding the server.</li>
      </UL>

      <H2 id="runtime">The runtime seam</H2>
      <P>
        Every file read, file write, shell command and dev server goes through <C>RuntimeDriver</C>. Because
        the agent has no other way to reach a disk, moving from a laptop to a sandboxed cluster is a
        configuration change, not a rewrite.
      </P>

      <H2 id="more">Read more</H2>
      <P>
        The full write-up, including request paths and access control, is in{" "}
        <A href="https://github.com/CrowPus/Zelyq/blob/main/docs/architecture.md">architecture.md</A>.
      </P>
    </>
  );
}
