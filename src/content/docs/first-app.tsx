import { A, C, Callout, H2, OL, P, UL } from "@/components/docs/prose";

export function FirstAppDoc() {
  return (
    <>
      <H2 id="connect-a-model">1. Connect a model</H2>
      <P>
        Open <strong>Settings → Model</strong>, choose a provider and add its API key — type it in, or
        pick it <strong>From Vault</strong>. Keys are encrypted and never shown again. Keys are not read
        from <C>.env</C> after the first start; Settings is where they live.
      </P>

      <H2 id="create-an-app">2. Create an app</H2>
      <P>Open <strong>Apps</strong> and click <strong>New app</strong>. Pick a stack:</P>
      <UL>
        <li><strong>React + Vite + Tailwind</strong> — the default.</li>
        <li><strong>Next.js</strong> — App Router, server rendering, SEO and forms built in.</li>
        <li><strong>React + FastAPI</strong> — with a Python backend.</li>
        <li><strong>Expo — React Native</strong> — previews in the browser through Expo web.</li>
      </UL>
      <P>
        The app is created in <C>./workspace/&lt;app-id&gt;</C>. They are ordinary files — open them in
        your editor whenever you like.
      </P>

      <H2 id="preview">3. Start the preview</H2>
      <P>
        The first start runs <C>npm install</C>, so give it a minute. The dev server gets a port from the
        preview range and the UI shows it next to the chat.
      </P>

      <H2 id="ask">4. Ask for a change</H2>
      <P>Be concrete. For example:</P>
      <Callout title="Example prompt">
        Add a pricing page with three tiers and a monthly/annual toggle, linked from the header.
      </Callout>
      <P>
        Tool calls appear as they run — expand one to see its output. Files the agent touches refresh in
        the file tree.
      </P>

      <H2 id="modes">Modes for bigger work</H2>
      <P>Under the message box is a row of mode buttons. No mode is fine for a small change. For more:</P>
      <UL>
        <li><strong>Engineer Mode</strong> — for a feature or refactor you want to review. It says what it verified, what it assumed, and which alternative it didn&apos;t pick.</li>
        <li><strong>Architect Mode</strong> — for a whole app. It interviews you, writes a design package to <C>architecture/</C>, waits for “build it”, then builds and runs the Designer agent.</li>
        <li><strong>Auto Mode</strong> — with Architect on, runs the build passes on its own.</li>
      </UL>

      <H2 id="troubleshooting">If something goes wrong</H2>
      <OL>
        <li><strong>“No … API key is set”</strong> — add the key in Settings → Model.</li>
        <li><strong>The preview never becomes ready</strong> — open the Logs panel. It&apos;s nearly always a failed install or a syntax error; ask the agent to fix what the log says.</li>
        <li><strong>Nothing streams into the chat</strong> — open <C>/api/health</C>. If <C>agent.status</C> isn&apos;t <C>ok</C>, the agent process is down.</li>
      </OL>

      <H2 id="next">Next</H2>
      <P>
        Put a secret in Vault, add a pipeline that tests your app, and deploy it with automatic
        rollback — the{" "}
        <A href="https://github.com/CrowPus/Zelyq/blob/main/docs/tutorial.md">full tutorial</A> walks
        through each step.
      </P>
    </>
  );
}
