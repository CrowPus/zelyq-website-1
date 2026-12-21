---
title: The app editor
description: Where an app is made. The chat, the preview, the code, the plan, and what sits around them.
---

An app is a project the agent builds with you: a website, a web app, an API or a mobile app. Each has its own files, preview and history, and belongs to your team.

## Create an app

Press **New app** on the **Apps** page.

| Field | What to give |
| --- | --- |
| **Name** | Anything that helps you find it later. You can change it. |
| **Stack** | The tools it is built with. See [Stacks](/docs/stacks). |
| **Repository address** | Empty to start fresh, or the address of code you already have. With [GitHub connected](/docs/github), pick the repository from a list. |

## The chat

The left side is the conversation. **Enter** sends, **Shift + Enter** starts a new line.

As the agent works, each step appears: the files it read and wrote, the commands it ran and what they printed. Click a step to open it. After changing files, the agent runs the project's own checks and looks at the preview before it says it is done. If something broke, it goes back and fixes it.

A turn ends with three things:

- **the summary** of what it did, and anything it still needs from you;
- **the files that changed**, each opening its diff;
- **Undo this turn**. See [Undo and history](/docs/history).

The square button stops the agent at any moment. You can also write while it works: it takes your message in at its next step.

Under the message box you attach files, speak, pick a [mode](/docs/modes) and pick a model for this conversation. Type `/` for [commands](/docs/commands), specialists and skills.

## Preview

The right side shows the app running. Its toolbar has:

| Tool | What it does |
| --- | --- |
| **Screen size** | Phone, tablet, desktop, or fill the space |
| **Point at something** | Click a part of the app, then say what to do with it |
| **Reload** | Load the page again |
| **Open in a new tab** | The app on its own |
| **Logs** | What the running app prints |
| **Stop** | Stop it. It starts again when you or the agent need it |

A preview can be limited to your team: open **Preview → Team members only** on the app's page. Any editor can make it private, and only an admin can make it public again.

## Code

**Code** shows every file. You can edit one and save it with **Ctrl S** or **⌘ S**: the agent sees your change the next time you ask it something. From here you can also upload files up to 200 MB and add an image or a video from [Studio](/docs/studio-images).

On a self-hosted Zelyq every app is an ordinary folder under `workspace/`, so you can open it in your own editor as well.

## Plan

For bigger work the agent keeps a checklist and ticks it off. If a request takes more than one turn, say "keep going" and it continues from the next open step.

## Around the editor

| In the header | What it is for |
| --- | --- |
| **Snapshots** | Restore points you can go back to |
| **Git** | Push to a repository, pull, open a pull request. See [GitHub](/docs/github) |
| **Variables** | Settings and keys the app reads. See [Variables](/docs/variables) |
| **Deploy** | Put it online. See [Deployments](/docs/deployments) |

## An app's settings

**Overview** shows the app at a glance: its preview, where it is live and its details. **Settings** holds its name and what the agent may do. Making images and making video each spend money on your team's keys, so both are off until you switch them on for the app.

> [!CAUTION]
> Deleting an app removes its files, its preview and its history. It cannot be undone.
