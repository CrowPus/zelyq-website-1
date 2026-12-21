---
title: Teams and roles
description: Invite people, choose what each may do, and see who changed what.
---

A team is the people who share apps, secrets, pipelines and environments. Everything made in Zelyq belongs to a team. You can be in several and switch between them at the top of the sidebar.

## Invite someone

1. Open **Team** and enter the person's email.
2. Choose a role.
3. Press **Add**.

Someone who already has an account joins at once. Anyone else gets an invitation that works for 7 days. If the server has no email set up, you get a link to pass on yourself.

**Waiting to join** lists invitations not used yet.

## Roles

| Role | Can |
| --- | --- |
| **Viewer** | Look at everything: apps, files, conversations, secret names, runs, deployments |
| **Editor** | Also ask the agent for changes, run previews, add and use secrets, run pipelines and deploy |
| **Admin** | Also manage members, runners, environments, agents, service keys and team settings, use Protected secrets, approve protected deploys and delete apps |
| **Owner** | Full control, including the team itself |

Give people the smallest role that lets them do their work. A client who follows progress is a viewer. Someone who builds with you is an editor.

> [!TIP]
> Keep two owners or admins on any team that matters, so it is never stuck when one is away.

## What each role may do

| | Viewer | Editor | Admin, owner |
| --- | --- | --- | --- |
| See apps, files and conversations | ✓ | ✓ | ✓ |
| Build with the agent, edit files, run previews | | ✓ | ✓ |
| Make a preview private | | ✓ | ✓ |
| Make a private preview public again | | | ✓ |
| Delete an app | | | ✓ |
| See the names, history and use of secrets | ✓ | ✓ | ✓ |
| Add, change, reveal and use a secret | | ✓ | ✓ |
| The same for a Protected secret, and delete any secret | | | ✓ |
| See pipelines, runs and logs | ✓ | ✓ | ✓ |
| Write and run pipelines, add triggers | | ✓ | ✓ |
| Add runners, install plugins | | | ✓ |
| Deploy, roll back, promote, restart | | ✓, not on protected | ✓ |
| Approve a deploy to a protected environment | | | ✓ |
| Add, change, freeze and remove environments | | | ✓ |
| Manage members, outside agents, service keys, connections | | | ✓ |

The server checks every one of these. Hiding a button is only a courtesy.

> [!NOTE]
> An editor can make the agent run commands. On a self-hosted Zelyq without containers, those run as the server's own user. See [Isolation](/docs/isolation).

## Who changed what

The team page lists every change that matters: people added and removed, roles changed, secrets revealed, pipelines run, deploys, roll backs, and what outside agents did.

## Server administrators

On a self-hosted Zelyq, administrators look after the whole server: its settings, accounts and plans. The first account is one. It is separate from team roles, and does not by itself open other teams' apps.
