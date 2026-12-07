---
title: "Bring the Material to Them: How I Built a System That Posts My Course to TikTok and Instagram"
description: "The guide that goes with the video. How the system turns course topics into short videos and carousels and posts them every day on its own, which permissions you need from Meta, TikTok and YouTube, and how to start with a small version."
slug: class-in-the-feed-en
lang: en
translation: class-in-the-feed
layout: ../../layouts/ArticleLayout.astro
author: Tom Cohen
researchedThrough: "2026-12-07"
tags: ["Teaching", "AI", "English"]
---

Many students never open the material I post, whether it's on Google Classroom or on the course site. They do spend hours a day on TikTok and Instagram. So instead of waiting for them to come to the material, I bring the material to their feed.

I built a studio for it: a system that turns course topics into short videos and carousels, checks them, and posts them every day at a fixed time. Students follow the course account, and the material shows up in their feed between everything else they watch.

This guide explains how the system is built, what you need to set one up, and where the hard parts are, mostly the permissions from Meta and TikTok.

<figure style="margin:2.25rem auto;max-width:380px;">
<video src="/blog/class-in-the-feed/reel.mp4" poster="/blog/class-in-the-feed/reel.webp" width="540" height="960" controls playsinline preload="metadata" aria-label="Bring the material to them: a system that posts a course to TikTok and Instagram (Hebrew)" style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;"></video>
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">The video is in Hebrew. The reel and carousel shown inside it were rendered with the studio's templates. The studio screens are rebuilt from its code, and the course map is a drawing.</figcaption>
</figure>

## What the system does

Every post goes through the same steps:

1. Topic. I write an idea ("Why does a bike pump get hot?"), or ask the AI to suggest topics for a subject and pick one. Ideas are saved in an idea bank for each subject.
2. Writing. The AI writes the post from a recipe: a short explainer video, a quiz, a cheat-sheet carousel or a formula card. The output has a fixed structure (hook, beats, closing line, a caption for each platform), not free text.
3. Checks. Before anything is rendered, it's checked: lengths and captions, formulas, numbers, and a second model that reads the post like a strict teacher and marks every claim as correct, unsure or wrong.
4. Rendering. A post that passes is rendered as a vertical video or an image carousel, in the course site's design.
5. Publishing. The post joins the queue and goes out in the daily slot to Instagram, TikTok and YouTube Shorts.

With autopilot on, the system keeps a few days of posts queued. It takes the oldest ideas from the bank, asks for new suggestions when a subject's bank runs out, and queues only posts that passed every check. A post with a problem waits for me on the dashboard.

## How it follows the course

The goal is for the material to show up in the feed in the same week I teach it. In practice, this week's topics go into the subject's idea bank, and the autopilot builds the next days' posts from them. Say we covered quadratic equations this week: the bank then has a puzzle, a cheat sheet and an explainer on them.

A direct link to the course system, where I only mark what we covered and the topics flow in by themselves, is the part I'm adding now. It works without it too: adding the week's topics once a week takes a few minutes.

## Why "trendy"

An educational post in the feed competes with cat videos and football. So the recipes are built for the feed, not for a slide deck. The hook shows in the first second and a half, a question stops the scroll ("pause and try it"), and the answer comes a few seconds later. Captions are burned in, because many people watch without sound. There's no emoji and no "like if you...".

## What you need

- Accounts for the course: Instagram, TikTok, and YouTube if you want it. I made a separate email for this.
- A developer app on each platform. This is the part that takes the longest (details below).
- A public place for the files, because Meta and TikTok download the video from a link.
- An AI that writes and checks. I use Claude through my subscription.
- A renderer for the videos. I use Remotion, which builds videos from React code.
- A small server that runs all the time and posts at the times you set.

I wrote most of the code with Claude Code. Most of the work was getting approvals from the platforms.

## 1. Permissions from Meta (Instagram)

- A professional account. The Instagram account has to be Professional; a Creator account works. You switch it in the settings in a minute.
- An app on Meta for Developers. Register as a developer (it needs a Facebook login), create a Business app, and add the Instagram API with Facebook Login for Business. As of November 2026, Meta no longer offers the older Instagram Login to new apps.
- The permissions are `instagram_basic` and `instagram_content_publish`, plus `instagram_manage_insights` if you want stats.
- No App Review. When you're an admin of the app and post only to your own account, it works in development mode without Meta's review.
- How posting works. You send Meta a public link to the video, wait for it to finish processing, then publish. A carousel is built one image at a time and counts as one post.
- Limit. Up to 50 posts through the API in 24 hours. For one post a day, that's plenty.
- Music. The API can't add music from Instagram's library, so the sound has to be in the video already.

