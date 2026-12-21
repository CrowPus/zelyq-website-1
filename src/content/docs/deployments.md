---
title: Deployments
description: Put an app on your own machine, watch it run, and get the last version back by itself if a new one fails.
---

A deploy runs an app in Docker on one of your machines and keeps it running. It is a step in a [pipeline](/docs/pipelines), so an app is tested before it ships.

## What you need

- **A machine** with Docker, added as a [runner](/docs/runners). A small cloud server is enough for a small app.
- **An [environment](/docs/environments)** on it, such as `staging`.
- **A pipeline** with a [deploy step](/docs/deploy-step). **New pipeline → Deploy an app** writes one for you.

You do not need a Dockerfile, a registry or Kubernetes.

## What a deploy does

1. Checks the environment: it exists and is not frozen. If it is protected, the run shows **Waiting
   for approval** until an admin approves.
2. Sends the step's folder (the checked-out app, without `node_modules` and `.git`) to the
   environment's machine over SSH, and builds a Docker image there from the app's `Dockerfile`, or
   from the one Zelyq writes for it. No registry is needed.
3. Moves the running version aside, and starts the new one as `zelyq-<app>-<environment>`, with
   `--restart unless-stopped` and the environment's variables. The variables travel through the SSH
   connection's input straight into `docker run`; they are never written to a file and show as `***`
   in the log.
4. Waits until `http://127.0.0.1:<host-port><health>` answers (any 2xx or 3xx) and the container keeps
   running.
5. **It answers**: the deploy is **live**, the previous container is removed, and the images of the
   last three good deploys are kept for roll back.
   **It does not**: the new container's last lines go into the log, it is removed, and the previous
   version is started again. The step fails with "Rolled back automatically".

Without an address, a deploy takes a few seconds of downtime while the containers swap. With one, there is none: see [Your own address, HTTPS, and no downtime](/docs/domains).

## The app page: logs, restart and stop

On a card, **Logs · manage** opens the app's own page:

- **State**: running, stopped, restarting, or gone from the machine.
- **CPU and memory** right now (100% CPU is one full core), when it started, and how many times
  Docker started it again after it crashed.
- **Logs**: the app's own output, live. New lines appear every few seconds; scroll up to read and it
  stops following. Lines on standard error are shown in amber. The environment's variable values are
  masked, as in deploy logs.
- **Restart**, **Stop** and **Start**. A stopped app stays stopped after the machine restarts, until
  you start it again or deploy a new version.

- **Remove app** takes it off the machine: its containers, its address on the proxy and its images.
  Its history stays. If the machine is gone for good, the app can be forgotten in Zelyq only.
- Removing an environment that still has apps offers to remove them with it.

## Ask the agent

In an app's chat, ask for it in your own words: *"set up CI"*, *"deploy this so my team can open
it"*, *"why is staging broken?"*. The agent looks at what your team has (machines, environments,
what is live), writes the app's pipeline at `.zelyq/pipelines/<app>.yml`, checks and saves it in
Zelyq, runs it, fixes what fails, and gives you the link of what it deployed. It is the same
pipeline you see under **Pipelines**, with a version saved as *Saved by the build agent*.

It acts as you, with your role: a viewer's agent can look but not save or run. It only touches
pipelines whose `source:` is the app you are chatting about, and it never changes an environment,
approves a protected deploy, adds a trigger, rolls back or promotes. Those stay with people. A
deploy to a protected environment waits for an admin, and the agent tells you so. If someone changed
the pipeline in Zelyq since the agent read it, its save is refused rather than written over yours.

It reaches for GitHub Actions or another host only when you name one, or the app already deploys
from there.

## Who can do what

| | Viewer | Editor | Admin, owner |
| --- | --- | --- | --- |
| See environments, what is live, history | ✓ | ✓ | ✓ |
| Deploy (run a pipeline with `deploy`) | | ✓ | ✓ |
| Deploy to a protected environment | | asks an admin | approves |
| See an app's logs, CPU and memory | ✓ | ✓ | ✓ |
| Roll back, promote, restart, stop, start, set an app's address | | ✓ (not protected) | ✓ |
| Add, change, freeze, remove environments | | | ✓ |

Every environment change, deploy, roll back, promote, restart, stop and start is in the team's
Activity.

> [!NOTE]
> An environment is one machine. Kubernetes and several machines per environment are not supported yet.
