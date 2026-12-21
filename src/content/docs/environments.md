---
title: Environments
description: Named places your apps run, with their own machine, variables, protection and freeze.
---

An environment is a named place apps run, such as `staging` or `production`. A team admin adds one in
**Deployments → New environment**:

| Field | Meaning |
| --- | --- |
| Name | `staging`, `production` (lower-case letters, digits, `-`) |
| Machine | One of the team's [runners](/docs/runners), Linux or macOS, with Docker. The runner's user must be able to use Docker (the machine setup command adds it to the `docker` group). |
| Public address | The machine's address as people reach it (`203.0.113.10`), used to show each app's link and the DNS record to add |
| A subdomain for every app | Optional. Apps without an address of their own get `<app>.<domain>`. Each app's exact address is set on its page. See [Domains](/docs/domains). |
| Protected | Every deploy waits for an admin's **Approve** first. Use it for production. |
| Variables | What apps get in this environment: a typed value, or `vault://NAME` from the team's Vault. The same app gets a test key on staging and the live key on production, without the pipeline knowing either. Values are never shown again; leave one empty when editing to keep it. |

**Freeze** stops all deploys to an environment (with a reason, such as "release freeze") until an
admin unfreezes it. Pipelines that try fail with that reason.

## A common set-up

| | staging | production |
| --- | --- | --- |
| Machine | A small server | Its own server |
| Protected | Off | On |
| `STRIPE_KEY` | `vault://STRIPE_KEY_TEST` | `vault://STRIPE_KEY_LIVE` |
| Deployed by | Every change | An approval, or a promote from staging |

Both can be on one machine to start with. Give each app a different `host-port`, or an [address of its own](/docs/domains).

## Ports and firewalls

- `port` is what the app listens on **inside** its container; `host-port` is where it answers **on the
  machine**. Two apps in one environment need two different `host-port`s.
- People reach an app at `http://<public address>:<host-port>`. Open that port in the machine's
  firewall and in the cloud provider's (Google Cloud: **VPC network → Firewall**; AWS: **Security
  group**; Azure: **Network security group**). The health check itself runs on the machine and needs no
  open port.
- For a name and HTTPS, put a reverse proxy (nginx, Caddy, Traefik) on the machine in front of the
  `host-port`, and set the step's `url:` so Deployments links to the right address.
- Zelyq reaches the machine over SSH only; see [Pipelines → firewalls and
  ports](/docs/runners#firewalls-and-ports).
