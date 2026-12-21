---
title: Backups
description: What to back up, how to copy the database safely, and how to put it back.
---

## What to copy

| What | Where | How |
| --- | --- | --- |
| The database | `data/zelyq.db`, or `DATABASE_URL` | `pnpm db:backup` for SQLite, `pg_dump` for PostgreSQL |
| The encryption key | `data/secret.key`, or `ZELYQ_SECRET_KEY` | Your secret store |
| App files | `workspace/`, or `ZELYQ_WORKSPACE_DIR` | A disk snapshot or `rsync` |
| Images | `data/images/`, or `ZELYQ_IMAGE_ASSETS_DIR` | With the database |
| Videos | `data/videos/`, or `ZELYQ_VIDEO_ASSETS_DIR` | With the database. The largest of these |
| Pipeline artifacts | `data/pipelines/`, or `ZELYQ_PIPELINES_DIR` | If you keep artifacts |
| Settings | `.env` | With the rest |
| Sleeping apps | Your bucket or folder | The bucket's own versioning. See [Storage](/docs/storage) |

> [!CAUTION]
> Without the encryption key, no stored secret can be read again. Keep a copy of it apart from the database it protects.

## Copy a SQLite database

```bash
pnpm db:backup
```

This writes one complete file into `data/backups/` and is safe while Zelyq runs.

Do not copy `zelyq.db` itself while Zelyq runs. Recent changes sit in a second file, `zelyq.db-wal`, so the copy can be hours behind.

## A nightly copy

```bash title="crontab -e"
15 2 * * * cd /home/zelyq/Zelyq && pnpm db:backup && rsync -a data workspace .env backup@backup-host:/srv/zelyq/
```

Copy to another machine. A backup on the same disk does not survive the disk.

## Put it back

1. Install the same version of Zelyq on the new machine.
2. Stop both processes.
3. Put `.env`, `data/` and `workspace/` in place. Copy the file from `data/backups/` to `data/zelyq.db`, and remove any old `zelyq.db-wal` and `zelyq.db-shm` beside it.
4. Check the encryption key is there.
5. Start Zelyq, open an app and reveal a secret in Vault. If both work, the restore is good.

Try this once before you need it.
