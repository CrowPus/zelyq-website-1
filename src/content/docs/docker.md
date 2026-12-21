---
title: Docker Compose
description: Start Zelyq on one machine with Docker Compose, with SQLite or PostgreSQL.
---

```bash
git clone https://github.com/CrowPus/Zelyq.git
cd Zelyq
cp .env.example .env
docker compose -f docker/docker-compose.yml up -d --build
```

Zelyq is on [localhost:8787](http://localhost:8787). Create the first account, then add a model key under **Settings → Model**.

The compose file starts two services from one image: `server`, which also serves the pages, and `agent`. Data is in the `zelyq-data` volume: the database and every app's files.

> [!WARNING]
> This set-up runs `ZELYQ_RUNTIME=local`: commands the agent runs are executed inside the container, with no wall between apps. It suits one trusted person. For a team, [run Zelyq on a server](/docs/server) with container isolation.

## Use another port

```bash title=".env"
ZELYQ_PORT=9000
ZELYQ_CORS_ORIGIN=http://localhost:9000
```

## Use PostgreSQL

Uncomment the `postgres` service and the `zelyq-postgres` volume in `docker/docker-compose.yml`, choose a password of your own, and set:

```bash title=".env"
DATABASE_URL=postgres://zelyq:<password>@postgres:5432/zelyq
```

The database is brought up to date each time the server starts.

## Update

```bash
git pull
docker compose -f docker/docker-compose.yml up -d --build
```

Your data is in the volume and stays.

> [!CAUTION]
> Never run `docker compose down -v`. The `-v` deletes the volume, and the database with it.
