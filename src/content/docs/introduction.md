---
title: What is Zelyq?
description: Zelyq is an open-source developer platform. An AI agent builds your app in real files, and the same place keeps its secrets, tests it and runs it on your own machines.
---

Zelyq covers the whole life of an app, from the first prompt to production. You describe what you want, an agent writes it in an ordinary project you can open in any editor, and the rest of the platform takes it from there: secrets, tests, builds, deploys and roll backs.

It is organised the way the work goes.

:::cards
- [Build](/docs/apps) — Describe an app and the agent builds it, with a live preview. Make images and video for it in Studio, or let your own AI tools work on it.
- [Secure](/docs/vault) — Vault keeps every key once, encrypted, and hands it only to what needs it. Roles decide who may do what.
- [Ship](/docs/pipelines) — Pipelines test and build every change. Deployments run the app on your own servers and put the last version back if a new one fails.
:::

## What makes it different

- **You choose the stack.** Start from React + Vite, Next.js, Expo, React + FastAPI or a NestJS API. The code is a normal project in that stack, with no Zelyq runtime inside it. See [Stacks](/docs/stacks).
- **You bring the model.** Claude, Gemini, OpenAI, Grok, DeepSeek, Mistral, Groq, OpenRouter, or a model on your own network. You pay the provider directly. See [Connect a model](/docs/models).
- **It runs on your machines.** Pipelines and deployed apps run on servers you own, reached over SSH or by a small runner that connects out to Zelyq.
- **It is open source.** Zelyq is licensed under the AGPL-3.0. You can read it, change it and host it yourself.

## Two ways to use it

| | Zelyq Cloud | Self-hosted |
| --- | --- | --- |
| Where it runs | On our servers, at [app.zelyq.dev](https://app.zelyq.dev) | On your computer or your own server |
| Set-up | Create an account | [Install it](/docs/installation) with Node and pnpm, or Docker |
| Model keys | Your team's own | Your own |
| Deploy targets | Your own machines | Your own machines |
| Updates | Done for you | [You update it](/docs/upgrading) |

The product is the same in both. Where a page applies to only one of them, it says so.

## What Zelyq is not

- **Not a model.** The agent needs a model provider's key before it can build anything.
- **Not a host for your live apps.** A deployed app runs on a machine you connect.
- **Not a black box.** Every file, command and check the agent runs is shown, and every change can be undone.

## Next

:::cards
- [Start on Zelyq Cloud](/docs/quickstart) — From sign-up to a running app.
- [Install it yourself](/docs/installation) — Run Zelyq on your computer.
- [From an app to production](/docs/tutorial) — Secrets, a pipeline, a deploy and a roll back, once, end to end.
:::
