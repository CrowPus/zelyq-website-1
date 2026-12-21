---
title: Video
description: Make short clips from a description or a still image, split them into frames and use them in your apps.
---

## Set it up

An admin adds a key under **Team settings → Video Studio**, or on a self-hosted server under **Settings → Video generation**. The image key is never used for video: a clip costs far more than a picture.

| Provider | Model | Length | Resolution |
| --- | --- | --- | --- |
| Google | Veo 3.1 | 4, 6 or 8 seconds | 720p, 1080p |
| xAI | Grok Imagine Video 1.5 | 1 to 15 seconds | 480p, 720p, 1080p |

## Make a clip

1. Open **Studio** and switch to **Video**.
2. Choose **Text to video**, or **Animate image** to start from a picture of yours or from your Studio library.
3. Say what moves and how the camera moves: "A slow camera push towards a chocolate cake on a wooden table, warm morning light."
4. Choose the shape, length, resolution and sound. You see only what the chosen model can do.
5. Press **Generate video**.

A clip takes a few minutes. You can leave the page: it goes on, even if the server restarts. Clips stay in your own library, where you can play and download them.

A clip that is still waiting can be cancelled. Once it has been sent to the provider it cannot.

## Split a clip into frames

An effect that plays as people scroll needs a sequence of pictures, not a video. Under a finished clip press **Split into frames**.

| Option | Default | Range |
| --- | --- | --- |
| Format | WebP | WebP, JPEG, PNG, AVIF |
| Frames | 120 | 8 to 240 |
| Width | 1600 pixels | 320 to 1920 |

You get numbered images, a poster and a `manifest.json`, one by one or as a ZIP. This runs on your Zelyq and costs nothing. Splitting a clip again replaces the earlier set.

[`/cinematic`](/docs/cinematic) does this for you.

## In your app

Switch on video for the app, in its **Settings** or with the clapperboard under the message box. The permission for images does not include video. Then use [`/video` or `/cinematic`](/docs/commands#video-and-cinematic).

## Limits

| Limit | Default | Setting |
| --- | --- | --- |
| Clips one person can ask for in an hour | 5 | `ZELYQ_VIDEO_HOURLY_LIMIT` |
| Clips the agent may make in one conversation | 2 | `ZELYQ_VIDEO_SESSION_LIMIT` |
| Clips being made at once, for everyone | 2 | `ZELYQ_VIDEO_CONCURRENCY` |
| Size of one clip | 200 MB | |
| Size of one person's library | 5 GB | |

A clip whose result is **unconfirmed** counts towards the hourly limit, because it may have been charged.
