---
title: "I Stopped Paying for Workout Apps: I Built My Own AI Coach"
description: "The guide that goes with the video. What the coach I built does, how it's built, and how to run your own copy from the open-source code on GitHub, on the Claude subscription you already have."
slug: bye-gym-apps-en
lang: en
translation: bye-gym-apps
layout: ../../layouts/ArticleLayout.astro
author: Tom Cohen
researchedThrough: "2026-12-21"
tags: ["AI", "Fitness", "English"]
---

I had workout apps, and they all asked me for the same thing: fill in forms. Pick an exercise from a list, type the weight, type the reps, and remember on my own what I did last week.

So I built my own coach. I talk to it in Hebrew, take a photo of a machine at the gym, and it understands what I did. In the morning it writes my plan for the day, and in the evening it goes over the day with me.

The code is open source under the MIT license, and you can run your own copy: [workout-coach on GitHub](https://github.com/TomCohenDev/workout-coach).

<figure style="margin:2.25rem auto;max-width:380px;">
<video src="/blog/bye-gym-apps/reel.mp4" poster="/blog/bye-gym-apps/reel.webp" width="540" height="960" controls playsinline preload="metadata" aria-label="I stopped paying for workout apps (video in Hebrew)" style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;"></video>
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">The video is in Hebrew. The screens in it were redrawn with sample data, and the apps at the start are drawings, not real apps.</figcaption>
</figure>

## What it does

- Log a workout by talking or typing. "Bench 80 kg, 3 sets of 8." Hebrew, English or a mix all work, including your phone keyboard's dictation. The coach expects gym slang like "סקוואט" or "פולי עליון" and small transcription mistakes.
- Take a photo of a machine. Send a picture and the AI identifies the exercise. The same photo could also be food, a supplement label or a progress photo, and it decides what it's looking at.
- A daily plan. At an hour you choose, the coach writes the day's plan. It can search the web for research, and the plan comes with links to its sources.
- An evening review. At another hour it goes over what you did that day.
- A weekly review on Sunday: exercise trends, training volume and nutrition targets.
- Targets for every muscle and every part of a muscle. Weekly sets and a rep range for each muscle, and for its parts too: front, side and rear delts, upper and mid chest, and so on. Per-part targets are the coach's judgment, not numbers from research, so the app marks them "suggested".
- Food, in words or from a photo, with an estimate of calories, protein and the rest. It remembers foods you've logged before.
- Bodyweight and progress photos.

## Why "AI-first"

Instead of forms there's one chat, and one message can do several things at once: log sets, fix the last set, add a meal and update a profile detail, all in the same message.

The coach also keeps a notebook. It writes down what you like, when you train, how your body responds to training and what injuries you have. It updates the notebook from your chats and from a weekly look at your data, and it retires notes that stop being true. Every plan is written from that notebook and from your history.

## How it's built

- Server: Node with Fastify, and a SQLite database in a single file.
- Interface: a React web app you can add to your phone's home screen.
- The AI: every step (reading your message, the plan, food estimates, the review) runs Claude Code on your server, with your login. There's no API key and no shared server. Each call returns JSON that's checked against a schema.
- When Claude is unavailable, messages are saved and handled once it's back.
- Your data: everything lives in one folder, `data`, on your machine.

## What you need

- A machine that stays on, with [Docker](https://docs.docker.com/get-docker/): a home server, a small VPS or a 64-bit Raspberry Pi.
- A Claude Pro or Max subscription.

## Run your own copy

1. Get the files and start the app:

   ```sh
   git clone https://github.com/TomCohenDev/workout-coach.git
   cd workout-coach
   docker compose up -d
   ```

2. Open `http://<your machine>:8080` in a browser. The app asks for a setup code, so nobody else who reaches a fresh copy can claim it before you. The code is in the server log:

   ```sh
   docker compose logs app
   ```

3. Create your account: an email (used only as your sign-in name) and a password.

4. Connect Claude. Make a token either way, then paste it into the app:

   ```sh
   claude setup-token                              # on any computer with Claude Code
   docker compose exec app claude setup-token      # or on the server, with nothing to install
   ```

   A Claude page opens in your browser. Approve it, and the token is printed. The app checks that it works.

5. Pick your timezone and the hours your coach writes the plan and reviews your day. Then tell it about your goals.

## Use it from your phone

Open the app on your phone and add it to your home screen. To reach it away from home, put it behind one of these, and don't expose port 8080 to the internet over plain HTTP:

- [Tailscale](https://tailscale.com/): the simplest and private. Install it on the server and on your phone.
- [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/): HTTPS without opening ports.
- [Caddy](https://caddyserver.com/) with your own domain.

Behind Caddy or a tunnel, add `TRUST_PROXY=172.16.0.0/12` to `.env`. The login attempt limit then counts each visitor separately.

I run mine on the same setup that runs all my other tools. [Here's how that setup works](/blog/superpowers).

## Backups and updates

Everything is in the `data` folder next to `compose.yml`: the database and the photos. Copy it somewhere safe. To update:

```sh
docker compose pull && docker compose up -d
```

## What it costs

Every AI step counts against your subscription's usage, like any Claude Code session. Opus gives the best answers. If you hit your plan's limits, you can switch to Sonnet in the settings. Use your own login for your own copy and don't share a token. [Anthropic's terms](https://www.anthropic.com/legal/consumer-terms) cover this use, so read them for your plan.

## Good to know

This is a tool I built for myself, not medical or nutrition advice. Food numbers are estimates, and the plan is a language model's suggestion. If you have an injury or a medical condition, talk to someone qualified.
