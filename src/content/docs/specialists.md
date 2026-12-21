---
title: Specialists
description: Agents with one job each. Designer, DevOps, Security/QA and the Cinematic engineer.
---

A specialist owns one part of the work, keeps its own document about it, and may not touch anything else. Its work shows in the chat as a thread of its own, and it ends with a review.

| Specialist | What it does | Its document | It never changes |
| --- | --- | --- | --- |
| **Designer** | Makes the app look professionally designed | `DESIGN.md` | Anything that is not how the app looks |
| **DevOps** | Makes the app ready to deploy | `OPERATIONS.md` | The app's code and data |
| **Security/QA** | Writes and runs tests, scans for problems | `QA.md` | The app's code. It reports bugs |
| **Cinematic engineer** | Turns one screen into a scroll-driven experience | `CINEMATIC.md` | The rest of the app |

## Call one

- Type `/`, pick it and say what you want. This works in any mode.
- In Engineer Mode, just ask: "make it look professionally designed", "set up CI", "write tests".
- Architect Mode calls DevOps, Designer and Security/QA itself at the end of a build.

## The documents are yours

Open `DESIGN.md`, `OPERATIONS.md` or `QA.md` in **Code**, change what you disagree with, and the next pass follows your version.

## Designer

1. Opens the preview and looks at every main screen.
2. Writes the design system into `DESIGN.md` with real values: colours, type sizes, spacing.
3. Applies it, screen by screen: hierarchy, states, small screens, motion.
4. Fixes what it found in the interface and reports anything else.

It adds no features and no pages.

## DevOps

Writes `OPERATIONS.md` (environments, configuration, CI, containers, roll back, a runbook), then makes it real: `.env.example`, a CI workflow that matches your scripts, a `Dockerfile` when the design needs one. It does not deploy, and it names the packages you need rather than adding them.

To actually put the app online, see [Deployments](/docs/deployments). To have your machines looked after, see [Ops](/docs/ops).

## Security/QA

Writes unit, component and integration tests, runs them with coverage, then runs a security scan, a dependency audit and a search for leaked secrets. Its review gives the counts and findings, and says **NOT CLEARED** when a scan failed or a critical or high problem was found.

It does not fix the app. Ask the agent to fix what it reports.

## Cinematic engineer

Builds a section that plays as you scroll. It has a page of its own: [Cinematic scroll](/docs/cinematic).

## Honest results

A pass that changed nothing, or only wrote its document, comes back as not done with what actually happened. It is never reported as finished.
