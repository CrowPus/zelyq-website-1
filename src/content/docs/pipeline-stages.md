---
title: Stages and templates
description: Run stages at the same time, on different machines or once per version, and reuse stages across pipelines.
---

## Stages at the same time, a machine per stage, matrix

Stages run one after another, on one machine, unless the file says otherwise.

```yaml
name: Shop
runs-on: local
source: {repo: https://github.com/you/shop}
stages:
  - name: Build
    steps: [{checkout: true}, {run: npm ci && npm run build}]

  - name: Test on Linux
    steps: [{checkout: true}, {run: npm ci && npm test}]
  - name: Test on Mac
    runs-on: mac-mini            # this stage on another runner
    parallel: true               # at the same time as the stage above
    steps: [{checkout: true}, {run: npm ci && npm test}]

  - name: Node
    matrix:
      node: [20, 22]
      os: [linux, windows]       # 2 × 2 = 4 copies, all at the same time
    runs-on:
      - ${{ matrix.os }}         # any runner with that label
    steps:
      - checkout: true
      - setup: node@${{ matrix.node }}
      - run: npm test

  - name: Ship                   # waits until every stage above is over
    steps: [{run: echo ready}]
```

- **`parallel: true`** runs a stage at the same time as the stage above it. Several in a row all run
  together, and the next stage without `parallel` waits for all of them. At most 20 at once.
- **`runs-on:` on a stage** runs that stage on another runner (a name, `[labels]`, or `local`). The
  other stages stay on the pipeline's own `runs-on`.
- **`matrix:`** makes one copy of the stage for every combination of the values, all at the same
  time. `${{ matrix.NAME }}` is filled in anywhere in the stage, including its `runs-on`. Copies are
  named after their values: **Node (20, linux)**. At most 20 copies.
- A failing stage does not stop the others running beside it. The run fails, and the stages after the
  group follow their `if:` as after any failure.
- The run page shows stages that ran together stacked in one column.

**What changes for such a stage.** A stage that names its own `runs-on`, or that runs beside another
one, gets a **machine of its own**:

- It starts in an **empty folder**: check out again in it (`checkout: true`), and set up tools again.
  Files made by earlier stages are not there; pass small values with
  [outputs](/docs/pipeline-results#passing-values-to-later-steps), which every later stage can read.
- On the local runner it gets its own container; on an SSH runner its own folder
  (`~/zelyq/runs/<id>-s<stage>`). Its [services](/docs/pipeline-results#service-containers) are its own, too.
- It cannot wait for a person: no `approval` step, no `pipeline` step with `wait: true`, and a
  `deploy` to a protected environment fails. Put those in a stage on the run's own machine.
- It counts against its runner like a run does. See [how many runs at once](/docs/pipeline-inputs#how-many-runs-at-once).
- `artifacts:` are kept from the run's own machine only.

### Say what each stage waits for: `needs`

Top to bottom is simple, but slow: a lint that needs nothing waits for the build anyway. With
`needs:`, each stage names the stages above it that it waits for, and **starts as soon as those are
done**. Stages that don't depend on each other run at the same time, without saying `parallel`.

```yaml
stages:
  - name: Build
    steps: [{checkout: true}, {run: npm ci && npm run build}]
  - name: Lint
    needs: []                    # waits for nothing: starts at once, beside Build
    steps: [{checkout: true}, {run: npm ci && npm run lint}]
  - name: Unit tests
    needs: Build                 # starts the moment Build is done
    steps: [{checkout: true}, {run: npm ci && npm test}]
  - name: Node
    needs: Build
    matrix: {node: [20, 22]}
    steps: [{checkout: true}, {setup: "node@${{ matrix.node }}"}, {run: npm test}]
  - name: Ship
    needs: [Lint, Unit tests, Node]   # "Node" means every copy of it
    steps: [{run: echo ready}]
```

- **Once any stage has `needs:`, the whole file works this way.** A stage without `needs:` starts
  when the run starts. Write `needs: []` to say so plainly.
- A stage can only wait for stages **above** it, so a pipeline can never wait in a circle. Naming a
  matrix stage waits for all its copies; naming a `uses:` stage waits for every stage it copied in.
- Use `needs:` instead of `parallel:`; the two do not mix.
- If a stage fails, the stages that wait for it, directly or not, follow their `if:` as after a
  failure (by default they are skipped). Stages that don't wait for it carry on. The run fails.
- Which stages get a [machine of their own](#stages-at-the-same-time-a-machine-per-stage-matrix) is
  worked out the same way: a stage that may run beside another gets one; a stage that never runs
  beside another (like **Build** first and **Ship** last) shares the run's machine and its files.
- The run page draws each stage joined by a line to the stages it waits for. In the visual editor,
  pick them under **Waits for** on a stage: the first tick writes the existing order out as
  `needs:`, so nothing else changes.

## Templates: reuse another pipeline's stages

Write the stages once, in a pipeline of their own, and use them in any pipeline of the team:

```yaml
# A pipeline called "Node checks"
name: Node checks
runs-on: local
source: {app: Shop}            # used only when this pipeline runs on its own
inputs:
  node: {default: "22"}
env:
  CI: "true"
stages:
  - name: Lint
    steps: [{checkout: true}, {setup: "node@${{ inputs.node }}"}, {run: npm ci && npm run lint}]
  - name: Unit tests
    steps: [{checkout: true}, {setup: "node@${{ inputs.node }}"}, {run: npm ci && npm test}]
```

```yaml
# Any other pipeline
name: Shop
runs-on: local
source: {app: Shop}
stages:
  - name: Checks
    uses: Node checks          # the other pipeline's name
    with: {node: "20"}         # its inputs; the rest take their defaults
  - name: Deploy
    steps: [{deploy: {to: staging, port: 3000}}]
```

- The stages of **Node checks** are copied in where `uses:` stands, named **Checks › Lint** and
  **Checks › Unit tests**. Its `env:` is given to each of its steps. Its `source`, `services`,
  `artifacts` and triggers are not copied: the pipeline that uses it decides those.
- A `uses:` stage takes only `name`, `with`, `if`, `runs-on` (for every copied stage that has none),
  `parallel` and `needs`. In a file with `needs:`, the copied stages keep their own order and the
  first of them waits for what the `uses:` stage names. A template itself goes top to bottom: it
  cannot use `needs:` yet.
- The copy is made when a run starts, and the run keeps it: **Run again** does exactly the same,
  even if the template has changed since. A change to the template applies to the next new runs.
- A template cannot use another template. Saving a pipeline checks that the template exists, that
  every input it needs is given, and that `with:` names only its inputs.
- A template is an ordinary pipeline, so you can run it on its own to try it.
