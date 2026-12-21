---
title: Glossary
description: The words Zelyq uses, each in a sentence or two.
---

## Building

| Word | Meaning |
| --- | --- |
| **App** | A project the agent builds with you. Real files, with its own preview and history. |
| **Agent** | The AI that reads and writes the app's files, runs commands and checks the result. |
| **Turn** | One request and everything the agent did to answer it. A turn can be undone. |
| **Stack** | The set of tools an app starts from, such as Next.js or React + FastAPI. |
| **Preview** | The app running in its workspace while you build it. |
| **Snapshot** | A saved copy of the app's files that you can go back to. One is taken before every turn. |
| **Mode** | How the agent works: the default, Engineer, Architect or Auto. |
| **Specialist** | An agent with one job, such as Designer or Security/QA. |
| **Skill** | Written know-how the agent loads for one kind of task. |
| **Studio** | Where images and videos are made. |
| **Outside agent** | Your own AI tool, such as Claude Code or Cursor, working inside Zelyq with a key you gave it. |

## Securing

| Word | Meaning |
| --- | --- |
| **Vault** | The team's encrypted store of keys and passwords. |
| **Secret** | One value in Vault, with a name. Used elsewhere as `vault://NAME`. |
| **Protected** | A secret or an environment only admins and owners may use or approve. |
| **Variable** | A value given to an app's server side, typed in or taken from Vault. |
| **Service key** | A key that lets a system outside Zelyq read chosen secrets or start pipelines. |

## Shipping

| Word | Meaning |
| --- | --- |
| **Pipeline** | A file that says how to test, build and deploy, the same way every time. |
| **Stage, step** | A stage is a group of steps. A step is one command or action. |
| **Run** | One go of a pipeline. |
| **Runner** | A machine that does a pipeline's work. `local` is the Zelyq server itself. |
| **Trigger** | What starts a run without anyone pressing a button, such as a push or a schedule. |
| **Artifact** | A file or folder a run keeps for you to download. |
| **Environment** | A named place apps run, such as `staging`, on one of your machines. |
| **Promote** | Send the exact version running in one environment to another. |
| **Roll back** | Put an earlier version back. |
| **Freeze** | Stop all deploys to an environment for a while. |
| **Ops** | The DevOps engineer built into Zelyq, which looks after your machines and apps. |

## Running Zelyq

| Word | Meaning |
| --- | --- |
| **Team** | The people who share apps, secrets, pipelines and environments. |
| **Role** | What a person may do in a team: viewer, editor, admin or owner. |
| **Server administrator** | Someone who runs a self-hosted Zelyq and can change its settings. Separate from team roles. |
| **Runtime** | Where the agent's commands and previews run: on the server, in a container, or on another host. |
| **Managed mode** | A Zelyq server connected to an outside account service for sign-in and billing. |
