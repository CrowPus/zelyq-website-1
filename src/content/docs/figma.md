---
title: Figma
description: Connect your Figma account and build a page from a frame.
---

## Connect

Each person connects their own Figma account under **Integrations** in settings. Zelyq reads what you can read. The token stays on the server and never reaches the agent.

## Build from a frame

1. In Figma, select a frame and choose **Copy link**.
2. In the app's chat, type `/figma` and paste the link.

```text
/figma https://figma.com/design/…?node-id=…
```

Zelyq fetches the frame's structure, a picture of it, its images and its design tokens into `design/<file key>/` in your app. The agent then:

- writes its plan to `REPLICA.md`;
- turns the tokens into the app's theme and a `DESIGN.md`;
- rebuilds the frame in the app's own stack, with auto layout as flexbox and grid;
- compares screenshots with the original and closes the gaps.

You can also paste a Figma link into any message to let the agent look at a frame.

## What it covers

- One file at a time, up to 15 frames.
- Designs for the web. It reads frames, not prototype flows.
- Figma gives its Variables through the API only on Enterprise plans. Without them the agent works the values out from the design, and says so.

## On your own server

An administrator registers a Figma OAuth app once and sets its keys. Until then `/figma` is hidden.

```bash title=".env"
ZELYQ_FIGMA_CLIENT_ID=…
ZELYQ_FIGMA_CLIENT_SECRET=…
```

The return address is `<ZELYQ_PUBLIC_URL>/api/integrations/figma/oauth/callback`. Set `ZELYQ_FIGMA_ENABLED=false` to switch the feature off.
