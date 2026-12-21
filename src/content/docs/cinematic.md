---
title: Cinematic scroll
description: Turn one screen into a film that plays as people scroll. What to provide and what you get.
---

A hero that plays frame by frame as you scroll down and rewinds as you scroll up, a product reveal that stays pinned, a story that moves sideways. The Cinematic engineer builds one such screen at a time.

## Ask for it

Type `/cinematic`, or in **Engineer Mode** say what you want:

- "make the hero play as I scroll"
- "scrollytelling for the /product page"
- "pin the hero and animate it as I scroll"

It is never part of an automatic build, because it may need footage from you.

## The footage

A scroll hero *is* the footage, so the pass will not fake it with a
placeholder — but it no longer has to stop for one.

**If this project has video generation switched on** (the clapperboard in the
chat toolbar, off by default because a clip costs real money), the pass
generates the footage its storyboard calls for, extracts the frame sequence,
and carries on. Its review says the footage is generated — never that it is
real. See [video agent integration](/docs/studio-video).

**Otherwise** it asks you, exactly as before. The first time you ask, it:

1. looks at the screen and works out what footage the effect needs;
2. creates a folder in your project — **`cinematic/<name>/`** — with a file
   called **`SOURCE.md`**;
3. writes a first draft of the storyboard (`CINEMATIC.md`);
4. **stops** and tells you it needs footage.

`SOURCE.md` is a plain-language checklist. For a scroll hero it asks for
roughly:

- a short video (MP4 or WebM), a GIF, or a numbered image sequence;
- **3–8 seconds**, one continuous move (an orbit, a slow push in, an
  unfold) — no cuts;
- your subject centred with headroom for the headline;
- about **1920×1080**, 25–30 fps;
- name it `source.<ext>`.

## Provide your own footage

Put your file into the **`cinematic/<name>/`** folder the pass created — drag
it in through the file tree, or drop it into your workspace folder — and
reply:

```
go
```

The pass picks up from the storyboard it already wrote. It checks your file
against `SOURCE.md`; if it is the wrong shape (portrait when it needed
landscape, 40 seconds when it asked for 8), it tells you exactly what to
swap — or you can tell it to adapt the storyboard to what you gave it.

With a good file it extracts and optimises the frames, builds the scroll
component, wires it into the screen, and hands back a **CINEMATIC REVIEW**
with screenshots at 0 / 25 / 50 / 75 / 100 % scroll, the mobile version, and
the reduced-motion version.

## What ends up in the app

- Your **raw file stays out of git** — it lives in `cinematic/<name>/`,
  which is ignored.
- Only the **optimised frames** (a few MB, in `public/cinematic/<name>/`)
  are committed and shipped.

## What it will and will not do

- **Will:** one screen, one scroll experience — the component, the frames,
  the mobile recomposition, the reduced-motion fallback, and `CINEMATIC.md`.
- **Won't:** add features, routes, or pages; touch the server, the database,
  or your build config; run a 3D engine when a plain canvas does the job.

## Change the result

Open `CINEMATIC.md` after a pass. It holds the storyboard: the scenes, where each starts and ends, and the assets. Edit it and the next pass builds your version.

## If it cannot process video

Some Zelyq setups don't ship `ffmpeg` in the build sandbox. In that case
`SOURCE.md` asks you for a **pre-extracted image sequence** (or an
already-optimised `.webm` plus a poster image) instead of a raw video, and
the pass resizes those to fit. The review tells you which path it took. An
operator can enable raw-video processing — see
[self-hosting.md](/docs/self-hosting).
