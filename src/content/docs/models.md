---
title: Connect a model
description: Choose a model provider for the agent, add its key, or run a model on your own network.
---

The agent thinks with a model from a provider you choose. You add your own key, and the provider bills you directly.

## Add a key

:::tabs
@tab Zelyq Cloud
Open **Team settings → AI keys**, choose the provider and add the key. Only admins and owners can do this, and the whole team uses it.

@tab Self-hosted
Open **Settings → Model**, choose the **Provider**, and add its API key. This is the server's key. Each team can add its own under **Team settings → AI keys**.

By default the server's keys serve only the teams a server administrator belongs to. Other teams add their own. To let every team use the server's keys at your cost, set `ZELYQ_SHARE_SERVER_KEYS=true`.
:::

You can type the key, or pick it **From Vault** if you keep it there. Once saved, only its last four characters are ever shown.

> [!TIP]
> Set a monthly spending limit with the provider before you start. A request to the agent is usually many model calls: it reads files, writes, runs commands and checks the result.

## Providers

| Provider | Model used unless you choose | Get a key |
| --- | --- | --- |
| Claude (Anthropic) | `claude-opus-5-5` | [console.anthropic.com](https://console.anthropic.com/settings/keys) |
| Gemini (Google) | `gemini-pro-latest` | [aistudio.google.com](https://aistudio.google.com/apikey) |
| OpenAI | `gpt-6.1-terra` | [platform.openai.com](https://platform.openai.com/api-keys) |
| Grok (xAI) | `grok-4.6` | [console.x.ai](https://console.x.ai) |
| DeepSeek | `deepseek-v4-flash` | [platform.deepseek.com](https://platform.deepseek.com/api_keys) |
| Mistral | `mistral-large-latest` | [console.mistral.ai](https://console.mistral.ai/api-keys) |
| Groq | `llama-3.3-70b-versatile` | [console.groq.com](https://console.groq.com/keys) |
| OpenRouter | `anthropic/claude-sonnet-4.6` | [openrouter.ai](https://openrouter.ai/keys) |
| Self-hosted or custom endpoint | none, you name it | usually not needed |

The model field takes any name, so a model released today can be typed in today. The agent needs a model that can call tools in many steps and stream its answers. One that cannot will stall or return empty turns.

To use another model in one conversation only, pick it under the message box.

## Reasoning effort

**Reasoning effort** sets how long the model thinks: `low`, `medium`, `high` (the default), `xhigh` or `max`. Higher costs more and is slower, and helps with hard problems. Providers with only three levels treat `xhigh` and `max` as `high`.

## Run a model on your own network

With the custom provider, the model is any server that speaks the OpenAI chat-completions format, at an address you give. What the agent reads then never leaves your network.

In **Settings → Model**, choose **Self-hosted or custom endpoint**, or set it in `.env`:

```bash title=".env"
ZELYQ_PROVIDER=custom
ZELYQ_MODEL_BASE_URL=http://localhost:11434/v1   # Ollama
ZELYQ_MODEL=qwen3-coder:30b                      # as your server names it
```

- **The address** may be the root, end in `/v1`, or be the full `/v1/chat/completions` path.
- **Plain `http://` works only for this machine.** Anything else must use `https`, because file contents travel over that connection.
- **Ollama and vLLM are tested.** Other compatible servers may work. If one does not, you see its own error message.

> [!NOTE]
> Smaller local models are usually much worse at multi-step tool use than hosted frontier models. Choose this when your code must not leave your network.

## Use a subscription you already have

On a self-hosted Zelyq, if Claude Code or Codex is signed in on the same machine, **Settings → Model** offers **Use this instead**. It uses that sign-in in place of an API key. Check that your plan's terms allow it.

The Codex path relies on an endpoint OpenAI has not published for outside use, so it may stop working without notice.

## What is sent to the provider

To answer you, the agent sends the model what it reads: your messages, the files it opens and the output of the commands it runs. This is true wherever Zelyq runs, unless the model is on your own network. See [Security](/docs/security).

## If it does not work

| You see | Do this |
| --- | --- |
| No API key is set | Add one for the selected provider. Keys are not read from `.env` after the first start. |
| The provider rejected the credentials | Check the key was copied whole, belongs to the selected provider, and the account has credit. |
| Rate limit, or overloaded | The provider is busy or your account's limit is reached. Wait a minute and try again. |
| **missing** next to a Vault name | The secret was deleted from Vault. Pick another, or type the key. |
