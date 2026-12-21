---
title: Build your first app
description: Create an app, ask for a change, look at what the agent did and undo it.
---

You need a running Zelyq with a [model connected](/docs/models). This takes about ten minutes.

:::steps
### Create the app

Open **Apps** and press **New app**.

1. **Name:** `Bakery`.
2. **Stack:** keep **React + Vite**. The [other stacks](/docs/stacks) work the same way.
3. **Repository address:** leave it empty to start fresh.

Press **Create**. Zelyq makes a folder with a working project in it and opens the editor.

### Describe it

In the chat, type this and press **Enter**:

```text
A website for my bakery, with a menu, opening hours and an order form.
```

Each thing the agent does appears as a line: the files it reads, the files it writes, the commands it runs. Click a line to see its details.

### Watch the preview

The agent starts the preview itself. The first start installs the project's packages, so it takes a minute or two. After that, changes show up as they are written.

Click around in it: it is the real app, running in your workspace.

### Ask for a change

One change at a time works best. Say what you want to see, not how to code it:

```text
Make the prices bigger and put a photo next to each cake.
```

You can also point. Press the crosshair in the preview's toolbar, click a part of the app, and type what should happen to it.

### Read what changed

When a turn ends you get the agent's summary, the result of its checks, and the list of files it changed. Click a file to see its diff: removed lines in red, added lines in green.

### Undo it

Press **Undo this turn** under the latest change. Zelyq asks first, then puts every file back as it was before that turn.
:::

> [!NOTE]
> The preview is for building. To put the app on the internet, [deploy it](/docs/tutorial).

## Next

:::cards
- [The app editor](/docs/apps) — Preview, code, plan, variables and git.
- [Write good requests](/docs/requests) — What to say, with examples.
- [Modes](/docs/modes) — Engineer, Architect and Auto, for bigger work.
:::
