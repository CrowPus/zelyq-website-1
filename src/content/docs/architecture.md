---
title: Architecture
description: The processes and packages Zelyq is made of, what each owns, and why the lines are where they are.
---

Zelyq is three applications over a few shared packages, in one TypeScript repository.

```text
Browser
  │  REST for state, WebSocket for the conversation
  ▼
apps/server ───── HTTP, events ─────▶ apps/agent
  │ owns the database                  │ owns the model loop
  └───────────────┬────────────────────┘
                  ▼
          packages/runtime     the only way to files and commands
                  │
     ┌────────────┼────────────┐
   local      container      remote
```

## Why three applications

- **The agent is the part that can hang.** A turn can run for minutes and hold a lot of memory. On its own, it can be restarted without taking the API with it.
- **The runtime is the part that is dangerous.** Behind one interface it can move into containers, or to another host, without changing anything else.
- **The pages change most often.** They are static files the server hands out.

## The packages

| Package | What it holds |
| --- | --- |
| `packages/core` | The types and the events that browser, server and agent all share |
| `packages/runtime` | Every file read, file write, command and preview goes through it |
| `packages/db` | The database, on SQLite or PostgreSQL. A test keeps both the same |
| `packages/tools` | What the agent can do. Each tool gets only what it is handed |

## What happens to a message

:::steps
### The browser sends it

Over the WebSocket. Everyone with the app open sees the same turn.

### The server saves it, then asks the agent

It is saved before the turn starts, so a crash still leaves a readable conversation.

### The agent works

It sends the conversation to the model, runs the tools the model asks for, returns the results and repeats until the model is done. Tools asked for together run at the same time.

### Everything streams back

Text, tool calls and results are shown as they happen and saved as they arrive. That is why reloading the page shows what was there before.
:::

## Credentials stay with the server

When a task needs a credential, such as an image key or a Supabase token, the agent never gets it. The server gives the agent a short-lived pass for one conversation, app and person. The tool calls the server with it, and the server does the privileged part.

If an app may not use a capability, no pass is made and the agent never sees the tool.

## Access

Who you are is worked out once per request. What you may do is decided in one place, from your role in the team the app belongs to. Loading an app and checking your role is a single step, so no route can do one without the other.

## Model providers

Providers differ in how they show reasoning and tool calls, and some need parts of an answer sent back unchanged. The agent keeps each conversation in its provider's own format, so nothing is lost in translation. One interface hides that from the rest of the code.

## Read the code

The source is on [GitHub](https://github.com/CrowPus/Zelyq). The `docs/adr` folder records the larger decisions, and [CONTRIBUTING.md](https://github.com/CrowPus/Zelyq/blob/main/CONTRIBUTING.md) explains how to work on it.
