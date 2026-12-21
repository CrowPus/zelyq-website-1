import { A, C, Callout, CodeBlock, H2, H3, P, RefTable, UL } from "@/components/docs/prose";

export function InstallationDoc() {
  return (
    <>
      <H2 id="requirements">Requirements</H2>
      <UL>
        <li><strong>Node 20.12 or newer</strong> (22 recommended). Check with <C>node -v</C>.</li>
        <li><strong>pnpm 9</strong> or newer. <C>corepack enable</C> gives you the version the repo pins.</li>
        <li>An API key for one model provider — or a model you run yourself. See <A href="/docs/models">Models</A>.</li>
      </UL>
      <P>Or skip Node entirely and use Docker (below).</P>

      <H2 id="from-source">From source</H2>
      <CodeBlock
        shell
        code={`git clone https://github.com/CrowPus/Zelyq.git
cd Zelyq
cp .env.example .env
pnpm install
pnpm dev`}
      />
      <P>Three processes start:</P>
      <RefTable
        head={["Process", "Address", "What it does"]}
        rows={[
          ["web", <C key="w">http://localhost:5173</C>, "The UI you use"],
          ["server", <C key="s">http://127.0.0.1:8787</C>, "API, WebSocket and the database"],
          ["agent", <C key="a">http://127.0.0.1:8788</C>, "The model loop and its tools"],
        ]}
      />
      <P>
        Open <C>http://localhost:5173</C> and create the first account. That account administers the
        instance and owns a team.
      </P>
      <Callout title="Running on a VM or remote server?">
        Change a few addresses in <C>.env</C> before the first start, or the UI and previews will only
        answer on the machine itself. See <A href="/docs/self-hosting#vm">Self-hosting</A>.
      </Callout>

      <H2 id="docker">With Docker</H2>
      <CodeBlock
        shell
        code={`git clone https://github.com/CrowPus/Zelyq.git
cd Zelyq
cp .env.example .env
docker compose -f docker/docker-compose.yml up --build`}
      />
      <P>
        Zelyq is then on <C>http://localhost:8787</C> — in Docker the server serves the built UI, so
        there is no separate web container. Your data lives in the <C>zelyq-data</C> volume.
      </P>
      <Callout kind="warning" title="Never run docker compose down -v">
        The <C>-v</C> flag deletes the <C>zelyq-data</C> volume, and your database and app files with it.
      </Callout>

      <H2 id="windows">Windows</H2>
      <P>Zelyq runs on Windows in PowerShell or Windows Terminal — no WSL needed. Two tips:</P>
      <H3>“Cannot find native binding” on first run</H3>
      <P>This is a stale entry in pnpm&apos;s cache, not a problem with the repo. Run:</P>
      <CodeBlock title="powershell" code="pnpm install --force" />
      <H3>Use a plain folder</H3>
      <P>
        Clone into something like <C>C:\dev\zelyq</C>, not a OneDrive, Dropbox or Google Drive folder —
        syncing tools lock files inside <C>node_modules</C>.
      </P>

      <H2 id="where-things-live">Where things live</H2>
      <CodeBlock
        code={`./data/zelyq.db          the database (SQLite by default)
./workspace/<id>/        one folder per app — real files
./workspace/.snapshots/  snapshot copies`}
        title="layout"
      />
      <P>
        Deleting <C>./data</C> and <C>./workspace</C> resets Zelyq completely. Next:{" "}
        <A href="/docs/first-app">build your first app</A>.
      </P>
    </>
  );
}
