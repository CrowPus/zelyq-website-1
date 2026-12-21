---
title: Self-hosting
description: Choose how to run Zelyq for yourself, a team or other people, and what to do before anyone else uses it.
---

Zelyq is yours to run, for any purpose, on any machine. This page helps you choose a set-up.

## Choose a set-up

| You are | Run it | Isolation | Guide |
| --- | --- | --- | --- |
| One person, on a laptop | From source | `local` | [Install Zelyq](/docs/installation) |
| Trying it on one machine | Docker Compose | `local` | [Docker Compose](/docs/docker) |
| A team that knows each other | A server | `container` | [Run it on a server](/docs/server) |
| Many teams, or strangers | A server with gVisor | Strict sandbox | [Strict sandbox](/docs/strict-sandbox) |
| Offering Zelyq to customers | With your own account service | Strict sandbox | [Managed mode](/docs/managed-mode) |

## Before others use it

- [ ] **Isolation.** Commands must not run as the server's own user. See [Isolation](/docs/isolation).
- [ ] **HTTPS.** Without it, passwords travel in the clear. See [HTTPS and proxies](/docs/https).
- [ ] **Registration.** Set `ZELYQ_ALLOW_REGISTRATION=false` once your accounts exist, or use [single sign-on](/docs/single-sign-on).
- [ ] **Previews.** Serve them by name on a domain of their own. See [Preview domains](/docs/preview-domains).
- [ ] **Backups.** The database, the files and the encryption key. See [Backups](/docs/backups).
- [ ] **Security.** Read [what is protected and what is not](/docs/security).

## What it needs

| | For a few people |
| --- | --- |
| System | Linux. Ubuntu 24.04 is used in these guides |
| Processor and memory | 2 CPUs and 4 GB at least. More apps open at once need more |
| Disk | 40 GB at least |
| Software | Node 20.12 or newer, pnpm 9, Git, and Docker for containers and pipelines |
| Database | SQLite, included. PostgreSQL for a larger installation |

## Where the resources go

- **Server:** small. It is I/O-bound.
- **Agent:** one turn holds a conversation in memory; long builds can reach a few hundred MB.
- **Runtime:** the expensive one. Every previewed project runs `npm install` and a dev server —
  budget roughly 500 MB and a shared core per active project, plus disk for `node_modules`.
- **Ports:** `ZELYQ_PREVIEW_PORT_MIN..MAX` caps concurrent previews. Widen it before you hit it.
- **Video storage:** the one that grows without anyone noticing. A clip is capped at 200 MiB and a
  user's library at 5 GiB, so plan capacity per user rather than per instance, and watch the disk
  holding `ZELYQ_VIDEO_ASSETS_DIR`. Video jobs are long-running: `ZELYQ_VIDEO_CONCURRENCY` bounds how
  many are in flight at once, and it is separate from image capacity on purpose.

## The parts

A Zelyq server is two processes: the **server** (pages, API, database) and the **agent** (the model and its tools). Restart both when you change something. [Architecture](/docs/architecture) explains how they fit together.
