---
title: Promote and roll back
description: Ship exactly the version you tested, and put an earlier one back in seconds.
---

## Promote: ship what you tested

On the app page, **Promote** sends the exact image running in this environment to another one, such
as staging to production. Nothing is built again, so production runs the bytes you tested on staging;
only that environment's own variables differ.

- On the same machine, the image is only given a new name. On another machine, Zelyq copies it over
  SSH, compressed (no registry needed).
- It is a deploy like any other: the same health check, no downtime for an app with an address, the previous
  version put back if it does not come up, and it appears in the history as *promoted from staging
  #7*. It can be rolled back.
- The app keeps its address in the target environment. Without an address there, it needs a
  `host-port` it already used there (deploy it there once with a pipeline), or an address.
- Protected environments need an admin to promote to them; frozen ones take nothing.

## Roll back

On a card, **History** (or the app page) lists every deploy of that app. **Roll back to this** puts an
earlier version back, with the same health check. The last three good versions can be rolled back to;
older images are removed from the machine.

### The app's name: what a history and a roll back belong to

Each deploy belongs to an **app name in an environment**: one card on Deployments, one history, one
container (`zelyq-<app>-<environment>`) on the machine. The name is the step's `app:`, or the source
app's name when there is none.

- Deploy the same app to `staging` and `production`: two cards, two histories, each rolled back on its
  own.
- Two pipelines deploying the same `app:` to the same environment replace each other's version: one
  card, one history. Use that on purpose, or give each its own `app:`.
- Renaming `app:` starts a new card and a new container. The old one keeps running until you stop it on
  the machine (`docker rm -f zelyq-<old name>-<environment>`), and its history cannot be rolled back
  from the new name.

## When a deploy fails

You do not have to do anything. If a new version does not answer its health check, the previous one keeps running or is started again, and the step fails. The new version's last lines are in the step's log.

## Data is not rolled back

Rolling back changes the app, not its database. If a version updated the database with `migrate:`, the history marks it, and rolling back past it says so. Write migrations the previous version can live with: add a column in one release, remove the old one in a later release.
