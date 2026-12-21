---
title: Undo and history
description: Go back to any earlier version of an app with undo, snapshots or git.
---

## Undo a turn

Before every turn, Zelyq saves the app as it is. **Undo this turn**, under a turn that changed files, puts everything back to that point.

> [!WARNING]
> Undo brings back the whole app as it was before that turn. If you undo an older turn, every later change goes too, including edits you made yourself. To take back only the latest change, undo the most recent turn.

## Snapshots

**Snapshot** in the app's header saves a restore point at any moment. **Snapshots** lists them all, the automatic ones included, and restores the one you pick.

Take one before you try something you may want to drop.

## See what changed

Every turn lists the files it changed. Click one to see its diff.

## Git

The app's folder is a git repository, and the agent's work is committed as it goes. Connect it to GitHub, GitLab or Bitbucket to keep the history outside Zelyq, review changes in pull requests and start pipelines from a push.

Press **Git** in the header:

- **Push** sends the app's changes to the repository.
- **Pull** brings in changes made elsewhere.
- **Open a pull request** proposes them for review.

[Connect GitHub](/docs/github) once and none of these need a token.

## What undo does not cover

Undo works on the app's files. It does not change what is outside them: data in a database, a push you already made, or a version that is live. To go back in production, [roll back the deployment](/docs/rollback).
