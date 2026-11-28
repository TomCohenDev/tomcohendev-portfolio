---
title: "Edit Videos Like Mine, for Free: A Complete Guide to nykma, the Video Editor That Runs on Your Own AI"
description: "nykma is a set of Skills and a desk I built that let Claude Code make and edit videos: product ads, talking-head videos with captions in Hebrew or English, and 3D with Blender. A step-by-step guide from install to posting, with what you need and what it costs."
slug: nykma-guide-en
lang: en
translation: nykma-guide
layout: ../../layouts/ArticleLayout.astro
author: Tom Cohen
researchedThrough: "2026-11-28"
tags: ["AI", "Video", "English"]
---

I don't edit most of my videos myself anymore, talking-head videos included. I film on my phone, hand the files to nykma, and Claude Code does the rest: it cuts the mistakes and the silences, adds captions, records the screens and builds the video in code.

nykma (short for "nobody knows my app") started as a tool for ads for my own products. In [I Automated My Ads Because Social Media Stresses Me Out](/blog/nykma-en) I wrote about why I built it. Since then it has learned to edit talking-head videos, make 3D with Blender, edit on a desk that works like a video editor, and post to social accounts. This post is the guide: how to install it and work with it yourself, step by step.

## What you'll have at the end

- **nykma installed on your computer**, with a desk that opens in your browser.
- **A brand kit** for your product or business: colours, fonts, logo, voice, and what not to claim. Saved once, used by every video.
- **A first ad:** an idea with a storyboard and a draft, and once you approve it, a video built in code and rendered at 16:9, 1:1 and 9:16.
- **An edited talking-head video** from one take on your phone: no mistakes, stutters or silences, with captions from your own words.
- **Post copy for every platform**, and if you like, posting and scheduling straight from the desk.

## What nykma actually is

Two parts that work on the same folders:

- **An agent in Claude Code.** A set of Skills, instructions and guides that teach Claude how to make a video: read the brand, pitch an idea, build every frame in code (React), render it, and check its own work.
- **The desk.** A video editor in your browser, on your own machine. You see the video in every size, click any element and change it, and the change is written back into the code.

Anything you do on the desk you can ask the agent for, and everything the agent does shows up on the desk. Because the video is code, any frame can be changed and rendered again, and the agent works on it like any software project. It all runs on your machine: nothing is posted, and no money is spent, without your go-ahead.

## What you need, and what it costs

