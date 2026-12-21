---
title: The pipeline editor
description: Edit a pipeline by clicking and dragging or as YAML, and keep its file in Zelyq or in your repository.
---

A pipeline's **File** tab has a switch at the top: **Visual** draws the pipeline and lets you edit it
by clicking and dragging; **YAML** shows the file itself. Both edit the same file, so you can switch
at any time, and comments and anything the visual editor does not show are kept exactly as written.
Zelyq remembers which one you used last.

Nothing is saved until you press **Save** (top right). While there are changes, it says **Unsaved
changes**, and **Undo all** goes back to the saved file.

**What you see.** A bar at the top for the whole pipeline; under it, its **latest run**; then the
stages, left to right in the order they run, joined by lines. Each stage is numbered in run order;
stages that run at the same time stand in one dashed box ("2 at the same time") and share a number.
Inside each box are its steps, each with an icon for its kind. Labels on a stage show what is special
about it: **On mac-mini** (its own machine), **Matrix × 4**, **Only after a failure**, **Always
runs**, **Template: Node checks**. When the stages do not all fit, the row scrolls: it says **"6
stages · scroll to see them all"**, with **‹ ›** to move along.

**The latest run** is shown on the picture: the bar says how it went (**Latest run #12 · Failed ·
1m 20s**, with **Open the run**), each stage has ✓, ✗ or a spinner, and so does each step while the
file is still the one that ran. While a run is going, it updates by itself.

**Editing.** Click something, and its form opens on the right:

| Click | You can set |
| --- | --- |
| The bar at the top | The name; where it runs (this server, one of your runners, or any runner with some labels); where the code comes from (one of your apps, or a git repository with its branch, token and ✓ / ✗ on GitHub); the timeout; variables for every step |
| A stage | Its name; when it runs (after success, only after a failure, or always); whether it runs at the same time as the stage before it; its own machine; a matrix; or, for a template stage, which pipeline it uses and that pipeline's inputs |
| A step | Its kind and name, then a form for that kind: the commands and shell; the language and version; the folder to cache; the Docker image; the environment and ports to deploy to; the approval's question; the pipeline to start; the artifact to download; or the plugin (found by searching your installed plugins) and its inputs. **More** holds its id, condition, timeout, folder, "carry on if it fails" and variables. |

**Adding.**

- The small round **+** on a line between two stages puts a new stage there; the one at the end adds
  a last stage.
- Hover a stage and a small dashed **+** appears under it: a stage that runs **at the same time**.
  A stage's form has the same two as buttons: **Add a stage after this one**, **Add a stage at the
  same time as this one**.
- **Add a step** at the bottom of a stage lists every kind of step, each with what it is for.

**Moving and deleting.** Drag a step to another place in its stage, or into another stage; drag a
stage by its name onto another stage to put it before that one. A blue line shows where it will land.
The forms also have arrows to move, and **Delete stage** / **Delete step**.

**Choosing.** Fields that name something your team has are lists of what exists: runners, apps,
environments, pipelines and installed plugins. A name in the file that does not exist (a typo, a
removed runner, the `My app` of a template) shows as **(not found)**, so you can see it and pick
the right one.

**Problems** show where they are: a stage with something wrong has a red border and **1 problem**,
the step a red dot, and its form lists what is wrong at the top. The same problems are listed
under the editor, with their line in the file.

Some things are only in YAML: inputs, services, artifacts, notifications, `concurrency`, `keep`, a
step's `retry` and `tests`, and a Docker registry login. The visual editor keeps them as they are.

## The YAML editor

**YAML** is a code editor that knows what goes in a pipeline file:

- **Suggestions where you type.** Keys are offered for the place the cursor is in: the top of the
  file, a stage, a step, a `docker:` or `deploy:` block. Keys already written there are left out.
  Once a key is chosen, its values follow: `success()`, `failure()`, `always()`; the shells;
  `node@22`; your runners and their labels; your apps, environments and pipelines; your installed
  plugins; and `vault://` with the names in the team's Vault. Inside `${{ }}` you get the file's
  own `inputs`, step ids, `matrix` and `services` names, and a plugin step's outputs. Where a new
  step goes, every kind of step is offered written out (`- docker:` with its image, tags and push);
  in a plugin step's `with:`, the plugin's inputs. **Ctrl+Space** (⌘+Space) asks for suggestions
  at any time.
