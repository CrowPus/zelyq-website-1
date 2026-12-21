---
title: Attachments and voice
description: Show the agent a picture, give it a file, or speak instead of typing.
---

## Attach a file

Press the paperclip under the message box. Each file can be up to 8 MB.

| File | How the agent gets it |
| --- | --- |
| PNG, JPEG, WebP, GIF | As a picture. The model sees it, not a description of it |
| Any text file, such as CSV, Markdown or JSON | As text added to your message |
| Other files, such as a ZIP or a Word document | Refused, with the reason |

Good uses: a screenshot of what looks wrong, a sketch of a page, a price list.

Attachments belong to the conversation, not to the app. They are never added to the app's files or its git history. To put a file **in** the app, upload it in **Code**.

## Speak

Press the microphone, speak, and press it again. The text appears in the message box for you to check, and nothing is sent until you send it. A recording can be two minutes long and is not kept.

Voice uses OpenAI for speech to text, whichever model builds your app, so it needs an OpenAI key. An admin sets it up under **Voice input** in settings. The browser allows a microphone only on `https` or on your own computer.
