---
title: Troubleshooting
description: What a message means and what to do about it, by where you see it.
---

Two habits solve most problems. Read the last lines of the log, in the terminal, the run or the preview: they usually say what is wrong. And ask the agent, which can read the same logs.

## Installing and starting

| You see | Do this |
| --- | --- |
| `pnpm` is not recognised, or command not found | Close the terminal and open a new one, then run `corepack enable`. |
| `Cannot find native binding` on Windows | `pnpm install --force`, then `pnpm dev`. |
| Port 5173 is already in use | Zelyq already runs in another terminal. Stop that one. |
| Everything stopped | The terminal running `pnpm dev` was closed. Start it again. On a server, [keep it running](/docs/server#keep-it-running). |
| The page does not open from another computer | Zelyq listens only on its own machine by default. See [Run it on a server](/docs/server). |

## Signing in

| You see | Do this |
| --- | --- |
| Registration is closed | An administrator opens **Settings → Access → Open registration** for a moment, or sets `ZELYQ_ALLOW_REGISTRATION=true` and restarts. |
| A button or page is missing | Check your role on the team page, and which team you are in. |

## The agent

| You see | Do this |
| --- | --- |
| No API key is set | Add a key for the selected provider. See [Connect a model](/docs/models). |
| The provider rejected the credentials | The key is wrong, expired or out of credit. |
| Rate limit, or overloaded | Wait a minute and try again. |
| It stops with work left | Say "keep going", or use [Auto Mode](/docs/modes#auto-mode) for long work. |
| It did something you did not want | **Undo this turn**, then ask again more precisely. |
| It repeats the same mistake | Start a new chat and name the problem exactly, or turn on Engineer Mode. |
| Nothing appears in the chat | Open `/api/health` on your server. If `agent.status` is not `ok`, the agent process is down or `ZELYQ_AGENT_URL` is wrong. |

## The preview

| You see | Do this |
| --- | --- |
| Preview is not running | Press **Start preview**. The first start installs packages and takes a minute or two. |
| It is blank or shows an error | Open **Logs** in the preview's toolbar and read the last lines, or ask the agent to. |
| Changes do not appear | Press reload in the preview's toolbar. |
| Refused to connect, on a server | `ZELYQ_PREVIEW_HOST` still points at the machine itself. Change it, then stop and start the preview. See [below](#previews-never-load-on-a-server). |

### Previews never load on a server

Zelyq opens but every preview says the page refused to connect. `ZELYQ_PREVIEW_HOST` is `127.0.0.1` until you change it, so previews accept connections only from the server itself.

1. Set `ZELYQ_PREVIEW_HOST` to the server's address and restart Zelyq.
2. Open ports 4300 to 4399 in the firewall, or serve [previews by name](/docs/preview-domains).
3. Stop previews that were already running and start them again. In container mode, remove the app's container: Docker fixes a port when the container is made.

## Vault and variables

| You see | Do this |
| --- | --- |
| You cannot show or use a secret | It is Protected. Only admins and owners can. |
| The app does not get its variable | Variables reach server code only, when the app next starts. Ask the agent to check which name the code reads. |
| A name is no longer in Vault | The secret was deleted. Pick another in the variable, or add it back. |

## Pipelines

| You see | Do this |
| --- | --- |
| A run failed | Open it, find the red step and read the last lines of its output. |
| Docker is not available | See [below](#docker-is-not-available-but-docker-ps-works). |
| Missing script | The app has no command of that name. Ask the agent to add it, or change the step. |
| A run waits | It waits for an approval or for room on a runner. The top of its page says which. |
| Test connection fails | Check the address, port and user, and that the firewall lets SSH in. |
| Identity changed | The machine was reinstalled or replaced. If you know why, confirm the new fingerprint. If not, find out first. |
| A push starts nothing | See [When a webhook does not start a run](/docs/pipeline-triggers#when-a-webhook-does-not-start-a-run). |

### "Docker is not available", but `docker ps` works

A run fails at once with *The local runner needs Docker on the Zelyq server, and Docker is not
available*, yet `docker ps` works in your terminal.

Zelyq checks Docker from inside the **server process**, with the permissions that process started
with — not your terminal's. The usual cause on a fresh machine: the user Zelyq runs as was added to
the `docker` group (`sudo usermod -aG docker zelyq`) **after** Zelyq was started. A running process
never picks up a new group, so the server still cannot use Docker while your newer login shell can.

Check it — as the user Zelyq runs as:

```bash
for p in $(pgrep -f "src/index.ts"); do echo "$p $(grep Groups /proc/$p/status)"; done
getent group docker        # the third field is the docker group's number
id -G                      # your shell's groups
```

If the docker group's number is in `id -G` but missing from a server process's `Groups`, that is
the cause. Stop **every** Zelyq process, then start it once from a fresh login:

```bash
pkill -f "pnpm dev"; pkill -f "src/index.ts"; pkill -f "vite"; pkill -f "apps/agent"
sleep 2
pgrep -af "src/index.ts|vite"     # must print nothing — an old server still holding
                                  # the port keeps answering without the docker group
su - zelyq                        # a fresh login picks up the new group
cd ~/Zelyq && id -G               # must now include the docker group's number
pnpm dev
```

Then **Run again**. Zelyq re-checks Docker at most once a minute, so if the first retry still fails,
wait a minute. If Zelyq runs as a systemd service, `sudo systemctl restart` it instead — a service
gets its groups when it starts.

Starting Zelyq again without stopping the old one is not enough: the new server cannot take the port
the old one still holds, and the browser keeps talking to the old server.

## Deployments

| You see | Do this |
| --- | --- |
| Rolled back automatically | The new version did not answer. Its last lines are in the step's log. Often a missing variable or the wrong port. |
| The link does not open | Open the app's `host-port`, or 80 and 443, in the machine's firewall and the cloud provider's. |
| Waiting for approval | The environment is protected. An admin approves on the run's page. |
| Frozen | Someone stopped deploys there. The reason is on the environment's card. |
| Your address shows an error | Check the DNS record on the app's page and that ports 80 and 443 are open. |