- **Help on hover.** Point at a key to see what it does, an example, and whether it is required.
  Point at a `vault://NAME` to see whether the secret exists, and at a plugin to see its inputs.
- **Problems where they are.** Each problem is underlined at the exact key or value, marked in the
  margin, and listed under the editor with its line. Click one to go there, or press **F8** for
  the next. A misspelt key or value comes with a fix (**Change to timeout**). Warnings from the
  server (a secret not in Vault, a runner or app that does not exist) point at the name they are
  about.
- **The usual editor keys.** **Ctrl+S** (⌘+S) saves; **Shift+Alt+F** formats the file (two spaces,
  comments kept, and only when the YAML is valid); **Ctrl+F** finds and replaces; **Ctrl+/**
  comments lines; **Tab** indents with two spaces (YAML does not allow tabs); folding, several
  cursors, moving lines, and go to line. The keyboard button lists them all.
- **Room to work.** Line numbers, indentation guides, numbers, `true`/`false`, `vault://` and
  `${{ }}` in their own colours, light or dark with the app. Wrap long lines, fold everything, or go
  **full screen** (Esc comes back). The bottom bar shows the line and column, and the number of
  errors and warnings.

A file kept in its repository is shown read only.

## Keep the file in your repository

A pipeline's file can live in Zelyq (the default) or in your repository, next to your code, like a
`Jenkinsfile` or a GitHub workflow. In the repository, a change to the pipeline goes through the same
review as a change to the code, and **every branch and pull request runs its own copy of the file**.

**To move a pipeline's file into the repository:**

1. The file needs `source:` with `repo:` (and `token:` for a private repository). That is where Zelyq
   reads it.
2. Open the pipeline → **File** → **Keep it in the repository**.
3. Keep the suggested path (`.zelyq/pipelines/<name>.yml`) or type another. Press **Download the
   file**, add it to your repository at that path, and push it to the default branch.
4. Press **Link**. Zelyq reads the file there and checks it, the same as a save.

From then on:

| What happens | What it does |
| --- | --- |
| A push or pull request | The run reads the file **at that commit**. A branch can change its pipeline, and its run tests that change. |
| **Run now**, a schedule | The run reads the file on the default branch (or `source: ref:`), and checks out the code from the same commit. |
| A run on the default branch | Its file becomes the copy you see in **File**, so Zelyq always shows what main runs. |
| You want to change the pipeline | Change the file in the repository. In Zelyq, **File** shows it without editing. |
| **Update from the repository** | Reads the default branch now, without waiting for a run. |
| **Stop keeping it there** | Back to a file in Zelyq, as it last was on the default branch. |

A pipeline kept in the repository has a small branch icon in the Pipelines list.

**What a push cannot do.** Anyone who can push to the repository can change what the pipeline runs,
as with any CI. So a file read from a branch must keep to what the copy in Zelyq allows:

- the same `source: repo:` and `token:`: a branch cannot send your token to another address;
- no Vault secret that the copy in Zelyq does not already use. To allow a new one, an editor (an admin
  for a Protected secret) presses **Update from the repository** after it is on the default branch.

Pull requests from forks never run, as before.

**When the file cannot be used**, the run fails at once and says why, at the top of the run:
`There is no .zelyq/pipelines/shop.yml in the repository at 4872bcd.`, `… is not valid: Line 4: …`,
`… uses DEPLOY_KEY from Vault, which this pipeline may not use yet.` Fix the file and push again.

## Versions

Every save of every pipeline — by a person, an agent, a restore or the repository — is kept. A
pipeline's **History** tab shows each version as a diff and puts an earlier one back (as a new
version, so a restore can be undone too).
