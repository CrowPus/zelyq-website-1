---
title: Run it on a server
description: From a new Ubuntu server to a Zelyq your team can open, with containers, previews and a service that stays up.
---

These steps take a new Ubuntu 24.04 server to a working Zelyq. `203.0.113.10` stands for your server's address.

:::steps
### Install what Zelyq needs

Sign in as an ordinary user who can use `sudo`, not as `root`.

```bash
sudo apt update && sudo apt install -y git curl
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
```

**Sign out and in again.** A program started before you joined the `docker` group can never use Docker. Then:

```bash
nvm install 22
npm install -g pnpm@9
docker ps
```

The last command should print an empty table.

### Get Zelyq

```bash
git clone https://github.com/CrowPus/Zelyq.git
cd Zelyq
cp .env.example .env
```

### Configure it

Edit `.env`:

```bash title=".env"
NODE_ENV=production
ZELYQ_SERVER_HOST=0.0.0.0
ZELYQ_CORS_ORIGIN=http://203.0.113.10:8787
ZELYQ_PUBLIC_URL=http://203.0.113.10:8787
ZELYQ_PREVIEW_HOST=203.0.113.10
ZELYQ_RUNTIME=container
```

In production the server also serves the pages, so one port is enough for everything but previews.

Set `ZELYQ_PREVIEW_HOST` before the first preview starts. One that already runs keeps the old address until it is stopped.

### Open the ports

Previews use 4300 to 4399, one each. Open the ports in your provider's firewall, and on the server if it has one:

```bash
sudo ufw allow 22/tcp
sudo ufw allow 8787/tcp
sudo ufw allow 4300:4399/tcp
```

Serving [previews by name](/docs/preview-domains) later lets you close that range.

### Build and start

```bash
pnpm install
pnpm build
pnpm db:migrate
```

Then start both processes, each in its own terminal, or go straight to [Keep it running](#keep-it-running):

```bash
pnpm start
node apps/agent/dist/index.js
```

### Create your account

Open `http://203.0.113.10:8787`. The first account administers the server, so create it at once. Then add a model key under **Settings → Model**.

### Close registration

```bash title=".env"
ZELYQ_ALLOW_REGISTRATION=false
```

Restart Zelyq. People now join by invitation, or through [single sign-on](/docs/single-sign-on).
:::

## Keep it running

Two systemd services keep both processes up after a crash and a restart. Replace the user and paths with yours. `which node` prints where Node is.

```ini title="/etc/systemd/system/zelyq-server.service"
[Unit]
Description=Zelyq server
After=network-online.target docker.service
Wants=network-online.target

[Service]
User=zelyq
WorkingDirectory=/home/zelyq/Zelyq
Environment=NODE_ENV=production
Environment=PATH=/home/zelyq/.nvm/versions/node/v22.0.0/bin:/usr/local/bin:/usr/bin:/bin
ExecStart=/home/zelyq/.nvm/versions/node/v22.0.0/bin/node apps/server/dist/index.js
Restart=always

[Install]
WantedBy=multi-user.target
```

Copy it to `zelyq-agent.service` with `apps/agent/dist/index.js` instead, then:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now zelyq-server zelyq-agent
```

Read the logs with `journalctl -u zelyq-server -f`.

## Check it

Open `/api/health`. It names the model provider in use and says whether the agent answers.

## Next

:::cards
- [HTTPS and proxies](/docs/https) — A real address with a certificate. Do this before you share it.
- [Preview domains](/docs/preview-domains) — Previews by name, with no ports open.
- [Backups](/docs/backups) — What to copy, and how.
:::
