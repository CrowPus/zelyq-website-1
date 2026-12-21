import { A, C, Callout, CodeBlock, H2, H3, OL, P, RefTable, UL } from "@/components/docs/prose";

export function SelfHostingDoc() {
  return (
    <>
      <H2 id="vm">On a VM or remote server</H2>
      <P>
        By default the UI and the previews only answer on the machine itself. Before the first start,
        set these in <C>.env</C> — replace <C>203.0.113.10</C> with your machine&apos;s address or domain:
      </P>
      <RefTable
        head={["Setting", "Set it to", "Why"]}
        rows={[
          [<C key="1">ZELYQ_WEB_HOST</C>, <C key="1v">0.0.0.0</C>, "Otherwise the web UI only answers on the machine itself"],
          [<C key="2">ZELYQ_PREVIEW_HOST</C>, <C key="2v">203.0.113.10</C>, "Otherwise app previews refuse your browser"],
          [<C key="3">ZELYQ_CORS_ORIGIN</C>, <C key="3v">http://203.0.113.10:5173</C>, "The address you open Zelyq at"],
          [<C key="4">ZELYQ_PUBLIC_URL</C>, <C key="4v">http://203.0.113.10:5173</C>, "Used in webhook and sign-in links"],
          [<C key="5">ZELYQ_ALLOW_REGISTRATION</C>, <><C>false</C>, once your account exists</>, "Otherwise anyone who finds the address can sign up"],
        ]}
      />
      <P>
        Open port <C>5173</C> and the preview ports (<C>ZELYQ_PREVIEW_PORT_MIN</C>–<C>MAX</C>, 4300–4399
        by default) in the firewall.
      </P>
      <Callout title="A preview says “refused to connect” but the rest works?">
        That&apos;s almost always <C>ZELYQ_PREVIEW_HOST</C> still at its default. Set it, then stop that
        app&apos;s preview so a fresh one starts with the new setting.
      </Callout>

      <H2 id="before-others-use-it">Before other people use it</H2>
      <H3>1. Isolation</H3>
      <P>
        The default <C>ZELYQ_RUNTIME=local</C> runs generated code as your user. That&apos;s fine for one
        trusted person. For anyone else, use container or remote mode — see{" "}
        <A href="/docs/security">Security</A>.
      </P>
      <H3>2. Close sign-up</H3>
      <P>
        The first account owns the instance. Then set <C>ZELYQ_ALLOW_REGISTRATION=false</C> and add people
        from the Team screen. Single sign-on with OIDC is also supported.
      </P>
      <H3>3. HTTPS and WebSockets</H3>
      <P>
        Put Zelyq behind a TLS proxy — session cookies are only marked <C>Secure</C> over HTTPS. When a
        proxy terminates TLS, set <C>ZELYQ_TRUST_PROXY=true</C>. Make sure the proxy forwards WebSocket
        upgrades for <C>/ws/*</C> with a long read timeout, because agent turns can run for minutes:
      </P>
      <CodeBlock
        title="nginx"
        code={`location /ws/ {
    proxy_pass http://zelyq-server:8787;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_read_timeout 3600s;
}

client_max_body_size 210m;   # uploads up to 200 MB`}
      />
      <H3>4. Previews on a real domain</H3>
      <P>
        Behind HTTPS, serve each preview from its own subdomain: a wildcard DNS record and certificate
        for <C>*.preview.example.com</C>, an nginx vhost that maps the port from the subdomain, and:
      </P>
      <CodeBlock title=".env" code="ZELYQ_PREVIEW_URL_TEMPLATE=https://p{port}.preview.example.com" />
      <P>
        The complete nginx example is in{" "}
        <A href="https://github.com/CrowPus/Zelyq/blob/main/docs/self-hosting.md">self-hosting.md</A>.
      </P>

      <H2 id="postgres">PostgreSQL</H2>
      <P>
        SQLite is the default. To use PostgreSQL, set <C>DATABASE_URL</C>. Migrations run automatically
        when the server starts.
      </P>
      <CodeBlock title=".env" code="DATABASE_URL=postgres://zelyq:zelyq@postgres:5432/zelyq" />

      <H2 id="backups">Backups</H2>
      <UL>
        <li><strong>Database</strong> — <C>pnpm db:backup</C> for SQLite (safe while running), or <C>pg_dump</C>. Don&apos;t just copy <C>zelyq.db</C>: recent writes may still be in the WAL file.</li>
        <li><strong>App files</strong> — the workspace folder, by snapshot or <C>rsync</C>.</li>
        <li><strong>Generated images and videos</strong> — their asset folders.</li>
        <li><strong>The encryption key</strong> — <C>ZELYQ_SECRET_KEY</C>. Without it, stored keys and Vault secrets can&apos;t be read.</li>
      </UL>

      <H2 id="upgrading">Upgrading</H2>
      <P>
        <C>data/</C>, <C>workspace/</C> and <C>.env</C> are ignored by Git, and migrations only add to the
        schema — an upgrade never touches your data. Still, back up first:
      </P>
      <CodeBlock
        shell
        code={`# stop BOTH the server and the agent first
cp -a data ~/zelyq-data-backup-$(date +%F)
cp -a workspace ~/zelyq-workspace-backup-$(date +%F)
cp .env ~/zelyq-env-backup-$(date +%F)
git pull
pnpm install
pnpm build
# start BOTH again`}
      />
      <OL>
        <li>Restart <strong>both</strong> processes — a server-only restart leaves the agent on old code.</li>
        <li>Run Git as the user who owns the folder, not as root.</li>
        <li>With Docker: <C>git pull</C>, then <C>docker compose -f docker/docker-compose.yml up -d --build</C>.</li>
      </OL>
    </>
  );
}