| | Cost | Good to know |
|---|---|---|
| **nykma** | Free for personal use | Companies need a commercial licence, and so does a freelancer working for clients, or an ad for a product that earns money. [Details on the site](https://nobodyknowsmyapp.com/pricing). |
| **Claude Code** | A paid Claude plan | The agent runs on your plan. Claude Code is [included in Pro, Max, Team and Enterprise](https://code.claude.com/docs/en/setup). |
| **A computer** | | Windows or Mac, with Node 22.6 or newer and bun. Setup checks the rest for you. |
| **ElevenLabs** | Optional | Voiceover, music and transcription. Using what you make there commercially needs one of their paid plans. |
| **Images through Codex** | No extra cost | On your ChatGPT plan, counted against its image limit. |
| **Video made on your computer** | Free | Windows only, with an NVIDIA card with 16 GB or more, and about 47 GB to download. |
| **OpenRouter** | Pay per use | Images and video from paid models, only within a budget you approve. |

You can start with just the first three. Everything else connects when a video actually needs it.

## Step 1: Install

First install these, if you don't have them:

- [Node](https://nodejs.org), 22.6 or newer (the LTS is fine).
- [bun](https://bun.sh).
- [Claude Code](https://code.claude.com/docs/en/setup), signed in to your account.

Then, in a terminal, three lines:

```bash
git clone https://github.com/TomCohenDev/nykma
cd nykma
bun run setup
```

`bun run setup` installs nykma's packages and the browser that renders frames, then checks Node, ffmpeg and Claude Code. When something's missing, it prints the command that installs it on your system, through winget on Windows and Homebrew on a Mac. You can run it again any time, and it skips what's already there.

Voiceover, music and transcription also need Python 3.10 or newer, and one more command:

```bash
bun run setup --extras
```

You don't need it to start. Nothing needs the extras until a video does.

<figure style="margin:2.25rem 0;">
<img src="/blog/nykma-guide/site-setup.webp" alt="The Get started section of nobodyknowsmyapp.com: the heading The shortest way from an app to its ad, and under it the commands git clone, cd nykma, bun run setup and bun run dev, with a note on what setup installs and checks." width="1100" height="820" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;" />
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">The commands as they are on nobodyknowsmyapp.com.</figcaption>
</figure>

## Step 2: Open the desk

```bash
bun run dev
```

The desk opens in your browser at `http://localhost:5173`. On the side are four places: **Projects** (your videos), **Brand kits**, **Publishing** and **Settings**. A new install starts empty, with no example videos, and that's fine: the first video will be yours.

## Step 3: Connect what you already have

**Settings** connects the services and shows what's installed and connected:

- **Claude Code** connects through its own sign-in, with no key. If it shows as not signed in, run `claude auth login` in a terminal.
- **Codex,** if it's installed and signed in with ChatGPT, makes images on your plan at no extra cost. Pick it under Generated stills.
- **ElevenLabs:** paste the key, then click **Test** to check it works.
- **OpenRouter:** a key for images and video from paid models. Every such job waits for a budget you approve on the desk.
- **Video made on your computer:** `bun run local:setup` installs ComfyUI with the LTX-2.5 model. It needs Windows with an NVIDIA card with 16 GB or more, 7-Zip, and a Hugging Face account that has accepted the model's terms. The download is about 47 GB, and if it stops, run it again and it picks up where it left off.

Keys are kept outside the project folder, and once saved, the desk shows only their last four characters. The agent has no access to them. The same page sets the defaults for a new video: which sizes, whether you get an idea and a draft first, and whether to make a cover image.

<figure style="margin:2.25rem 0;">
<img src="/blog/nykma-guide/desk-settings.webp" alt="The Settings page of the nykma desk: the defaults for a new video, with the 16:9, 1:1 and 9:16 sizes, the Pitch first and Thumbnail switches, and the desk's look." width="1600" height="1000" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;" />
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">My Settings. A real screenshot of the desk, with my clients' brands hidden.</figcaption>
</figure>

## Step 4: A brand kit, once

In **Brand kits**, click **New brand kit** and show the agent what you have. There are three ways in:

- **A local repo:** paste the path to your product's folder.
- **A website URL.**
- **Files:** a logo, fonts, screenshots or a PDF.

The agent writes a folder, `brands/<brand>/`, with the colours, fonts, logo, voice, the facts a video may state (prices, numbers), and a list of claims it must never make. Every video after that uses it, so you never explain your brand again.

It's all in one text file, `brand.md`, which you can edit right on the desk, and your edits win over what the agent wrote. **Check sources** checks whether anything changed in the sources, like your website.

<figure style="margin:2.25rem 0;">
<img src="/blog/nykma-guide/desk-brand.webp" alt="The tomcohen brand kit page on the nykma desk: the name, the logo, the URL tomcohen.dev, colour swatches with their hex codes, a table of where each colour came from, and below it samples of the fonts in Hebrew and English." width="1410" height="1000" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;" />
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">My brand kit. Every colour says where it was taken from.</figcaption>
</figure>

## Step 5: Ask for a video

At the top of **Projects** there's a box: "What should the next ad be about?". Write what you want, pick the brand, the kind (**Video**, **Asset** for images, or **Talking head**) and the sizes, and send it with Ctrl+Enter. The project opens with the agent already working.

If you prefer the terminal, open Claude Code inside the nykma folder and write:

```text
use the ad-agent to make an ad about the new free plan for myapp
```

Say who the video is for, and what you want them to take away. You don't need more than that.

## Step 6: Taste before you cook

Before the agent builds anything, it comes back with an idea: two lines, a rough storyboard, and a quick draft video, a slideshow of the text that costs nothing and takes seconds. It's all in `queue/<date>-<brand>-<slug>/`, and the agent stops there.

Now it's your call: **go** to build it, notes to change it, or **another idea**. The pitch also says what the build will need: ElevenLabs credits, free stock footage, and any paid images or video with the price of each. If you know exactly what you want, skip this step with "no pitch, just build it".

## Step 7: The build and the first look

After "go", the agent builds the video in code, looks at frames of it to check its own work, renders every size, and stops. That's the first look.

From there:

- **Notes** ("slow down the opening", "the headline is too big"), and it fixes and renders again.
- **check it:** a separate agent that hasn't seen the video goes over its frames and suggests improvements, and automated checks go over the renders: layout, safe areas, contrast, the brand, the claims and the copy. The automated checks are free. The reviewer spends tokens, about $0.25 per size for a 30-second ad, according to the README.
- **skip the checks** to finish without them, or **drop it** to stop.

## Step 8: A talking-head video

This is where nykma saves me the most time. In the box, pick **Talking head**.

**No footage yet?** Write what the video is about, and the agent writes a script, one line per sentence, and a sheet to record from, then stops until you've filmed.

**How to film so it's easy to edit:**

- **One take of the whole script,** in order. Made a mistake? Pause, then say the whole line again from its start. Don't stop the recording.
- **Five seconds of silence first,** without moving.
- **The phone at eye level,** steady, with soft light in front of you. Look at the lens.
- **Vertical, from the chest up,** with room above your head. If you'll be a circle over screens, step back a little.
- **1080p or 4K at a constant frame rate.** On a phone, turn off "auto frame rate" and cinematic modes.
- **A clip-on or USB mic** beats the phone's own. Start it before the phone, and hand over both files.
- **A second or two of silence** between lines.
- **Screens you want to show** are best recorded during the take, with their sound.

**Got footage?** Click **Add the take** and upload the phone video, plus the mic recording and the screen recording if you have them. The agent runs `bun run take`, and here's what happens:

- **Whisper hears the take** piece by piece, from pause to pause. For Hebrew it uses ivrit.ai's model.
- **Each line gets its last complete try,** so the mistakes before it disappear.
- **Inside a line,** restarts, stutters and "um"s come out, and a pause longer than half a second becomes a jump cut.
- **The voice is cleaned up,** and the mic recording is synced to the video on its own.
- **The face is found in every scene,** so it stays centred in the circle.
- **The captions come from the words you said,** word by word, and Hebrew reads right to left with English words kept in order.

Improvised and didn't stick to the script? That's fine. It finds where each line was said, and with no script at all, the sentences you said become the lines.

The project's **Cut** tab lists every try of every line, so you can swap one with a click and undo it. `--verify` listens to the edited video again and flags words that were clipped or left in by mistake.

<figure style="margin:2.25rem 0;">
<img src="/blog/nykma-guide/desk-project.webp" alt="A talking-head project open on the nykma desk: in the middle the 9:16 video, with a recording of Apollo's sign-up page and Tom in a circle in the corner. Below it the timeline, with scenes on the video row and the sound row. At the top the stages Pitch, Build, First look and Checks are ticked, next to the Publish button." width="1600" height="1000" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;" />
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">One of my talking-head videos on the desk: me in the circle, the screen behind me, and the timeline below.</figcaption>
</figure>

## Step 9: Edit it yourself, or ask

A project on the desk is laid out like a video editor:

- **The viewer:** the whole video, every size side by side, with sound.
- **Click anything:** change its text, size, colour, position and effects, and the change is written into the video's code.
- **Layers:** every element on the frame, even ones that are hidden or too small to click.
- **Add:** a heading, text or a box that already wears the video's font and colours.
- **Drag and resize** with snapping to the frame, the safe areas and the other elements. Hold Ctrl to place freely.
- **Effects:** entrances, loops and exits per element, and transitions between scenes.
- **The timeline:** move, trim and reorder scenes, and drop in your own images and clips.
- **Chat with the agent,** with the element you picked already attached: "make this bigger", "change this word".
- **Undo:** Ctrl+Z undoes any change, in the code, the settings or the timeline.

A few handy shortcuts: Space plays and pauses, the arrow keys step a frame (ten with Shift), V selects elements in the viewer, and Delete removes the element from the code.

<figure style="margin:2.25rem 0;">
<video src="/blog/nykma-guide/tour.mp4" poster="/blog/nykma-guide/tour.webp" width="1280" height="720" autoplay muted loop playsinline controls preload="metadata" aria-label="A tour of the nykma desk: the projects list, a video in every size, clicking a headline and changing it, adding text in the video's style, dragging with snapping, effects, the timeline, and asking the agent in chat." style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;"></video>
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">A tour of the desk, screen-recorded: click and edit, add, snap, effects, the timeline and the agent. No sound.</figcaption>
</figure>

## Step 10: Hand-off and posting

When the video is ready, its folder has:

- **An MP4 for each size,** a silent copy, and the sound as an MP3.
- **A cover image** for YouTube, Reels and LinkedIn.
- **`README.md`** with what to check.
- **`post.md`** with copy for every platform, and UTM links so you can see where people came from.

You can upload the files by hand, or post from the desk. In **Publishing** you connect accounts, each platform through a developer app you register once, so you don't depend on anyone else's approval. The page has the setup steps for each:

- **YouTube:** videos and Shorts, with scheduling and the cover image.
- **Facebook and Instagram,** through Meta: Facebook Pages and Instagram professional accounts, not personal profiles.
- **TikTok:** the video is sent to the TikTok app, where you finish the post.
- **LinkedIn:** your personal profile. You sign in again every 60 days.
- **X:** pay per use, $0.015 a post and $0.20 a post with a link. The price shows before you approve.
- **Bluesky:** with your handle and an app password.

Nothing goes out until you approve it. When you schedule, YouTube holds the post itself, so your computer can be off. The desk posts the rest, so it needs to be running until then.

## What's free

nykma is free for personal and noncommercial use: videos for yourself, a side project or learning, and also charities, schools and public bodies. A company of any size needs a commercial licence, and so does a freelancer working for clients, or anyone making ads for a product that earns money. Ask through [nobodyknowsmyapp.com/pricing](https://nobodyknowsmyapp.com/pricing) and you'll get a price by email.

The services it uses have their own terms: using what you make with ElevenLabs commercially needs one of their paid plans, and LTX-2.5 comes under Lightricks' own licence.

## When something doesn't work

- **Setup says something is missing:** run the command it prints, then `bun run setup` again.
- **On Windows, Claude Code shows as missing** even though you installed it with npm: this was fixed on November 28, 2026. Run `git pull` in the nykma folder.
- **The desk shows no scenes:** stop `bun run dev` and start it again.
- **A Hebrew draft has no sound:** there's no Hebrew voice on the computer that the system can see. The text still shows, and the video itself isn't affected.
- **`local:setup` stops:** video made on your computer needs Windows with an NVIDIA card with 16 GB or more. On a Mac, use OpenRouter.
- **The desk is empty after install:** that's on purpose. Since November 28, 2026, an install comes with no example videos, and the videos you make stay on your machine.

## Where to see it

- **The site, with examples:** [nobodyknowsmyapp.com](https://nobodyknowsmyapp.com)
- **The code:** [github.com/TomCohenDev/nykma](https://github.com/TomCohenDev/nykma)
- **Why I built it:** [I Automated My Ads Because Social Media Stresses Me Out](/blog/nykma-en)

If you make something with it, I'd love to see it.
