---
title: Notifications
description: Hear about problems, approvals and finished work in Telegram, Slack, Discord or email.
---

Three kinds of message reach you: alerts from [Ops](/docs/ops), a note when the agent has finished, and the result of a pipeline.

## Telegram, Slack and Discord

These three are where Zelyq tells people things. They are connected here, once for the team,
like any other service.

- **Ops → Alerts** keeps the rest: each person links their own Telegram or Slack chat with a
  one-time code, chooses what reaches them and when (quiet hours), and an admin picks Slack's
  team channel and what the team's Slack or Discord channel hears.
- **The build agent** has `message_me` ("message me on Telegram when it's live"): to the person
  it works for only, in their linked chat or by email. A team channel is `use_service` (Slack or
  Discord `post_message`).
- **Notify me when done**: in the chat box's options, when the person has a linked chat or the
  team has email. When the turn ends, Zelyq tells them how it ended (done, stopped or a problem)
  with the reply's first lines and a link to the app; the browser shows a notification too when
  the tab is in the background.
- Discord is a webhook: it reaches its channel only, so nobody links a personal Discord.

## The Inbox

The bell in the top bar collects what waits for you, such as a deploy or an agent's request to approve.

## Pipeline results

A pipeline can post how it ended to any webhook. See [Tell someone how it ended](/docs/pipeline-results#tell-someone-how-it-ended).
