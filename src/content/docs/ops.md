---
title: Ops
description: The DevOps engineer built into Zelyq. Ask it why something is slow, let it watch your apps, and approve what it changes.
---

Ops looks after your team's machines, environments and apps. Talk to it like a colleague: ask what changed, why a site is slow, or to put a new app online.

## Set it up

An admin switches Ops on for the team and chooses what it may reach.

1. Open **Ops → Access**.
2. For each machine, environment, pipeline, app and service, choose **No access**, **Look only** or **Manage**.
3. In **Settings**, set a monthly spending limit.

| Level | What Ops can do |
| --- | --- |
| **No access** | It cannot see it |
| **Look only** | Look and advise, never change it |
| **Manage** | Change it, as a step in a plan |

Ops uses your team's model key, unless the server gives Ops one of its own. Editors and admins can talk to it.

## Talk to it

Type, or press the microphone and speak. It answers aloud. Things to ask:

- "What is running on web-01, and how much room is left?"
- "Why did the last deploy of Shop fail?"
- "Create a staging environment on web-01 and deploy Shop to it."
- "Is the certificate for shop.example.com fine?"

## Plans

Ops looks freely. Every change is a **plan** of exact steps, and nothing happens until a person approves it.

- **Approve** lets it do those steps and nothing else. It always takes a button, never your voice.
- **Reject** with a reason, and it remembers the reason.
- After each step Zelyq checks the result itself and shows *Checked: it worked*, or that it did not.
- Steps that cannot be undone are confirmed one by one.

## Status

As soon as an app is live on one of your environments, Zelyq watches its address, its speed, its container and its machine. It checks every minute, without a model and at no cost, and goes on when the spending limit is reached.

Before planned work, silence the checks for a while so nobody is woken.

> [!NOTE]
> The checks run from your Zelyq server. If that server goes down, nobody is told, so watch it from somewhere else too.

## Alerts

What went wrong, when, and what was done about it. Each person chooses where to hear it, and when: email, Telegram or Slack, with quiet hours in which only urgent alerts get through. See [Notifications](/docs/notifications).

## Memory

Rules Ops reads before every job, such as "never deploy on a Friday afternoon". A person's word always beats its own conclusions.

## Limits

- **Pause Ops** stops everything it is doing and keeps it from starting anything new.
- The monthly limit stops its thinking, not the status checks.
- It sees the **names** of secrets, to tell you which are missing, never their values.
- It never changes an app's code. That is the build agent's work.
