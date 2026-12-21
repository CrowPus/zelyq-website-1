---
title: Pipelines
description: Test, build and deploy an app the same way every time. What a pipeline is, how to make one and how to read a run.
---

A pipeline is a short file that says what happens after the code is written. Stages run in order, the steps inside a stage run in order, and every step is a command or a ready-made action.

```yaml
name: Shop
runs-on: local
source:
  app: Shop
stages:
  - name: Test
    steps:
      - checkout: true
      - run: npm ci
      - run: npm test
  - name: Build
    steps:
      - run: npm run build
artifacts:
  - name: site
    path: dist
```

New to this? [From an app to production](/docs/tutorial) goes through it once, step by step.

## Make one

Open **Pipelines**, press **New pipeline** and pick a template: **Node app**, **Python app**, **Docker image**, **Deploy an app**, or **Empty**. Then edit it by clicking or as text. Both change the same file. See [The editor](/docs/pipeline-editor).

You can also ask. In an app's chat, "set up CI" or "deploy this so my team can open it" makes the agent write the pipeline, run it and fix what fails.

## Where a pipeline runs

`runs-on` says where:

| `runs-on` | Runs on |
| --- | --- |
| `local` | The Zelyq server itself, in a fresh container that is thrown away after the run. |
| `build-01` | Your runner called build-01: one that connects to Zelyq, or an SSH runner. |
| `[linux, docker]` | Any of your runners that has all of these labels. A runner also has its operating system (`linux`, `macos`, `windows`) and the tools it was found to have (`docker`, `git`) as labels. |

The **local runner** needs Docker on the Zelyq server. Its image is `node:22-bookworm` (bash, git,
node, python3). A server administrator can change the image, how many local runs may run at once, or switch
it off, in **Settings → Pipelines**. There is also **On this server (no container)**, which runs steps
directly as the user Zelyq runs as. Use that only on a machine where you trust every editor with
everything that user can reach.

A local container has no Docker inside it. To build Docker images, use a [runner](/docs/runners) that has Docker.

## Read a run

**Run now** starts a run. Runs are numbered #1, #2, #3 for each pipeline.

| Status | Meaning |
| --- | --- |
| Queued | Waiting for a runner with room. |
| Running | Steps are running. |
| Passed | Every step that ran passed, or was allowed to fail. |
| Failed | A step failed, or the run could not start (the message says why). |
| Cancelled | Someone pressed Cancel. |
| Timed out | A step's or the run's `timeout` ran out. |

The run page shows the steps by stage and the log as it is written. Click a step to see only its
output. **Cancel** stops the step that is running, with everything it started, and skips the rest.
**Run again** runs the same file again. **Run again from…** skips the stages before the one you pick,
except their `checkout` steps.

A run that loses its connection to the machine fails; it is not retried. If Zelyq restarts during a
run, that run is marked failed. The log keeps up to 20 MB per run; after that the run continues, but
its output is not recorded.

When a run fails, find the red step and read the last lines of its output. They usually say why. If they mean nothing to you, paste them into the app's chat and ask.

## How your pipelines are doing

**Pipelines → Overview** shows how the team's pipelines are doing over the last 7, 14 or 30 days:

- **Runs**, the **success rate** (passed out of passed and failed; cancelled runs do not count), the
  **typical run** (the middle duration), and how many pipelines are **failing now** (their newest run
  failed).
- **Runs per day**, passed and failed; hover a day for its numbers, or **Show as a table**.
- **Pipelines**: each one's runs, success rate, average time and newest run, the failing ones first.
- **Slowest stages**: the stages that take longest on average, which is where a faster runner, a
  [cache](/docs/pipeline-steps#cache-keep-a-folder-between-runs) or [stages at the same
  time](/docs/pipeline-stages#stages-at-the-same-time-a-machine-per-stage-matrix) help most.

## Who can do what

| | Viewer | Editor | Admin, owner |
| --- | --- | --- | --- |
| See pipelines, runs, logs, runners | ✓ | ✓ | ✓ |
| Write pipelines, run, cancel, add triggers | | ✓ | ✓ |
| Use a Protected secret in a pipeline | | | ✓ |
| Add runners, confirm fingerprints, the team's SSH key | | | ✓ |

Every change, run started and run cancelled is in the team's Activity.

## What a pipeline never does

- Connect to a machine whose fingerprint has not been confirmed, or has changed.
- Sign in with anything but the team's key: no passwords, and never the server operator's own keys.
- Put a secret in a command line, a file, or the log.
- Mount the Zelyq server's files into a local run's container.
