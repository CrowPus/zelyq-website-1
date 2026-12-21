---
title: The deploy step
description: Every option of the deploy step. Ports, health checks, a database, migrations, workers and private apps.
---

## Deploy from a pipeline

Add a `deploy` step to the app's pipeline. The app needs no Dockerfile: Zelyq recognises the
common kinds of app and builds them ([No Dockerfile needed](#no-dockerfile-needed)). Its own
`Dockerfile`, when it has one, is always used instead.

```yaml
name: Shop
runs-on: local
source:
  app: Shop
stages:
  - name: Test
    steps:
      - checkout: true
      - setup: node@22
      - run: npm ci && npm test
  - name: Staging
    steps:
      - deploy:
          to: staging
          port: 3000          # what the app listens on inside its container
          host-port: 8080     # on the machine; default the same as port
  - name: Production
    steps:
      - deploy:
          to: production
          port: 3000
          host-port: 80
          health: /health    # checked after starting; default /
          health-timeout: 90s # default 60s
          url: https://shop.example.com   # where people reach it, if not http://<address>:<host-port>
```

`app:` names the app on the machine (default: the source app's name). The template **Deploy an app**
in New pipeline starts from this.

## No Dockerfile needed

When the app has no `Dockerfile`, Zelyq looks at its files, decides what kind of app it is, and writes
one. The run's log says what it found and shows the whole Dockerfile, so nothing is hidden; to change
it, save it in the app as `Dockerfile` and edit it.

| The app has | Zelyq builds | It starts with |
| --- | --- | --- |
| `package.json` with a `start` script | Node (the version from `engines`, `.nvmrc` or 22), installed with npm, pnpm or yarn (from the lock file), then `build` if there is one | `npm run start` (or `pnpm`/`yarn`) |
| `package.json`, a `build` script, no `start`, and Vite, Create React App, Angular, Vue CLI, Parcel or Astro | the site's files (`dist`, `build` or `out`), served by Caddy; links of single-page apps work | — |
| `package.json` without `start` | Node | `node` with `main`, or `server.js`, `index.js`, `app.js` |
| `requirements.txt` or `pyproject.toml` | Python (the version from `.python-version` or 3.12) | Django: `gunicorn <project>.wsgi`; FastAPI: `uvicorn main:app`; Flask: `gunicorn app:app`; otherwise `python main.py` |
| `go.mod` | Go (the version from `go.mod`), the main package at the top or in `cmd/<name>` | the built program |
| `index.html` only | a static site, served by Caddy | — |

**The port.** The image sets `PORT` to the deploy step's `port:`. Node, Python and Go servers that read
`PORT` (most do) listen there by themselves; the commands above pass it to gunicorn and uvicorn.

**A different start command.** Write `start:` on the deploy step, or a `Procfile` with a `web:` line, as
on Heroku:

```yaml
- deploy:
    to: staging
    port: 3000
    start: node dist/server.js
```

If Zelyq cannot tell, the step fails and says what to add.

## Data, a database, workers and limits

An app usually needs more than one container that answers people. These go in the same `deploy`
step:

```yaml
      - deploy:
          to: production
          port: 3000
          database: postgres            # a database beside the app; DATABASE_URL is given to it
          migrate: npm run migrate      # the database update, run before the new version takes traffic
          volumes:                      # folders kept across every version
            - {name: uploads, path: /app/uploads}
          processes:                    # other processes from the same image
            worker: node worker.js
          memory: 1g                    # for each container; default three quarters of the machine
```

- **`database: postgres`** starts a PostgreSQL 18 beside the app, the first time, on the machine.
  Its data is kept in a volume of its own, and its passwords are made once and kept encrypted.
  It has two users: `app_owner` owns the tables, and only `migrate:` gets it, as
  `DATABASE_MIGRATE_URL`; the app gets `DATABASE_URL` for `app_user`, which reads and writes rows
  but cannot create, change or drop a table. A third, `app_jobs`, is for a job queue kept in the
  database (such as pg-boss): `migrate:` and `processes:` get it as `JOBS_DATABASE_URL`, the web
  app does not. It may connect and nothing more until the app's own migrations give it the queue's
  schema; a `JOBS_DATABASE_URL` in the environment's variables wins. Databases made before it was
  added keep their two users, exactly as they were. All are masked in every log like the other variables.
  A database keeps the version it was made with: one made before 18 stays a PostgreSQL 16 with its
  one user, exactly as it was. A deploy never changes a database's version; if it finds a
  container from another image or data from another version, it stops and changes nothing. Each environment has
  its own: staging never shares production's data. If the environment's variables already set
  `DATABASE_URL`, that database is used and none is started.
- **`migrate:`** runs in the new version, with its variables and kept folders, before it takes
  traffic. If it fails, the deploy stops there and the running version keeps serving. A deploy
  that updated the database is marked so; rolling back past it says that the database was changed
  after the version you go back to, because the update is not undone.
- **`volumes:`** are folders that survive every new version, a roll back and a promote. They are
  named after the environment, the app and the folder on the machine
  (`zelyq-production-shop-uploads`).
- **`processes:`** start from the same image once the web one is live, each replacing the one
  before it. Only the web one gets the address and the health check. One that does not stay up
  is said plainly; the web version stays live and the run fails, so you notice.
- **Limits.** Every container keeps at most 30 MB of logs, so logs never fill the disk, and has a
  memory limit: `memory:`, or three quarters of the machine's memory when its size is known.

A roll back and a promote set the app up exactly as the deploy they start again: the same kept
folders, processes and database. A roll back never runs `migrate:`; a promote does, on the
environment it ships to.

## A private app

An API that only your other apps call should not be on the internet. Mark the step `private: true`:

```yaml
- deploy:
    to: production
    app: api
    port: 3000
    private: true
```

A private app has **no public address and no port open on the machine**. The server enforces this,
not just the page: the proxy gets no site for it, no port is published, and an address set
earlier on its page is no longer served. Deployments shows it as *Private: no public address*.

- The other apps of **its own environment** reach it at `http://<app>.<environment>:<port>`, here
  `http://api.production:3000`. Each environment has a network of its own on its machine, and
  every app deployed there joins it: apps behind the proxy, apps on their own `host-port`, apps with a
  database, and their workers.
- Nothing else can reach it. A private app is on its environment's network and on no other, so
  apps of another environment on the same machine (staging, when this is production) cannot reach
  it by name or by address, nor can another team's apps if two teams use one machine, nor the
  proxy. No port is published, so nothing outside the machine can reach it either.
- A private app's database is on the same network as the app. An app that was public and becomes
  private keeps its database where it was, and that database is joined to the environment's
  network too; nothing is removed from it.
- A private step cannot also have `domain:`, `url:` or `host-port:`; the pipeline check says so.
- New versions start beside the running one and take over only once they answer, as with an
  address: no downtime. The health check runs from inside the environment's network.
- Apps that are already deployed stay as they are until their next deploy, which joins them to
  their environment's network. Their address and port do not change.

What this does not change: apps behind the proxy, and apps with a database, are still also on the
machine's shared `zelyq` network, where the proxy and the databases are. That is how the proxy
reaches them, as before. A public app's database stays on that network as well, protected by its
password; moving existing databases is a separate change.

## Deploy every change the agent makes

On the pipeline's **Triggers** tab, **When the app changes**: every time the agent finishes a turn that
changed the app, the pipeline runs by itself. With a `deploy` to staging in it, staging always shows
the latest version.
