import Link from "next/link";
import { A, C, H2, P, RefTable, UL } from "@/components/docs/prose";
import { siteConfig } from "@/config/site";

export function IntroductionDoc() {
  return (
    <>
      <P>
        Zelyq is an open-source, self-hosted developer platform. You describe an app, an AI agent builds
        it in real files you own, and Zelyq tests, secures and deploys it on your own machines. It
        replaces a stack of separate tools — an AI app builder, a secrets manager, a CI service and a
        deploy tool — with one platform.
      </P>

      <H2 id="what-you-get">What you get</H2>
      <RefTable
        head={["Part", "What it does"]}
        rows={[
          [<Link key="a" href="/en/features/apps" className="font-medium text-primary">Apps</Link>, "An agent plans, writes files, runs commands and starts a live preview."],
          [<Link key="v" href="/en/features/vault" className="font-medium text-primary">Vault</Link>, <>Encrypted secrets that apps and pipelines use as <C>vault://NAME</C>.</>],
          [<Link key="p" href="/en/features/pipelines" className="font-medium text-primary">Pipelines</Link>, "YAML pipelines on the Zelyq server or on your own Linux, macOS and Windows machines."],
          [<Link key="d" href="/en/features/deployments" className="font-medium text-primary">Deployments</Link>, "Per-environment deploys with approvals and automatic rollback."],
          [<Link key="s" href="/en/features/studio" className="font-medium text-primary">Studio</Link>, "Image and video generation on your own provider keys."],
          [<Link key="t" href="/en/features/teams" className="font-medium text-primary">Teams</Link>, "Roles (viewer, editor, admin, owner) and an activity log."],
        ]}
      />

      <H2 id="principles">Principles</H2>
      <UL>
        <li><strong>Self-hosted.</strong> It runs on your laptop or your server.</li>
        <li><strong>Bring your own model.</strong> Claude, Gemini, OpenAI and others — or a model on your own network.</li>
        <li><strong>No telemetry.</strong> Zelyq sends nothing to its maintainers.</li>
        <li><strong>Plain files.</strong> Every app is an ordinary folder you can open, edit and commit.</li>
      </UL>

      <H2 id="status">Project status</H2>
      <P>
        Zelyq is early and moving fast. Breaking changes are possible before 1.0, so read the{" "}
        <A href={`${siteConfig.links.github}/blob/main/CHANGELOG.md`}>changelog</A> before you upgrade.
      </P>

      <H2 id="next">Where to go next</H2>
      <UL>
        <li><A href="/docs/installation">Install Zelyq</A> from source or with Docker.</li>
        <li><A href="/docs/first-app">Build your first app</A> in a few minutes.</li>
        <li>Running it for a team? Read <A href="/docs/self-hosting">Self-hosting</A> and <A href="/docs/security">Security</A> first.</li>
      </UL>
    </>
  );
}
