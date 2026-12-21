---
title: Steps
description: The ready-made steps. Install a language, cache a folder, build an image, wait for a person, and use plugins.
---

`run` is any command. Besides it and `checkout`, these steps do common work the same way on Linux, macOS and Windows.

| Step | What it does |
| --- | --- |
| [`setup`](#setup-a-language-at-a-version) | Installs Node, Python, Java or Go at a version |
| [`cache`](#cache-keep-a-folder-between-runs) | Keeps a folder between runs |
| [`docker`](#docker-build-and-push-an-image) | Builds an image and can push it |
| [`approval`](#approval-wait-for-a-person) | Waits for a person |
| [`deploy`](/docs/deploy-step) | Puts an app on one of your machines |
| [`expo-build`](/docs/mobile-builds) | Builds an Expo app for Android or iPhone |
| [`pipeline`](/docs/pipeline-inputs#upstream-and-downstream) | Starts another pipeline |
| [`download`](/docs/pipeline-inputs#upstream-and-downstream) | Takes an artifact from another run |
| [`plugin`](#plugins-ready-made-steps) | A step someone packaged |

## setup: a language at a version

```yaml
- setup: node@22          # newest approved 22.x
- setup: node@lts         # newest long-term-support Node
- setup: node             # the version in .nvmrc or .node-version, else lts
- setup: python@3.12      # the version in .python-version when no version is given
- setup: java@21          # Eclipse Temurin; sets JAVA_HOME
- setup: go@1.26          # the version in go.mod when none is given; sets GOROOT
```

The tool is put at the front of `PATH` for every later step of the run.

- Only versions on Zelyq's **approved tools list** can be installed. That list is
  `packages/core/src/tools.json` in the Zelyq repository: for each version and each system (Linux,
  macOS, Windows; Intel/AMD and ARM), the official download address and its SHA-256. A new tool or
  version is proposed with a pull request; merging it is the approval. `scripts/tools-index.mjs`
  builds the list from the official sources.
- An SSH runner downloads the file itself, the first time, checks it against the approved SHA-256,
  and keeps it in `~/zelyq/tools/`. Later runs on that machine use the copy and download nothing.
  The machine needs `curl` or `wget` (Linux, macOS) or PowerShell (Windows).
- For the local runner, the Zelyq server downloads the file once, checks it, and hands it to the
  container.
- Linux machines need glibc (Debian, Ubuntu, Fedora, Amazon Linux…); Alpine is not supported.

## cache: keep a folder between runs

```yaml
- cache: node_modules          # decided by package-lock.json, yarn.lock or pnpm-lock.yaml
- cache: .venv                 # requirements.txt, poetry.lock, uv.lock or Pipfile.lock
- cache:
    path: ~/.m2/repository     # a folder in the home folder is fine too
    key: pom.xml               # one file or a list
```

- Where the step stands, the folder is **restored** if a copy saved with the same key files exists
  (`Cache hit`). Otherwise the run goes on (`Cache miss`), and the folder is **saved at the end, only
  if the run passed**.
- A cache belongs to one pipeline and one branch. A run for a branch also uses the copy made for the
  pipeline's default branch, but a branch never writes into another branch's cache.
- On an SSH runner caches stay on that machine (`~/zelyq/cache/`), so a hit copies nothing over the
  network. The local runner's caches are kept on the Zelyq server.
- A cache larger than 2 GB is not saved; the three newest copies per folder are kept.

## docker: build and push an image

```yaml
- docker:
    image: registry.example.com/team/shop     # without a tag
    tags: [latest, "$ZELYQ_RUN_NUMBER"]       # default [latest]
    file: Dockerfile                          # default Dockerfile
    context: .                                # default the step's folder
    build-args:
      NODE_ENV: production                    # never a secret: build arguments end up in the image
    push: true                                # default false: build only
    login:                                    # only for a private registry
      registry: registry.example.com          # default: the host in image
      username: deploy
      password: vault://REGISTRY_PASSWORD
```

- It needs a runner with Docker (`runs-on: [docker]`). The local runner's container has none, and
  the editor says so.
- The password reaches Docker through its input only. The login is kept in a Docker folder of this
  step only, inside the run's folder, and deleted when the step ends — never in the machine's own
  `~/.docker`. The password shows as `***` in the log.

## approval: wait for a person

```yaml
- approval: Deploy to production?
- approval:
    message: Ship it?
    approvers: editors        # admins (default: admins and owners) or editors
    timeout: 4h               # default 24h, at most 7d
    allow-self: false         # someone other than the person who started the run
```

- The run shows **Waiting for approval**, with **Approve** and **Reject** (and a comment) for the
  people who may answer. Who may answer is checked when they answer, with their role at that moment.
  Service keys cannot answer.
- **Approve**: the next step runs. **Reject**: the step fails and the run goes on as after any failure
  (`if: failure()` stages run). **No answer** by the timeout: the step times out.
- While it waits, the run holds no runner: other runs can use the machine. When approved, it continues
  on the same machine, where its files are. The run's own `timeout` does not count the waiting time.
- A run that is waiting when Zelyq restarts is still waiting afterwards. (On the local runner in a
  container, the container does not survive a restart; that run fails and says so.)
- With `notify:` on the pipeline, `on: [waiting]` sends a message when a run starts waiting.
- Every answer is in the team's Activity.

## Retry a step

```yaml
- run: npm ci
  retry: 2                          # up to 2 more attempts, at most 5
```

Only a failed step is tried again (not a cancelled or timed-out one), for `run`, `checkout`, `setup`
and `docker`. The run page shows "attempt 2".

## Plugins: ready-made steps

A plugin is a step someone packaged, with inputs: install its package in **Pipelines → Plugins**
(team admins), then use it with an exact version:

```yaml
- id: notify
  plugin: acme/chat-notify@1.0.0
  with:
    webhook: vault://SLACK_WEBHOOK      # a secret input comes from Vault
    message: Shop is live
```

Its steps run on the runner, in this step's folder, and its outputs are read through the step's `id`.
How to build, pack, version and share one: [Pipeline plugins](/docs/pipeline-plugins).
