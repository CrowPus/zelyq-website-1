---
title: Modes
description: The default, Engineer, Architect and Auto. How each works and which one to use.
---

With no mode on, the agent makes the change you asked for, checks it and tells you what it did. That is right for most requests. The modes under the message box change how it works when the job is bigger.

| You want | Use |
| --- | --- |
| A clear, bounded change | The default |
| A feature or refactor you will review | **Engineer** |
| A whole app or subsystem, planned first | **Architect** |
| Planned work finished without you typing "keep going" | **Auto**, with either of them |

Modes are set per conversation and never saved, so none can still be on from last week. Engineer and Architect exclude each other: turning one on turns the other off.

## Default

The agent plans lightly, makes the change, runs the project's own type check or build, looks at the preview and reports what changed.

```text
Add a pricing page with three tiers and a monthly/annual toggle, linked from the header.
```

## Engineer Mode

For work you want to be able to trust and review. The agent:

- **starts with the purpose:** the goal, who it is for and what "done" means;
- **separates** what it checked, what it worked out and what it assumed;
- **names the option it did not pick,** and why, when there was a real choice;
- **stops and asks** before anything that cannot be undone;
- **holds the interface to a bar:** keyboard use, focus, empty and error states, reduced motion, layouts that do not jump.

## Architect Mode

For a large or vague idea. The agent designs the whole thing before it writes any code.

:::steps
### It interviews you

One question at a time: who will use it, what it must do, what it must not do, what finished means.

### It writes the design

Into `architecture/` in the app: the decisions with their alternatives, the data model, the API, the infrastructure, a design system in `DESIGN.md`, and an ordered build plan. A one-page overview opens in **Plan**.

### It waits for you

Nothing is built until you have read the plan and say "build it".

### It builds

Task by task, from the plan. A large app takes more than one round. Say "keep going" for the next.

### It checks

A separate session builds the project, starts it, walks through the main flows and returns a checklist.

### Specialists finish it

DevOps, if there is something to deploy, then the Designer, then Security/QA. See [Specialists](/docs/specialists).
:::

It says "done" only when the checks and every specialist come back clean.

To build it yourself from the plan, switch to Engineer Mode and hand it one task of `build-plan.md` at a time.

## Auto Mode

Auto keeps Engineer or Architect going, round after round, until the work is finished. Switched on alone, it turns Engineer on with it. Each round is its own message with its own undo point.

It stops by itself when:

- the work is done;
- it needs your answer, in which case it asks and waits;
- two rounds in a row make no progress;
- it reaches its limit: 6 rounds, 30 minutes or 6 million tokens, whichever comes first.

For a very large specification the agent keeps a table of phases in `PROJECT_EXECUTION.md`, and the limit rises to 24 rounds, 4 hours or 40 million tokens. A phase counts as done only when it names a real test file and records its evidence.

> [!WARNING]
> Auto Mode can use many tokens, which is money at your model provider. Use it for planned work and look in on it. The stop button works at any moment.
