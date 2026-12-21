import { A, C, Callout, H2, P, RefTable, UL } from "@/components/docs/prose";

export function SecurityDoc() {
  return (
    <>
      <P>
        Zelyq runs code that a language model writes. That is the product — so the runtime boundary is
        the security boundary. Read this before you let other people use your instance.
      </P>

      <H2 id="model-vendor">Your code is sent to your model provider</H2>
      <P>
        To answer a prompt, the agent sends what it reads — file contents, command output, your
        prompts — to the model provider you configured. Self-hosting moves <em>execution</em> onto your
        machine; it does not keep your source code there.
      </P>
      <UL>
        <li>Treat every project you open in Zelyq as shared with your model provider.</li>
        <li>Your agreement with that provider governs the data — retention, training use, jurisdiction.</li>
        <li>Zelyq adds no proxy of its own and sends nothing to its maintainers.</li>
        <li>To keep code on your network, run your own model with <A href="/docs/models#local">the <C>custom</C> provider</A>.</li>
      </UL>

      <H2 id="runtime-modes">Runtime modes</H2>
      <RefTable
        head={["ZELYQ_RUNTIME", "Where code runs", "Use for"]}
        rows={[
          [<C key="1">local</C>, "As child processes of the server, with your user's permissions. Not a sandbox.", "One trusted developer on their own machine"],
          [<C key="2">container</C>, "One container per project: capabilities dropped, read-only root, resource limits, no cross-project traffic.", "A partial boundary — read the note below"],
          [<C key="3">remote</C>, "On a runtime host you deploy, which should isolate each project.", "Anything shared, internet-reachable or multi-tenant"],
        ]}
      />
      <Callout kind="warning" title="Container mode is not a complete sandbox by default">
        Outbound network access is open by default (the cloud metadata endpoint is always blocked).
        Restrict it with <C>ZELYQ_CONTAINER_EGRESS_ALLOWLIST</C>, a comma-separated list of hostnames
        projects may reach, and check <C>GET /api/health</C> to confirm the rules are in place.
      </Callout>

      <H2 id="accounts">Accounts and roles</H2>
      <P>
        Roles don&apos;t sandbox anything: an <C>editor</C> can make the agent run commands, and in local mode
        those run as the server&apos;s user. Give <C>editor</C> only to people you&apos;d trust with a shell on
        that machine; <C>viewer</C> is for everyone else. Close sign-up with{" "}
        <C>ZELYQ_ALLOW_REGISTRATION=false</C> once your account exists.
      </P>

      <H2 id="secrets">Secrets</H2>
      <P>
        Stored keys and Vault secrets are encrypted at rest with AES-256-GCM. Back up the encryption key (
        <C>ZELYQ_SECRET_KEY</C>) somewhere safe — without it, they cannot be read.
      </P>

      <H2 id="reporting">Reporting a vulnerability</H2>
      <P>
        Please don&apos;t open a public issue. Report privately through GitHub&apos;s{" "}
        <A href="https://github.com/CrowPus/Zelyq/security/advisories/new">Report a vulnerability</A>{" "}
        form. The full threat model is in{" "}
        <A href="https://github.com/CrowPus/Zelyq/blob/main/SECURITY.md">SECURITY.md</A>.
      </P>
    </>
  );
}
