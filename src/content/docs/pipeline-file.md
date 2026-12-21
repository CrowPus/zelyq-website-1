---
title: The pipeline file
description: Every key at the top of a pipeline, where its files come from, and how secrets reach it.
---

## The whole file

```yaml
name: Deploy                 # shown in the list
runs-on: local               # or a runner's name, or [labels]
source:                      # what checkout: true fetches
  app: My app                #   one of this team's apps
  # repo: https://github.com/you/app
  # ref: main
  # token: vault://GITHUB_TOKEN
env:
  API_KEY: vault://API_KEY
timeout: 30m                 # the whole run; 1h if not set
stages:
  - name: Build
    steps:
      - checkout: true
      - name: Install and build
        run: |
          npm ci
          npm run build
        timeout: 10m
        shell: bash          # bash, sh, zsh, pwsh, powershell
        working-directory: web
        continue-on-error: true
        env:
          NODE_ENV: production
  - name: Tell someone
    if: failure()            # success() (the default), failure(), always()
    steps:
      - run: echo "it broke"
artifacts:
  - name: site
    path: dist
notify:
  webhook: vault://SLACK_WEBHOOK
  on: [failed, timed_out]
```

- **checkout** fetches the source into the run's folder. An `app:` is copied from Zelyq without
  `node_modules`, `.git` or local `.env` files. A `repo:` is fetched with git at `ref` (or the
  default branch). A private repository needs `token:`, which must come from Vault.
- **run** is commands for the shell. A step stops at its first failing command, in every shell.
- **shell** is `bash` by default, and `pwsh` (PowerShell 7) on Windows.
- **if** decides whether a stage or step runs, based on whether anything before it failed. A step
  takes its stage's `if` unless it has its own. So a stage with `if: failure()` runs, with all its
  steps, only when something failed.
- **continue-on-error** lets a failing step fail without failing the run.
- **artifacts** are folders or files kept after the run (even a failed one), each as a `.tar.gz`
  to download from the run's page, up to 512 MB each. One that holds an Android app (`.apk`)
  also has **Install on a phone**: see [Install on a phone](/docs/mobile-builds#install-on-a-phone-a-qr-code).
- **notify** posts how the run ended to a webhook: Slack, Discord, Mattermost, or any URL that
  accepts JSON. It sends nothing to this machine's own addresses.

The editor checks the file as you type, with line numbers. It also warns about things that will only
stop a run, such as a secret not in Vault yet or a runner not added yet. The **?** panel beside the
editor has a short example of everything a file can hold.

## Where the files come from

Each run starts in an **empty folder** of its own on the machine. Nothing is there until a step puts
it there.

| You want | Do this |
| --- | --- |
| The files of an app built in Zelyq | `source: {app: Shop}` and a `checkout: true` step. It copies the app's files exactly as they are in Zelyq now (what you see in the app's editor), without `node_modules`, `.git` and `.env` files. |
| A GitHub or GitLab repository | `source: {repo: https://github.com/you/shop}` (with `token: vault://GITHUB_TOKEN` for a private one) and `checkout: true`. Without `ref:`, the default branch; a push or pull request trigger checks out its own commit. |
| Something else | Fetch it in a `run` step: `git clone …`, `curl -O …`, `scp …`. |
| To work in a subfolder | `working-directory: web` on the step. Paths are always inside the run's folder. |
| A file that already lives on the runner | Copy it in with a `run` step: `cp ~/config/settings.json .`. The run's folder is `~/zelyq/runs/<id>`; anything outside it stays as it is between runs. Keep secrets in Vault instead of in files on the machine. |
| A file from another pipeline's run | A [`download` step](/docs/pipeline-inputs#upstream-and-downstream). |

The folder is deleted after a run that passes, and kept after one that fails, so you can sign in and
look. Files that must outlive a run are [artifacts](#the-whole-file) or a [cache](/docs/pipeline-steps#cache-keep-a-folder-between-runs).

## Secrets

`vault://NAME` takes a secret from the team's [Vault](/docs/vault).

- The value is read when the run starts. It reaches the step as an environment variable, through the
  step's input. It is never in a command line, so never in the machine's process list, and never in a
  file.
- Wherever the value appears in the log, it shows as `***`. The same holds for its base64 and
  URL-encoded forms, and for each line of a multi-line secret such as a key file.
- A **Protected** secret can only be put in a file by an admin, and only runs while the pipeline's
  last editor is an admin. An editor cannot change a file that uses one.
- A secret can never be typed into the file where Vault is required (`token:`, `webhook:`).
