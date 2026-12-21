---
title: Images
description: Make images from a description in Studio, and use them in your apps.
---

Studio makes images and videos from a description. Images need a key from an image provider, which can be a different company from the one that runs the agent.

## Set it up

An admin adds the key under **Team settings → Image Studio**, or on a self-hosted server under **Settings → Image generation**.

| Provider | Models | Reference images |
| --- | --- | --- |
| OpenAI | GPT Image 2 | Up to 3 |
| Google | Nano Banana 2, Nano Banana Pro, Nano Banana 2 Lite | Up to 3 |
| xAI | Grok Imagine Image 2.0 | Not supported |

You pay the provider for each image. A subscription to a chat product does not cover it.

## Make an image

1. Open **Studio** and stay on **Image**.
2. Describe what you want to see. Name a subject, a setting and a style: "A flat illustration of a chocolate cake with three cherries, on a wooden table, warm colours."
3. Choose the shape: square, landscape or portrait. Choose the quality where the provider offers it.
4. Add reference images if they help: your logo, a photo of your shop, a style you like. PNG, JPEG or WebP, up to 8 MB each.
5. Press **Generate image**.

Download the result as a PNG, or press **Use prompt** to put the description back and try a variation. Your images stay in your own library, which only you can see. You can leave the page while one is being made.

> [!TIP]
> Change one thing at a time: the light, the angle, the colours. It is the quickest way to learn what the model responds to.

## In your app

**Add it yourself.** In the app's **Code** view press **Add from Studio** and pick the image. It is copied into the app's `public` folder. Then tell the agent where to use it.

**Let the agent make it.** Switch on images for the app, in its **Settings** or with the picture button under the message box. Then ask: "add a photo of fresh bread to the About page". What it makes appears in your library too.

This is off for every app until you switch it on, because each image costs money.

## Limits

| Limit | Default | Setting |
| --- | --- | --- |
| Images one person can ask for in an hour, with the agent's counted | 30 | `ZELYQ_IMAGE_HOURLY_LIMIT` |
| Images the agent may make in one conversation | 6 | `ZELYQ_IMAGE_SESSION_LIMIT` |

If a result is marked **unconfirmed**, Zelyq could not tell whether the provider finished. It is not sent again, because it may already have been charged.
