---
title: Stacks
description: The five starting points for an app, what each contains and when to choose it.
---

A stack is the project an app starts from. It is a complete, working project in tools you know. Nothing in it depends on Zelyq, so you can take the code anywhere.

| Stack | What you get | Choose it for |
| --- | --- | --- |
| **React + Vite** | React 19, TypeScript, Vite, Tailwind CSS v4 | Web apps and dashboards that run in the browser. The default |
| **Next.js** | Next.js 16 with the App Router, React 19, Tailwind CSS v4, shadcn/ui, Zod, React Hook Form | Sites that need server rendering, search engines, forms or API routes |
| **Expo — React Native** | React Native with Expo Router and NativeWind, in TypeScript | iPhone and Android apps |
| **React + Python backend** | React, Vite and TypeScript in front, Python 3.11 and FastAPI behind, with its own database | Apps with server logic in Python |
| **NestJS API** | NestJS on Node 24 with PostgreSQL 18, Kysely, migrations, pg-boss jobs and Vitest | APIs and back ends without a front end |

## React + Vite

A fast front end with hot reload. It runs entirely in the visitor's browser, so it has nowhere to keep a secret. For data and server code, link a [Supabase](/docs/supabase) project or choose a stack with a back end.

## Next.js

Files under `src/app` are routes. Server Components, Server Actions and API routes are ready, and the agent uses the shadcn/ui components that come with it.

In the preview, a Next.js app does not receive [Variables](/docs/variables). Once deployed, it reads the [environment's](/docs/environments) variables on its server.

## Expo

The preview runs in your browser through Expo web, so you need neither Xcode nor the Android SDK to build. The first start takes a minute or two longer than the others.

Builds for phones are made by a pipeline. See [Build a mobile app](/docs/mobile-builds) and [App Store and Google Play](/docs/app-stores).

## React + Python backend

Two services: the front end you see and a FastAPI back end it calls. It comes with its own database. You can connect your own PostgreSQL, MySQL or Supabase later. Variables from Vault reach the Python side:

```python
import os

stripe_key = os.environ["STRIPE_KEY"]
```

## NestJS API

An API with no front end. The preview opens its health page and its API docs at `/docs`. Previews of this stack are for team members only from the start.

While you build, Zelyq gives it a PostgreSQL of its own, with one database for development and another for tests. On a self-hosted Zelyq this needs [container mode](/docs/isolation).

## Bring your own code

To start from an existing project, give **New app** its repository address. The agent reads what is there and works with the tools the project already uses.

## Add a stack

On a self-hosted Zelyq a stack is a folder in `templates/`. [The stack file](/docs/stack-manifest) describes how it tells Zelyq to install, start and check itself.
