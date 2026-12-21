---
title: Server settings
description: What an administrator sets for the whole server, section by section.
---

Server settings apply to every team. Only server administrators see them. Most can also be set as [environment variables](/docs/configuration).

> [!NOTE]
> The environment wins. A field that shows a name such as `ZELYQ_PREVIEW_HOST` is set there and can only be changed there. A field marked **restart** applies after the next start.

| Section | What it holds |
| --- | --- |
| **Model** | The provider, model and key the agent uses, and the reasoning effort. See [Connect a model](/docs/models) |
| **Image generation, Video generation** | Studio's providers, keys and spending limits. See [Images](/docs/studio-images) and [Video](/docs/studio-video) |
| **Voice input** | The speech-to-text provider and model |
| **Access** | Whether people may sign up, and how long a sign-in lasts (30 days by default) |
| **Runtime** | Where commands run, and which sites containers may reach. See [Isolation](/docs/isolation) |
| **Pipelines** | The local runner: in a container, on the server, or off. Its image, how many runs at once, and how long runs and artifacts are kept |
| **Preview** | How previews are reached. See [Preview domains](/docs/preview-domains) |
| **Storage** | Where unused apps sleep. See [Storage](/docs/storage) |
| **Ops** | The model Ops thinks with |
| **Email** | The mail server, and the public address used in links |
| **Integrations** | The server's [GitHub](/docs/github), Figma and Supabase connections |
| **Users** | Every account on the server |
| **Plans** | What each team may use |
| **API keys** | Keys for the [admin API](/docs/admin-api) |
| **Instance status** | Whether each part is running, and which skills and tools are loaded |

## Email

Set up a mail server so Zelyq can send invitations, alerts and password resets. Turn on password resets and email invitations only when the server's public address is one others can reach. On your own computer the links would lead nowhere.

## Keep an eye on

- **Users:** anyone you do not recognise should not be there.
- **Open registration:** off, on any server reachable from the internet.
- **Instance status:** if something is red, restart Zelyq first.
