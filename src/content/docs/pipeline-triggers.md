---
title: Triggers
description: Start a run from a push, a pull request, a schedule, another pipeline, a script, or every change the agent makes.
---

Open a pipeline's **Triggers** tab. A pipeline can have several.

| Trigger | Starts a run |
| --- | --- |
| [When the app changes](#when-the-app-changes) | Every time the agent finishes a turn that changed the app |
| [On a git push](#on-a-git-push) | On a push, and on pull requests if you tick it |
| [On a schedule](#on-a-schedule) | At set times |
| [After another pipeline](/docs/pipeline-inputs#upstream-and-downstream) | When another one passes, or also when it fails |
| [From a script or another CI](#from-a-script-or-another-ci) | When something calls the API |

## When the app changes

For a pipeline whose source is an app. With a deploy to staging in it, staging always shows the latest version.

## On a git push

With [GitHub connected](/docs/github), a push trigger on a GitHub repository works by itself, with nothing to copy. Otherwise, add the webhook by hand:

:::steps
### Add the trigger

Choose the branches to watch, such as `main` or `release/*`. Zelyq shows a **payload URL** and a **secret**, once. Copy both.

### Add the webhook

**GitHub:** the repository's **Settings → Webhooks → Add webhook**. Paste the URL and the secret, choose the content type `application/json`, and pick **Just the push event**. For pull requests, choose **Let me select individual events**, then **Pushes** and **Pull requests**.

**GitLab:** **Settings → Webhooks**. Paste the URL, put the secret in **Secret token**, and tick **Push events**. For merge requests, also tick **Merge request events**.

### Check it

GitHub sends a test call as soon as you save. **Recent Deliveries** should show it answered `200` with `pong`.
:::

The run checks out the commit that was pushed.

- **Only when certain files change.** Fill in **Paths**, such as `frontend/**, package.json`. `*` matches inside a folder and `**` across folders. A push of 20 commits or more always runs, because the webhook does not list every file.
- **Pull requests.** Tick **Also for pull requests**. A request into one of the branches runs on its newest commit when it is opened and when it gets new ones.

> [!NOTE]
> Requests from forks never run. Their code would run with your secrets on your machines.

## On a schedule

Five-field cron, in UTC.

| Schedule | Runs |
| --- | --- |
| `0 3 * * *` | At 03:00 every day |
| `*/15 * * * *` | Every 15 minutes |
| `0 9 * * 1-5` | At 09:00 on weekdays |

## From a script or another CI

Make a [service key](/docs/service-keys) that may **Start pipeline runs**, then:

```bash
curl -X POST https://zelyq.example.com/api/v1/pipelines/<pipeline id>/runs \
  -H "Authorization: Bearer $ZELYQ_KEY" \
  -H "content-type: application/json" \
  -d '{}'
```

Send `{"ref": "v1.2.0"}` for a branch, tag or commit, and `{"inputs": {…}}` for [inputs](/docs/pipeline-inputs).

## Change a trigger

The **pencil** on a trigger changes its branches, paths, pull requests, schedule or upstream pipeline.
A push trigger keeps its payload URL and secret, so nothing changes in GitHub or GitLab. **Turn off**
pauses a trigger; the bin removes it. To change a trigger into another kind, add a new one.

## When a webhook does not start a run

GitHub shows Zelyq's answer under the webhook's **Recent Deliveries → Response** (GitLab: **Edit →
Recent events**). **Redeliver** sends the same call again after you fix something.

| Answer | What it means | What to do |
| --- | --- | --- |
| `401` Unknown trigger or wrong secret. | The URL is not one of Zelyq's triggers, or the secret is not the trigger's. | Paste the secret again. Lost it? Remove the trigger, add a new one, and put its new URL **and** secret in the webhook. |
| `200` pong | GitHub's test call. | Nothing; it works. |
| `202` … is not one of this trigger's branches. | The push was to another branch. | Add the branch to the trigger (pencil). |
| `202` The push changed none of this trigger's paths. | The trigger has paths and none matched. | Change the paths, or empty them for any change. |
| `202` This trigger does not run for pull requests. | A pull-request event, and the trigger is for pushes only. | Tick **Also for pull requests** (pencil). |
| `202` This trigger is turned off. | | **Turn on**. |
| `201` Started run #N. | A run started. | |

No delivery at all means GitHub could not reach Zelyq: check that its address is public and on HTTPS
(see [firewalls and ports](/docs/runners#firewalls-and-ports)).
