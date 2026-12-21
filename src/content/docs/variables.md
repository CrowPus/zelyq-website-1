---
title: Variables
description: Give an app its settings and keys without writing them in its code.
---

Variables are what an app is given when it runs: an API key, a sender's address, a setting. Open an app and press **Variables** in its header.

## Add a variable

Give it the name the code reads, then either:

- **Type a value.** It is encrypted and kept with this app only.
- **From Vault.** It points at a team secret. Change the secret and every app that uses it gets the new value the next time it starts. The running preview restarts by itself.

The two names can differ. The app reads `STRIPE_KEY`, which points at `STRIPE_KEY_TEST` while you build.

:::tabs
@tab Python
```python
import os

stripe_key = os.environ["STRIPE_KEY"]
```

@tab Node
```ts
const stripeKey = process.env.STRIPE_KEY;
```

@tab Supabase Edge Function
```ts
const stripeKey = Deno.env.get("STRIPE_KEY");
```
:::

**Import .env** reads a file and adds every line in it. The file itself is not kept.

## Who receives them

Variables reach **server code only**. Anything a browser gets is public, so Zelyq never sends them there.

| App | While you build | Once deployed |
| --- | --- | --- |
| React + Python backend, NestJS API | The back end reads them | From the [environment](/docs/environments) |
| Linked to Supabase | [Edge Functions](#with-supabase) read them | The same Edge Functions |
| React + Vite, Next.js, Expo | Not given in the preview | From the environment, for a server that reads them |

If an app has no server of its own yet, the Variables panel says so.

The agent sees the **names**, never the values. When code needs a name that is missing, it asks you to add it instead of making one up.

## Live keys

Keep two secrets: `STRIPE_KEY_TEST` for building and `STRIPE_KEY_LIVE`, marked **Protected**, for real payments. A deployed app does not use the variables on this page. Each [environment](/docs/environments) has its own, so staging gets the test key and production the live one, and the code never changes.

## With Supabase

When an app is linked to a Supabase project (Settings → Integrations), its variables are also set as
that project's **Edge Function secrets** after every change, and read with `Deno.env.get("NAME")`. The
Variables panel shows when they were last set, and **Sync now** sets them again. Only names Zelyq set
are ever removed from Supabase; secrets you set there yourself are left alone.

## Names you cannot use

A name that would be published to the browser, such as `VITE_…`, is refused, and so are names Zelyq sets itself: `DATABASE_…` and `ZELYQ_…`.
