---
title: Inputs and chaining
description: Ask for values when a run starts, connect pipelines to each other, and control how many run at once.
---

## Inputs

A pipeline can ask for values when it starts. **Run now** shows a small form; the API takes
`{"inputs": {…}}`; another pipeline passes them with `with:`.

```yaml
inputs:
  environment: {description: Where to deploy, choices: [staging, production], default: staging}
  version: {}                       # no default: it must be given
stages:
  - name: Ship
    steps:
      - run: echo "Deploying $ZELYQ_INPUT_VERSION"
      - deploy: {to: "${{ inputs.environment }}", port: 3000}
```

`${{ inputs.NAME }}` works in any text of the file, and every step gets `ZELYQ_INPUT_<NAME>`. A value
outside `choices` is refused before the run starts. Triggers without a person use the defaults.
**Run again** uses the same values.

## Upstream and downstream

**After another pipeline** (Triggers tab): this pipeline starts whenever the chosen one passes (or
also when it fails), with the same commit. Its run shows "started by Shop build #12".

**The `pipeline` step** starts another pipeline of the team, and by default waits for it and passes or
fails with it. While waiting it holds no runner; cancelling cancels the run it waits for.

```yaml
- pipeline:
    run: Shop deploy
    wait: true                      # default
    with: {environment: staging}
```

**The `download` step** takes an artifact another run kept, instead of building again:

```yaml
- download:
    artifact: dist
    from: upstream                  # default: the run that started this one; or a pipeline's name
    path: .                         # where to unpack; default the step's folder
```

With a pipeline's name, the artifact comes from its newest run that passed. A chain of pipelines
starting each other stops after 10 in a row, so a loop cannot run for ever.

## One at a time

```yaml
concurrency: one-at-a-time          # a new run waits for the one running
# concurrency: newest-wins          # a new run cancels the older one
```

Without it, runs of a pipeline can run side by side. A run for a push or a pull request that has
not started yet **gives way to a later push to the same branch**: it is cancelled, and says
*Replaced by run #N*. A run that has already started is left to finish, because it may be deploying.
`newest-wins` goes further and stops that one too.

## How many runs at once

Each machine takes a number of runs at the same time; the rest **wait in line**.

- **The local runner** decides from the Zelyq server's size: one run per two processors, with at
  least 2 GB of memory each, between 2 and 8. An instance admin can set a number instead in
  **Settings → Pipelines → Local runs at once** (0 is automatic).
- **An SSH runner** does the same from what **Test connection** found on it. Leave **Runs at once**
  empty for that, or type a number. The Runners page shows each machine as *Running 2 of 4*.
- A stage on a machine of its own takes a place like a run does.

A run waiting in line says why at the top of its page: its place in line, the runs it waits for
(linked), and roughly when it should start, going by how long those pipelines usually take. The run
list shows the short version: *2nd in line · starts in about 3 min*.

## Keeping runs

```yaml
keep: {runs: 50, artifacts: 14d}
```

Without it, **Settings → Pipelines** decides: 100 runs per pipeline and 30 days of artifacts. Older
runs, with their logs and artifacts, are deleted once an hour. The newest run, a run still going and
a run a live deploy came from are always kept.
