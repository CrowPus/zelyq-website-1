---
title: Integrations
description: Connect the services your team already uses, and let the agent and Ops work with them.
---

A service is connected once for the team, under **Team settings → Integrations**. After that the agent, Ops and pipelines can use it without anyone passing keys around.

| Service | What it is used for |
| --- | --- |
| [GitHub](/docs/github) | Import, push, pull requests, new repositories, pipeline triggers and checks |
| [GitLab, Bitbucket](/docs/connected-services) | Push, pull, merge requests and pipeline checkouts |
| [Supabase](/docs/supabase) | A database, sign-in, storage and Edge Functions for an app |
| [Figma](/docs/figma) | Build a page from a frame |
| [Stripe, Resend](/docs/connected-services) | Payments and email in your app |
| [Linear, Jira](/docs/connected-services) | Read an issue before building it, comment on it, move it along |
| [Sentry](/docs/connected-services) | Look at the errors when something is broken |
| [Cloudflare, Vercel, Netlify](/docs/connected-services) | DNS records, projects and deployments there |
| [Slack, Telegram, Discord](/docs/notifications) | Alerts, and a message when the agent is done |

## Who sees what

Only team admins connect and disconnect. Everyone in the team sees what is connected, and nobody sees the token: Zelyq keeps it encrypted and makes every call itself.

What the agent changes in a service, it changes because you asked. What Ops changes is a step in a plan that a person approves.

## Build your own

To connect a tool of yours to Zelyq, use [the API and OAuth](/docs/api). To let an AI tool work inside Zelyq, create an [outside agent](/docs/agents).
