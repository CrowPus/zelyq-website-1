import { A, C, Callout, CodeBlock, H2, P, RefTable } from "@/components/docs/prose";

export function ModelsDoc() {
  return (
    <>
      <P>
        The agent can run on any of these providers. Only the selected provider&apos;s key is needed. Pick
        one in <strong>Settings → Model</strong>, or set it for the whole server in <C>.env</C> with{" "}
        <C>ZELYQ_PROVIDER</C>.
      </P>

      <H2 id="providers">Providers</H2>
      <RefTable
        head={["ZELYQ_PROVIDER", "Provider", "Key"]}
        rows={[
          [<C key="1">anthropic</C>, "Claude (the default)", <C key="k1">ANTHROPIC_API_KEY</C>],
          [<C key="2">google</C>, "Gemini", <C key="k2">GEMINI_API_KEY</C>],
          [<C key="3">openai</C>, "OpenAI", <C key="k3">OPENAI_API_KEY</C>],
          [<C key="4">deepseek</C>, "DeepSeek", <C key="k4">DEEPSEEK_API_KEY</C>],
          [<C key="5">mistral</C>, "Mistral", <C key="k5">MISTRAL_API_KEY</C>],
          [<C key="6">xai</C>, "Grok", <C key="k6">XAI_API_KEY</C>],
          [<C key="7">groq</C>, "Groq", <C key="k7">GROQ_API_KEY</C>],
          [<C key="8">openrouter</C>, "OpenRouter", <C key="k8">OPENROUTER_API_KEY</C>],
          [<C key="9">custom</C>, "Any OpenAI-compatible endpoint", "usually none"],
        ]}
      />
      <P>
        Every provider has a sensible default model except <C>custom</C>. Override it with{" "}
        <C>ZELYQ_MODEL</C>; it&apos;s free text, so a new model name works the day it ships.{" "}
        <C>GET /api/health</C> shows the active provider and model.
      </P>

      <H2 id="switching">Switching provider</H2>
      <CodeBlock
        title=".env"
        code={`ZELYQ_PROVIDER=google
GEMINI_API_KEY=...
# ZELYQ_MODEL unset -> the provider's default`}
      />
      <P>
        Restart the agent. Existing conversations keep the model they started on, and stay labelled
        with it.
      </P>

      <H2 id="local">Keep your code on your own network</H2>
      <P>
        With <C>custom</C>, the model can be one you run yourself — so your project&apos;s files never leave
        your network. Zelyq is tested against <strong>Ollama</strong> and <strong>vLLM</strong>.
      </P>
      <CodeBlock
        title=".env"
        code={`ZELYQ_PROVIDER=custom
ZELYQ_MODEL_BASE_URL=http://localhost:11434/v1   # Ollama
ZELYQ_MODEL=qwen3-coder:30b                      # as your server names it
# no key needed`}
      />
      <Callout kind="warning" title="Plain http:// only works on this machine">
        Everything the agent reads crosses this connection, so Zelyq refuses unencrypted{" "}
        <C>http://</C> to another host. Use <C>https</C> for anything not on <C>localhost</C>.
      </Callout>
      <P>
        Smaller local models are usually noticeably weaker at agentic tool use than frontier hosted
        models. Choose this when the code genuinely must not leave.
      </P>

      <H2 id="subscription">Using a subscription instead of a key</H2>
      <P>
        If Claude Code or Codex is already signed in on the machine running the Zelyq server, Settings
        offers <strong>Use this instead</strong> next to that provider&apos;s key field, so you can use a
        subscription you already pay for. See{" "}
        <A href="https://github.com/CrowPus/Zelyq/blob/main/docs/configuration.md">configuration.md</A>{" "}
        for the details and caveats.
      </P>
    </>
  );
}