## 2. Permissions from TikTok

This is the main blocker.

- An app on TikTok for Developers with Login Kit and the Content Posting API. TikTok asks for a website, a privacy policy and terms of service, and a verified domain for the files.
- Until your app passes TikTok's audit, direct posts go out as private only. So for now I use upload to inbox: the video lands in the TikTok app as a draft, and I tap Post on my phone. It's one tap a day, but it isn't fully automatic yet.
- The audit asks for a demo video of the posting flow, and a posting screen that follows their rules: a privacy choice, comment and duet settings, a preview, and explicit consent before every post. Build that screen this way from the start.

## 3. YouTube Shorts (optional)

- A Google Cloud project with the YouTube Data API, a consent screen and OAuth, and the `youtube.upload` permission.
- A vertical video up to three minutes long counts as a Short, with no special flag.
- New projects that haven't passed YouTube's audit may only be able to upload private videos. Google's own pages disagree on this, so test it with a first upload.
- The daily quota covers about six uploads a day.

## 4. Where the files live

Meta downloads the video from a public link, and TikTok can pull it from a link on a verified domain. I keep the videos in Cloudflare R2 on my own domain. Up to 10 GB, it costs nothing.

## 5. The AI that writes the posts

What separates generic posts from good ones is what the AI is given:

- A recipe for each kind of post: the structure, how many beats, how long, and what's allowed.
- A voice file: how I write, with good and bad examples.
- The titles of the latest posts in the subject, so it doesn't repeat itself.
- Each platform's limits: caption length, number of hashtags, video length.

The output comes back in a fixed structure (JSON), and code validates it. A draft that fails goes back to the AI with the list of problems, up to three times.

## 6. Checks before anything goes out

Wrong educational content is worse than none, so this is the part I care about most:

- Limits: every caption and video fits each platform.
- Formulas: every formula is checked to parse, and numeric answers are recomputed in code.
- A strict teacher: a second model reads the post and marks every claim as correct, unsure or wrong. "Wrong" stops the post. "Unsure" shows up as a note for me.
- Repeats: a hook too close to an earlier post gets a warning.
- Style: no emoji, no wording that fishes for likes.

## 7. Rendering

The videos are built in Remotion at 1080×1920, in the same design as the course site. Carousels are the same templates at 1080×1350, captured as images. Every video gets burned-in captions, and every image gets alt text.

## 8. The queue and autopilot

- Daily slots: set a time, for example 18:00, or one slot per subject.
- Three ways to post: now, at a set time, or in the next free slot in the queue.
- Staggering: Instagram first, TikTok ten minutes later, YouTube after twenty.
- Retries without duplicates: the system saves each upload's id before publishing. If something fails halfway, it first checks whether the post already went live.
- An alert when the queue covers less than two days, or when a platform connection expires.

## Privacy and students

- Only my own material. Never students' names, faces, work or grades.
- No automated comments or messages. I read the comments myself.
- AI content is labelled under each platform's rules where needed.

## What it costs

For me, the monthly cost is close to zero. The AI runs on the Claude subscription I already have, storage stays inside R2's free tier, and the server already exists. Remotion is free for individuals and small teams, but check its license terms before you start.

The real cost is time: setting up the permissions and building the system took me a few days. After that, it doesn't take extra hours.

## Start small

You don't have to build everything in one day. The smallest version that works: an AI turns a topic into a carousel, and you post it by hand. That tells you whether students follow at all before you invest in permissions. You can give Claude Code this prompt:

```text
Build a small local tool for a teacher.

Input: a subject and a list of this week's topics.
For each topic, write a 6-slide Instagram carousel:
a hook slide, 4 slides that teach one idea each, and a summary slide.
Keep each slide under 25 words. No emoji.

Before rendering, check every formula and number,
and list any claim you are not sure about instead of guessing.

Render each slide as a 1080x1350 PNG in a clean, readable design,
and write an Instagram caption with up to 5 relevant hashtags.
Save everything in a folder per topic.
```

Once that works and you see students following, add the Meta and TikTok permissions, a daily queue and autopilot, following the steps above.

## In short

Students are already in the feed. The lesson still happens in class, and a system like this puts that week's material in front of them again, in the app they open a hundred times a day.
