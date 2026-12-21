---
title: Vault
description: Keep every key and password once, encrypted, and use it in apps, pipelines, environments and settings.
---

Vault is where a team keeps its credentials. Each one is stored once, encrypted, and used from anywhere without being copied.

It is optional. Wherever a key is asked for you can **type it** right there, and it is encrypted the same way. Use Vault when the same key is needed in more than one place, when you want its history, or when a system outside Zelyq needs it.

## Add a secret

1. Open **Vault** and press **Add secret**.
2. **Name:** capital letters, digits and `_`, such as `STRIPE_KEY_LIVE`.
3. **Value:** the key itself.
4. **Description:** what it is for, so others know.
5. **Protected:** tick it for a live key. Only admins and owners can then see it, change it or use it.

One value per secret. A test key and a live key are two secrets.

**Import .env** adds many at once. The file is not kept.

## Look after a secret

| Action | What it does |
| --- | --- |
| **Reveal** | Shows the value for 30 seconds. Every reveal is recorded under your name |
| **Change value** | Saves a new version. Everything that uses the secret gets it |
| **History** | Keeps the last 20 values. **Restore** saves an old one as the newest, so nothing is lost |
| **Where used** | Lists the apps and settings that take their value from it |
| **Delete** | First lists what will lose it |

The **Activity** tab lists every change and every reveal: who, what and when. Values never appear there.

## Use a secret

| Where | How |
| --- | --- |
| In an app you are building | [Variables](/docs/variables) → **From Vault** |
| In a pipeline | `vault://NAME` in the file. It is masked in every log. See [Secrets in a pipeline](/docs/pipeline-file#secrets) |
| In a deployed app | A variable of the [environment](/docs/environments), as `vault://NAME` |
| In settings | Every key field has **From Vault** |
| From your own server or CI | A [service key](/docs/service-keys) |

## Who can do what

Team roles decide, as everywhere in Zelyq.

| | Viewer | Editor | Admin / Owner |
| --- | --- | --- | --- |
| See names, history, where used, activity | ✓ | ✓ | ✓ |
| Add, change, reveal, restore a secret; use it in an app | | ✓ | ✓ |
| The same for a **Protected** secret; mark one Protected | | | ✓ |
| Delete a secret | | | ✓ |
| Service keys | | | ✓ |
| Instance Vault | instance administrators only | | |

## What Vault never does

- A value never appears in a list, an API response other than a reveal or a service-key read, a log,
  or the Activity tab.
- A value never reaches the browser bundle or the agent.
- A variable name that would be published to the browser (`VITE_…`) or that Zelyq sets itself
  (`DATABASE_…`, `ZELYQ_…`) is refused.

Three values stay outside Vault, because Vault cannot run without them: `ZELYQ_SECRET_KEY` (the key
that encrypts Vault), `DATABASE_URL`, and `ZELYQ_RUNTIME_TOKEN`. **Back up `ZELYQ_SECRET_KEY` with the
database;** without it, no stored secret can be read. See [self-hosting](/docs/self-hosting).

## Two Vaults on a self-hosted Zelyq

Each team has its own Vault. Server administrators also see **Instance** in the **Vault of** menu. It holds the keys Zelyq itself uses.
