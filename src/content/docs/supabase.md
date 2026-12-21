---
title: Supabase
description: Give an app a hosted database, sign-in and server functions by linking a Supabase project.
---

With Supabase connected, the agent can set up tables with their security rules and write Edge Functions, and your app talks to a real back end from its preview onwards.

:::steps
### Connect the account

An admin opens **Team settings → Integrations → Supabase** and presses **Connect with Supabase**, or pastes a Supabase access token.

A pasted token carries full access to the account. Zelyq stores it encrypted and uses it only on the server.

### Link the app to a project

In the app, choose the Supabase project it should use. Editors can do this. Each app is linked to one project.

### Ask for what you need

```text
Let people sign up with email, and keep each person's orders in a table only they can read.
```
:::

## What the app gets

The project's address and its publishable key, which are safe in a browser. The account's credential never reaches the app, the agent or the preview.

## Server code and secrets

When an app is linked to a Supabase project (Settings → Integrations), its variables are also set as
that project's **Edge Function secrets** after every change, and read with `Deno.env.get("NAME")`. The
Variables panel shows when they were last set, and **Sync now** sets them again. Only names Zelyq set
are ever removed from Supabase; secrets you set there yourself are left alone.

## On your own server

The **Connect** button needs a Supabase OAuth app. Without one, teams paste an access token.

| Variable | Value |
| --- | --- |
| `ZELYQ_SUPABASE_OAUTH_CLIENT_ID` | The OAuth app's client ID |
| `ZELYQ_SUPABASE_OAUTH_CLIENT_SECRET` | Its client secret |
| `ZELYQ_SUPABASE_OAUTH_REDIRECT_URL` | Default `<ZELYQ_PUBLIC_URL>/api/integrations/supabase/oauth/callback` |
