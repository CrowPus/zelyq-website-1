---
title: Upgrade Zelyq
description: Get a new version without touching your apps, secrets or settings.
---

An upgrade never touches your data. `data/`, `workspace/` and `.env` are not part of the source, and the database is brought up to date when the server starts.

> [!NOTE]
> Before version 1.0 a release can change how things work. Read the [changelog](https://github.com/CrowPus/Zelyq/blob/main/CHANGELOG.md) first.

:::steps
### Stop Zelyq

Stop both the server and the agent.

```bash
sudo systemctl stop zelyq-server zelyq-agent
```

### Back up

With Zelyq stopped, copying the folders is safe.

```bash
cd ~/Zelyq
cp -a data ~/zelyq-data-backup-$(date +%F)
cp -a workspace ~/zelyq-workspace-backup-$(date +%F)
cp .env ~/zelyq-env-backup-$(date +%F)
```

On PostgreSQL, take a `pg_dump` too. If you moved the folders for apps, images or videos, copy those.

### Get the new version

```bash
git pull
pnpm install
pnpm build
```

### Start it again

```bash
sudo systemctl start zelyq-server zelyq-agent
```
:::

## Always restart both

The server and the agent are separate, and the agent owns the tools. If only the server restarts, the agent goes on with the old code. There is no error: new tools are simply missing.

## Dubious ownership

If Git stops with `detected dubious ownership`, you are signed in as another user than the one who owns the folder. Switch to that user rather than adding the exception Git suggests. Otherwise files end up owned by the wrong user.

## With Docker

See [Update](/docs/docker#update) for Docker Compose.
