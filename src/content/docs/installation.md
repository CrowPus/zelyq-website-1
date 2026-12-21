---
title: Install Zelyq
description: Run Zelyq on your own computer with Node and pnpm, or start it with Docker.
---

This page gets Zelyq running for you on one computer. To run it for a team, read [Self-hosting](/docs/self-hosting) next.

## Requirements

- **Node 20.12 or newer.** 22 is recommended. Check with `node -v`.
- **pnpm 9.** `corepack enable` gives you the version the repository pins.
- **Git.**
- **An API key for one model provider.** You add it in the app, after installing. See [Connect a model](/docs/models).
- **Docker**, only if you want [pipelines](/docs/pipelines) to run on this computer.

## Install and start

:::tabs
@tab macOS and Linux
```bash
git clone https://github.com/CrowPus/Zelyq.git
cd Zelyq
corepack enable
pnpm install
pnpm db:migrate
pnpm dev
```

@tab Windows
```powershell
git clone https://github.com/CrowPus/Zelyq.git
cd Zelyq
corepack enable
pnpm install
pnpm db:migrate
pnpm dev
```

It works in PowerShell and Windows Terminal; WSL is not needed. Clone into a plain folder such as `C:\dev\zelyq`. OneDrive, Dropbox and Google Drive lock files while they sync, which breaks installs.

@tab Docker
```bash
git clone https://github.com/CrowPus/Zelyq.git
cd Zelyq
cp .env.example .env
docker compose -f docker/docker-compose.yml up --build
```

Zelyq is then on [localhost:8787](http://localhost:8787). [Docker Compose](/docs/docker) explains the file and its limits.
:::

`pnpm dev` starts three processes:

| Process | Address | What it does |
| --- | --- | --- |
| web | [localhost:5173](http://localhost:5173) | The pages you use |
| server | `127.0.0.1:8787` | The API, the live connection and the database |
| agent | `127.0.0.1:8788` | The model loop and its tools |

You do not need a `.env` file for this. It is for running Zelyq on a server, where you set its address, ports and database.

## Create the first account

Open [localhost:5173](http://localhost:5173) and create an account. The first account administers this Zelyq and owns its first team, so make it yours.

## Connect a model

Open **Settings → Model**, choose a provider and add its key. Then create an app and say hello:

```text
Say hello in one short sentence.
```

If a reply appears, you are ready to [build your first app](/docs/first-app).

## Where things are kept

```text
data/zelyq.db           the database (SQLite unless you change it)
data/secret.key         the key that encrypts stored secrets
workspace/<app id>/     one folder per app, with its real files
workspace/.snapshots/   the undo points
```

> [!WARNING]
> Deleting `data` and `workspace` resets Zelyq completely. Losing `data/secret.key` makes every stored secret unreadable, so include it when you [back up](/docs/backups).

## If something goes wrong

- **`Cannot find native binding` on Windows.** Run `pnpm install --force`. If that is not enough, delete `node_modules`, run `pnpm store prune`, then `pnpm install`.
- **Port already in use.** Another Zelyq is running, or another program holds the port. Stop it, or change `ZELYQ_SERVER_PORT`, `ZELYQ_AGENT_PORT` or the `ZELYQ_PREVIEW_PORT_*` range in `.env`.
- **Nothing loads from another machine.** Zelyq listens only on the computer it runs on until you change it. See [Run it on a server](/docs/server).

More in [Troubleshooting](/docs/troubleshooting).
