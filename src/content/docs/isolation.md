---
title: Isolation
description: Where the agent's commands and previews run, what each choice protects, and how to limit what they reach.
---

The agent runs commands, and a preview runs the app's code. `ZELYQ_RUNTIME` decides where.

| `ZELYQ_RUNTIME` | Where | Use it for |
| --- | --- | --- |
| `local` | On the server, as Zelyq's own user | One trusted person on their own machine |
| `container` | One Docker container per app | A team |
| `remote` | On another host you provide | Keeping code off the server altogether |

> [!CAUTION]
> `local` is not a sandbox. A command can reach everything Zelyq's user can. Do not let anyone else use a `local` server.

## Containers

```bash title=".env"
ZELYQ_RUNTIME=container
```

This needs Docker, or Podman with `ZELYQ_CONTAINER_ENGINE=podman`. Each app gets a container of its own with only that app's folder in it. The files stay where they are and belong to the same user as before. The first command builds the image, and each command takes about 120 milliseconds longer.

It stops an app's code from:

- reading another app's files, or anything else on the server;
- reaching a service that listens on the server itself;
- reaching another app's container;
- using up the machine: memory, processors and processes are limited;
- gaining more rights;
- reaching the cloud provider's metadata address (`169.254.169.254`), which hands out the server's own credentials.

It does **not** limit the internet. An app's code can still reach other hosts, including private addresses on your network, unless you add an allowlist.

### Limit what containers may reach

```bash title=".env"
ZELYQ_CONTAINER_EGRESS_ALLOWLIST=registry.npmjs.org,github.com
```

Containers then reach only the hosts you name. Everything else is refused at once, so a blocked install fails quickly.

- **The list is yours.** Zelyq ships none, because the addresses behind such names keep changing.
- **It works by address.** Two services behind one address cannot be told apart, and traffic is not inspected.
- **Names are looked up again every five minutes.** A host with a few changing addresses, such as `github.com`, can fail now and then just after you switch the list on.

### Check that it holds

Open `/api/health`. `metadata block FAILED` or `egress allowlist FAILED` means a rule could not be put in place, and the protection is not there. The rules live in Docker's `DOCKER-USER` firewall chain and apply only to Zelyq's own network.

## A remote host

With `ZELYQ_RUNTIME=remote`, commands and previews run on a host that serves Zelyq's [runtime protocol](/docs/runtime-protocol).

```bash title=".env"
ZELYQ_RUNTIME=remote
ZELYQ_RUNTIME_URL=https://runtime.internal
ZELYQ_RUNTIME_TOKEN=<a long random string>
```

A reference host comes with the source in `apps/runtime-host`. It proves the protocol and is **not** isolated by itself: run it inside a container or virtual machine per app.

## For strangers

If people you do not know use the server, use the [strict sandbox](/docs/strict-sandbox).
