---
title: Commands
description: Everything behind the / key. Clone a site, build from Figma, add motion or video, and pick skills.
---

Type `/` in the message box, at the start or after a space. Keep typing to narrow the list, and press **Enter** to pick.

| Command | What it does |
| --- | --- |
| `/clone <address>` | Rebuilds a live website in your app, page by page |
| `/figma <link>` | Builds a page from a Figma frame |
| `/motion` | Gives the app one consistent system of movement |
| `/video` | Puts a quiet, looping video behind a section |
| `/cinematic` | Makes a section play, frame by frame, as people scroll |

The same menu lists [specialists](/docs/specialists), [skills](/docs/skills), tools added by plugins, and models.

## Clone a site

```text
/clone https://example.com
```

The agent opens the site in a real browser, follows its own pages and records them at several widths. It writes its plan to `REPLICA.md`, rebuilds the pages in your app's stack, and compares screenshots until they match. Images and fonts it could not fetch are replaced and listed in `asset-gaps.md`.

- **Public pages only.** If the site needs a sign-in, disallows the path in `robots.txt` or blocks automation, the agent stops and asks.
- **Public addresses only.** Private and internal addresses are refused, redirects included.

> [!CAUTION]
> Clone only what you own or have permission to reproduce. The images and fonts it copies in are yours to license.

A server administrator can switch this off with `ZELYQ_CLONE_ENABLED=false`.

## Build from Figma

```text
/figma https://figma.com/design/…?node-id=…
```

Paste the link from a frame's **Copy link**. See [Figma](/docs/figma) for connecting your account and what is read.

## Motion

`/motion` works on the app you already have. The agent decides what should move and why, then adds entrances, transitions and feedback from one consistent set, and respects people who ask their system for less motion.

## Video and cinematic

They are often confused, so choose by what drives the movement:

- `/video` for **ambient** movement: one muted clip that loops behind the text.
- `/cinematic` for movement **driven by scrolling**: a sequence of frames that plays forwards and backwards with the page. See [Cinematic scroll](/docs/cinematic).

Both can use footage the agent makes, if [video is switched on](/docs/studio-video#in-your-app) for the app.
