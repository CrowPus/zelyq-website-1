---
title: Start on Zelyq Cloud
description: Create an account, connect a model and build your first app without installing anything.
---

:::steps
### Create your account

Go to [accounts.zelyq.dev/signup](https://accounts.zelyq.dev/signup) and sign up. You arrive in Zelyq with a team of your own. Everything you make belongs to that team, and you can invite others to it later.

### Connect a model

The agent works with a model from a provider you choose, on your own key. Until one is connected, it cannot build.

1. Create an API key with a provider, for example [Claude](https://console.anthropic.com/settings/keys), [Gemini](https://aistudio.google.com/apikey) or [OpenAI](https://platform.openai.com/api-keys).
2. In Zelyq, open **Team settings → AI keys**, choose the provider and add the key.

The key is stored encrypted and never shown again. [Connect a model](/docs/models) lists every provider and what to pick.

### Create an app

Open **Apps** and press **New app**. Give it a name, choose a [stack](/docs/stacks), and create it.

### Ask for something

Type what you want in the chat and press **Enter**. Something concrete works best:

```text
A status page for my services: a list with name, address and state,
a detail page with the last 30 checks, and a dark theme.
```

The agent plans, writes the files, starts the preview and checks its own work. You see every step as it happens.

### Change it

Ask for the next thing, one change at a time. Every turn that changed files ends with **Undo this turn**, so trying something costs nothing.
:::

## Next

:::cards
- [Work with the agent](/docs/apps) — The chat, the preview, the code and the plan.
- [From an app to production](/docs/tutorial) — Test it, deploy it to your own machine, roll it back.
- [Invite your team](/docs/teams) — Roles and what each may do.
:::
