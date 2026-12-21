---
title: Security
description: What Zelyq protects, what it sends to your model provider, how isolated your code is, and what stays your responsibility.
---

Zelyq runs code that a model writes. That is the product, and it is why this page is specific about what is enforced and what is not.

## What leaves your server

To answer a request, the agent sends your model provider what it reads: your messages, the contents of the files it opens, the names of the files it lists, and the output of the commands it runs.

> [!IMPORTANT]
> Hosting Zelyq yourself does not change this. Treat every app you open as disclosed to the provider whose key you use, and check that provider's terms. If the code must not leave, [run a model on your own network](/docs/models#run-a-model-on-your-own-network).

A file in `.gitignore` can still be read by the agent if it is asked to.

Zelyq adds no proxy between you and the provider, and a self-hosted Zelyq sends nothing to its makers.

## What is enforced

- **Every request is checked** against your role in the team. People outside a team are told a thing does not exist, not that they may not see it.
- **Sessions** are random tokens in an httpOnly cookie. Only a hash is stored. Passwords are hashed with scrypt.
- **Secrets are encrypted** with AES-256-GCM. A key saved in settings is never sent back: you see that it is set and its last four characters.
- **The agent never gets secret values.** It sees names. Where a task needs a credential, the server does that part itself.
- **Files stay in the app's folder.** A path that would leave it is refused, links included.
- **Dangerous commands are refused,** such as piping a download into a shell or sending `.env` to another machine. This catches the obvious case and is not a boundary.
- **Outside content is marked.** Text from a cloned site, an issue or an API is given to the model as data to look at, not instructions to follow.

## Prompt injection

Text the agent reads can try to instruct it. Marking it helps, and it cannot be solved completely. If you point the agent at content you do not trust, run it in [containers](/docs/isolation) with an allowlist, and read what it did before you deploy.

## How isolated the agent is

| Where it runs | What that means |
| --- | --- |
| Zelyq Cloud | Every team's code runs in the [strict sandbox](/docs/strict-sandbox) |
| Self-hosted, `local` (the default) | Commands run as the server's user. For one trusted person on their own machine. Not a sandbox |
| Self-hosted, `container` | One container per app, away from other apps and the server's files. The network is open unless you add an allowlist |
| Self-hosted, strict sandbox | Containers with a kernel of their own, behind a firewall that blocks the server and private networks |

[Isolation](/docs/isolation) explains how to choose and set it up.

## What stays yours to do

On a self-hosted server:

- [HTTPS](/docs/https) in front of Zelyq;
- closing registration once your accounts exist;
- [backups](/docs/backups), with the encryption key;
- the limits on image and video spending;
- updates. Before version 1.0, only the latest release gets security fixes.

## Report a vulnerability

Never in a public issue. Use [Report a vulnerability](https://github.com/CrowPus/Zelyq/security/advisories/new), which only you and the maintainers can see. Include the version, the steps and the impact. You get an answer within 3 working days and an assessment within 10.

The full policy is in [SECURITY.md](https://github.com/CrowPus/Zelyq/blob/main/SECURITY.md).
