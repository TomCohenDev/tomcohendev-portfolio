---
title: "Bye Adobe, bye CapCut: editing videos with nykma in five steps"
description: "The short path to nykma, the video editor that works with Claude Code: what you need, how to install it, and how one phone take becomes an edited video. Free for personal use."
slug: nykma-start-en
lang: en
translation: nykma-start
layout: ../../layouts/ArticleLayout.astro
author: Tom Cohen
researchedThrough: "2026-12-01"
tags: ["AI", "Video", "Guide"]
---

I didn't edit this video myself. I recorded one take on my phone, and nykma did the rest: it cut the mistakes and the silences, wrote captions from my own words and built the animations.

<figure style="margin:2.25rem auto;max-width:360px;">
<video src="/blog/nykma-start/reel.mp4" poster="/blog/nykma-start/reel.webp" width="540" height="960" controls playsinline preload="metadata" aria-label="The video 'Bye Adobe, bye CapCut': Tom talks about nykma, with hand-drawn animations and nykma's dashboard. In Hebrew." style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;"></video>
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">"Bye Adobe, bye CapCut" (in Hebrew), edited entirely in nykma.</figcaption>
</figure>

This is the short path, so you can do the same. Every setting and every fix is in the [full guide](/blog/nykma-guide-en).

## What it is

nykma is a set of Skills that teaches Claude Code to build and edit videos in code, plus a dashboard in your browser where you watch the video and change whatever you like. It all runs on your computer, and nothing is posted without your approval.

## What you need

- A Windows or Mac computer with [Node](https://nodejs.org) 22.6 or newer and [bun](https://bun.sh).
- [Claude Code](https://code.claude.com/docs/en/setup), which comes with a paid Claude plan (Pro and up).

ElevenLabs for voice and music, and the other connections, are optional. Add them when a video needs them.

## Five steps

### 1. Install

```bash
git clone https://github.com/TomCohenDev/nykma
cd nykma
bun run setup
```

`setup` installs what nykma needs and checks your machine. If something is missing, it prints the command that installs it.

### 2. Open the dashboard

```bash
bun run dev
```

The dashboard opens at `http://localhost:5173`.

### 3. A brand kit, once

In **Brand kits**, click **New brand kit** and give the agent a website, your product's folder, or files (a logo, fonts, screenshots). It saves your colours, fonts, logo and tone, and every video after that looks like your brand.

### 4. Ask for a video

In the box at the top of **Projects**, write who the video is for and what you want them to take away. Pick **Video** for an ad, or **Talking head** for a video of you talking to the camera.

Before building anything, the agent comes back with an idea, a storyboard and a quick draft, and stops. You say **go**, give notes, or ask for another idea.

For a talking head, record one take of the whole script and upload it with **Add the take**. It picks the last attempt at each line, takes out stumbles and silences, and adds captions from what you said, in Hebrew too.

### 5. Change it and export

The agent renders the video and stops for a first look. From there you write it notes ("slow down the opening"), or click any element in the dashboard and change its text, size, colour or position yourself.

At the end you get an MP4 for each size (9:16, 1:1, 16:9), a cover image, and post copy for each platform.

## Three things I learned from this video

- When you slip, don't stop recording. Pause for a second and say the whole line again from the start; nykma takes the last attempt.
- A separate mic is worth it. Record on it alongside the phone and upload both files; nykma syncs them by itself.
- Most of my work was notes. This video took a few rounds: "faster", "no bouncing", "don't cut off the end of my words". It fixed each one, and saved the ones I want for future videos in my brand kit.

## What it costs

- nykma is free for personal use. A company, even a one-person one, or a freelancer working for clients, needs a commercial licence: from $199 a year, and half price for the first year until 31 December 2026. [Details on the site](https://nobodyknowsmyapp.com/pricing).
- Claude: the plan you already have.
- Everything else is optional, and nothing that costs money runs without your approval.

## Next

- The full guide, with every setting and fix: [nykma, the full guide](/blog/nykma-guide-en)
- The site, with examples: [nobodyknowsmyapp.com](https://nobodyknowsmyapp.com)
- The code: [github.com/TomCohenDev/nykma](https://github.com/TomCohenDev/nykma)

Made a video with it? I'd love to see it.
