---
title: "Interactive Slides: A Complete Guide to My Free Tool for Interactive AI Slide Decks"
description: "I built a free tool that makes decks like mine: simulations, sliders, 3D and numbers checked in code. No sign-up. A step-by-step guide to both ways of using it: the dashboard at InteractiveSlides.app with your own AI, or the free Skills in Claude Code, and how to move between them."
slug: interactive-slides-app-en
lang: en
translation: interactive-slides-app
layout: ../../layouts/ArticleLayout.astro
author: Tom Cohen
researchedThrough: "2026-11-29"
tags: ["Teaching", "AI", "English"]
---

A lot of you asked how I make my slide decks: interactive, with simulations and 3D, and, in short, fun to use. So I built a free tool that makes decks like that: **[InteractiveSlides.app](https://interactiveslides.app)**.

There's no sign-up, no password and no credit card. You open it and start. There are two ways to use it:

1. **The dashboard on the site.** Connect your own AI (Google Gemini has a free tier), describe the lesson, and get a deck you can edit, present from your phone and share.
2. **The Skills, for free.** Download them into your own AI agent, such as Claude Code or Codex, and ask for a deck in a normal conversation.

And you can move between the two: a deck your agent made can be dropped into the dashboard, and you keep editing it there.

In [Slides That Do Things](/blog/interactive-slides-en) I showed how to build decks like these from scratch with Claude Code. This tool does it for you. This post is the complete guide to it.

<figure style="margin:2.25rem 0;">
<img src="/blog/interactive-slides-app/01-home.webp" alt="The Interactive Slides home page: the heading What are we creating today, a box to describe the lesson with an example about Pascal’s principle, an Add material button, the deck language and number of slides, a Let’s generate button, and on the side a Prefer your own AI agent card with a link to download the Skills." width="1600" height="866" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">The home page. Describe the lesson, pick a language and the number of slides, and press Let’s generate. On the right: the Skills download.</figcaption>
</figure>

## What you'll have at the end

- **A deck your class plays with.** Simulations with sliders, graphs where you drag a point, "predict, then reveal" questions, diagrams that build step by step, and 3D when the topic needs it.
- **Numbers checked in code.** Every number on a slide comes from a formula, and every formula has checks computed by hand. A slide doesn't reach you until its checks pass.
- **A deck in any language**, including right-to-left Hebrew and Arabic, with formulas and numbers kept left to right.
- **Editing with AI or by hand**, with undo for everything.
- **Presenting from your phone**: scan a QR code and your phone becomes a remote with your notes.
- **Sharing and export**: a link that opens on a phone, PDF, images, PowerPoint, and one HTML file that works offline.

## Why a deck written in code

A PowerPoint file is really a set of fixed pages: text boxes, pictures and shapes, each in a fixed place, with animations from a ready-made list. Nothing in it calculates, and nothing responds to your students.

A web page is written in HTML, CSS and JavaScript, and the browser can run anything in it: sliders, simulations, live graphs and 3D. Now that AI is good at writing that kind of code, there's no reason for a slide to be a picture. Tools like Gamma and Beautiful.ai already make decks with AI, but out of the platform's own text, images and designs. Interactive Slides writes the code for each slide.

I wrote about why I switched, and what it did for my students, in [I Replaced My Slides With Code](/blog/teach-site-en).

## What you need

- **A browser.** Chrome or Edge work best, because only they can save a file back to the same place (more on that below).
- **For the dashboard: an AI key.** The tool doesn't come with its own AI: you connect yours. The simplest is a free Google Gemini key, about three minutes. Claude, OpenAI, OpenRouter and others work too.
- **For the Skills: an AI agent on your computer**, such as Claude Code or Codex, and Node 22 or newer. PDF and PowerPoint also need Google Chrome.
- **No programming.**

A ChatGPT Plus, Claude Pro or Gemini subscription doesn't include an API key. API use is billed separately, even with the same login.

---

## Way 1: the dashboard

### Step 1: Open it and play with the sample

Go to [interactiveslides.app](https://interactiveslides.app). There's no login screen.

Want to feel it first? Open [the sample deck](https://interactiveslides.app/#/sample/en), on Pascal's principle and the hydraulic press (there's also a [Hebrew version](https://interactiveslides.app/#/sample/he)). It works without any AI: drag the piston sliders, step through with the arrow keys, answer the prediction question and drag the point on the graph.

### Step 2: Connect your AI

Press **Connect your AI** at the top right. The first screen explains why: the AI belongs to companies like Google, Anthropic and OpenAI, and they charge for using it. So instead of paying me a subscription, you connect your own account directly.

<figure style="margin:2.25rem auto;max-width:600px;">
<img src="/blog/interactive-slides-app/02-connect.webp" alt="The Connect your AI dialog: why connect an AI. Interactive Slides is free, and the AI belongs to companies like Google, Anthropic and OpenAI. Three points: Free to start, Gemini has a free tier with no credit card; Private, your key and decks stay in this browser and go only to the AI you choose; In your control, you set your own spending limit. A Get started button." width="1180" height="940" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
</figure>

**A free Gemini key, in about three minutes:**

1. Go to **[aistudio.google.com/apikey](https://aistudio.google.com/apikey)** and sign in with a personal Google account.
2. The first time, accept the terms, and Google creates a project and a key. If there's no key, press **Create API key**.
3. Copy the key.
4. Back in Interactive Slides: **Connect your AI** › **Google Gemini**, paste it and press **Connect**. The app checks the key, suggests models, and **Test and save** finishes.

**Good to know about the free tier:** there's a daily cap, and a whole deck takes dozens of requests, so on a busy day you may have to wait. And on the free tier Google may use what you send to improve its products, so **don't paste students' names, grades or personal details.** Lesson material is fine.

Want the best decks? A Claude key, paid as you go. The dialog has a short guide for every provider.

### Step 3: Describe the lesson

On the home page, write what the lesson is. For example:

```text
10th grade physics, 45 minutes: why you float without effort in the Dead Sea.
Open with a cube floating in a 3D tank. Let students drag the cube's density
and the liquid's density and watch it float or sink, with arrows for weight
and buoyant force. End with a prediction question.
```

- **Add material**: attach a PDF, notes or a photo of the board, and the deck builds on them.
- **Deck language**: pick one of 19, or type any other language. Hebrew, Arabic and Persian decks are mirrored right to left.
- **Slides**: how many.

Then press **Let’s generate**. The plan is ready in about half a minute.

### Step 4: The plan, before anything is built

Before a single slide is built, you get a plan: a title and points for each slide, and which piece it will have (a simulation, a graph, a prediction question, a step diagram).

<figure style="margin:2.25rem 0;">
<img src="/blog/interactive-slides-app/03-outline.webp" alt="The outline screen of a Hebrew deck on Pascal’s principle: seven slides, each with a title, a short description and a widget type such as Simulation, Step diagram, Formula walkthrough and Predict, then reveal. At the top, a choice between this plan and an alternative route. On the right, a preview of the deck as it will look. At the bottom, Theme: Teach and a Build 7 slides button." width="1600" height="934" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">The plan, for a Hebrew deck. Edit titles, reorder slides, swap a widget and pick a theme. Captured in the app's practice mode, where the AI is simulated with the sample deck.</figcaption>
</figure>

This is the cheapest moment to change things:

- **Edit** titles and points.
- **Drag** slides into another order, add or delete them.
- **Swap a widget**: say, a graph instead of a simulation.
- **Pick the alternative route**: the AI also suggests a different approach to the same lesson, one click away.
- **Pick a theme.** The default, Teach, is the look of [teach.tom-cohen.com](https://teach.tom-cohen.com).

When the plan is right, press **Build**.

### Step 5: The build, and the checks

Slides build five at a time. Next to each one you see where it stands: queued, building, checking numbers, ready. You can open a finished slide while the rest build, and **Stop** cancels and keeps what's done.

<figure style="margin:2.25rem 0;">
<img src="/blog/interactive-slides-app/04-build.webp" alt="The build screen: Building slide 5 of 7 with a progress bar and a Stop button. In the list, slides 1 to 4 are Ready, slide 5 is Checking design and 6 and 7 are Building. On the right the slides appear one by one, and below is a Build checks log of passing checks, for example F1 100 N, d1 50 mm, d2 200 mm gives F2 1,600 N." width="1600" height="934" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">The build. At the bottom, the check log: every formula runs on values computed by hand. Also from practice mode.</figcaption>
</figure>

Every slide goes through two kinds of checks before you see it:

- **A number check.** Every formula runs on values computed by hand. If one fails, the AI fixes it and checks again. The log shows every check, with its inputs and outputs.
- **A design check.** The slide is rendered and checked for text overflowing the slide, text over text, and text that's too small or too faint.

### Step 6: Edit with AI

Click something on a slide and ask in the chat, for example: "let the density go up to 2000".

The change arrives as a **proposal**, not a done deal. The slide shows before and after (hold B to see the original), the card lists what changes and runs the checks again, and **Apply** commits it. Don't like it? Ctrl+Z (Cmd+Z on a Mac).

<figure style="margin:2.25rem 0;">
<img src="/blog/interactive-slides-app/05-editor.webp" alt="The editor with the Hebrew sample deck. In the middle, the slide lift a car with one hand: a bar chart of the push, the lift and the car's weight, three value cards and sliders for the force and the piston diameters. On the left, the Insert and Format tabs with pieces to add. On the right, the Assistant chat. At the top: Overview, a search box with Ctrl K, the language, the theme, Share and Present." width="1600" height="1000" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">The editor. Add pieces on the left, the slide in the middle, the AI chat on the right.</figcaption>
</figure>

A few things worth knowing:

- **This slide only**, above the chat, sets whether a request is about this slide or the whole deck.
- **The Values card** changes a simulation's ranges and start values without any AI.
- **Translate deck**, from the language button: translates the whole deck to another language as one proposal.

### Step 7: Edit by hand

You don't need AI to change a slide. Double-click text and type, like a document. Ctrl+B and Ctrl+I work, and a formula opens in a visual equation editor: `/` makes a fraction, `^` a power, and there are buttons for roots, π, Greek letters and units.

The **Insert** tab adds blocks (text, list, equation, table, image, video), free items anywhere on the slide (text box, shape, arrow, line), and interactive pieces (simulation, graph, question, step diagram, put-in-order). You can also paste or drop an image straight onto the slide. Every manual change is one step that Ctrl+Z undoes, and the AI sees it the next time you ask it for something.

### Step 8: Themes and keyboard shortcuts

There are **11 themes**: Paper, Chalkboard, Terminal, Blueprint, High contrast and more. Press the theme name in the top bar, and you see your own slide in each one before you choose.

<figure style="margin:2.25rem 0;">
<img src="/blog/interactive-slides-app/06-themes.webp" alt="The Choose a theme dialog: the same hydraulic press slide in 11 themes, Teach, Notebook, Paper, Midnight, Blueprint, Chalkboard, Lab, Playful, Terminal, Journal and High contrast, each with its colour palette, a short description and its fonts." width="1600" height="1160" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
</figure>

And for keyboard people:

| Shortcut | What it does |
|---|---|
| Ctrl+K (Cmd+K on a Mac) | A command bar for everything: an action, a slide, a design check |
| R | Remix: the slide in other layouts, as a proposal |
| G | Overview: the whole deck at a glance, in sections |
| ← → | Step back and forward within a slide |
| Ctrl+Z | Undo |

<figure style="margin:2.25rem auto;max-width:700px;">
<img src="/blog/interactive-slides-app/07-palette.webp" alt="The command bar: Type a command or a slide. Actions: Remix the layout with R, Overview with G, Ask AI, Present from this slide, Present from the start, Run design check on this slide and on the whole deck. Below, Go to slide with the list of slides in Hebrew." width="1400" height="1340" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
</figure>

### Step 9: Present, with your phone as the remote

**Present** opens full screen. B blanks the screen, and a number followed by Enter jumps to a slide.

**Presenter view** opens a window for you: a timer, the current slide with the steps still to come, the next slide, quick values for the simulation, and notes you can enlarge.

And my favourite part: **Phone remote**. Press it, a QR code appears, scan it with your phone's camera, and the phone becomes a remote: the next step, your notes for this slide, the next slide, a timer, and even buttons that move the simulation on the wall.

<figure style="margin:2.25rem 0;">
<img src="/blog/interactive-slides-app/09-remote.webp" alt="On the left, the Present with your phone dialog: a QR code (blurred here), the link interactiveslides.app/remote, a Copy link button, a short code (blurred), and a note that anyone who scans the code can control the slides, so it's better to pair from the presenter view. On the right, the phone screen: Remote, Pascal’s principle in Hebrew, paired with the projector, the current slide, Back and Next step buttons, quick values of 200, 300 and 400 mm, Say now with the note for the slide, and the next slide." width="1600" height="806" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">Pairing on the left, the phone on the right. The code is blurred here because it controls the deck.</figcaption>
</figure>

Anyone who scans the code can move the slides. If you pair from full screen, the code is on the projector in front of the whole class. So pair from the presenter view, which only you see.

### Step 10: Share and export

It's all in the **Share** menu:

<figure style="margin:2.25rem auto;max-width:640px;">
<img src="/blog/interactive-slides-app/08-share.webp" alt="The Share menu: Share link (hosted viewer), HTML you can edit to edit, present and save with no server, HTML for students that's view only and works offline, PDF of the last build step of each slide, Images as PNG or JPG, and PowerPoint as images." width="1380" height="760" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
</figure>

| What | What it's good for |
|---|---|
| **Share link** | A link for students. On a phone they swipe between slides and the sliders work, and they can add it to the home screen to watch offline. |
| **HTML you can edit** | The whole editor in one file. More in the next step. |
| **HTML for students** | One view-only file that works offline. |
| **PDF** | The last step of each slide, for students who learn from paper. |
| **Images** | PNG or JPG of each slide, or of each step. |
| **PowerPoint** | Each slide as a picture, with your notes. Simulations become still images and the text isn't editable. |

### Step 11: Keep a copy

**Important:** decks are saved in your browser, not on a server. Cleared your browser data or moved to another computer? They aren't there. So after every deck that matters, **Share** › **HTML you can edit**.

That file is special: it carries the whole editor. The deck, its images, its change history and the code that edits them, all in one HTML file. Double-click it and it opens in the browser with no server and no internet, and you keep editing and presenting. **Save** (or Ctrl+S) writes the deck back into the same file: Chrome and Edge save it in place, and Safari and Firefox download an updated copy. And if you closed without saving, the changes are waiting in the browser the next time you open the file.

The AI chat, exports, share links and the phone remote stay on the site. Want them again? Upload the file back, as in the last step below.

---

## Way 2: the Skills, in your own AI agent

Prefer working in your own agent, on your own subscription? The Skills are the instructions the dashboard uses: how to plan a lesson, how to write a clear slide, how to build a simulation with checked numbers, 3D, right-to-left languages, and more. 19 Skills, with the slide engine, for free.

### Step 1: Download and install

Download them from the **Prefer your own AI agent?** card on the home page, or directly: [interactive-slides-skills.zip](https://interactiveslides.app/interactive-slides-skills.zip).

The simplest way is to let your agent install them. In Claude Code:

```text
Download https://interactiveslides.app/interactive-slides-skills.zip and unzip it.
Copy every folder inside interactive-slides-skills/ into ~/.claude/skills/.
Then run npm install in ~/.claude/skills/interactive-slides/engine.
Tell me when it's done and list the skills you installed.
```

By hand, following the README in the download:

- **Claude Code**: copy every folder into `~/.claude/skills/` (all your projects) or `.claude/skills/` in one project.
- **Codex and other agents**: `~/.agents/skills/`, or the folder your agent reads skills from.
- Install the engine once: `cd ~/.claude/skills/interactive-slides/engine && npm install` (Node 22 or newer).
- PDF and PowerPoint need Google Chrome on the computer.

### Step 2: Ask for a deck

In a normal conversation:

```text
Use the interactive-slides skill. Make an interactive deck on Archimedes'
principle for 10th grade: a 3D tank where students drag the cube's density
and the liquid's density and watch it float or sink.
```

The agent works like the dashboard: first it asks a few questions (class, language, how many slides, whether you want a PDF), then it writes a plan and **stops** for you to approve it, and only then builds, checks the numbers, screenshots every slide and fixes what it finds.

At the end you get:

| File | What to do with it |
|---|---|
| `deck.html` | Present. Works offline, on a phone too. |
| `deck.editable.html` | Double-click to edit by hand, no server. And it's the file you upload to the dashboard. |
| `deck.pptx` | PowerPoint: a picture per slide, with notes. |
| `deck.json` | The deck itself. Keep working on it with your agent. |

You can try the Skills in a web chat too, but it's less reliable: they need to run code, install the engine and sometimes Chrome, and not every chat can. They work best in an agent that runs on your computer.

---

## And from there, back to the dashboard

This is the part that ties it together: wherever you made the deck, you can keep going in the dashboard.

Open **My decks**, press **Open file** (or drop the file on the page), and pick:

- `deck.editable.html` from the Skills, or an **HTML you can edit** file from the dashboard: the deck comes back with its history and images.
- `deck.html` or `deck.json` from the Skills: each opens as a new deck.

From there, carry on as usual: edit with AI in the chat, change the theme, present with your phone and share a link. You're not locked into either way.

## How it's free, with no sign-up

Briefly, because it's the part I'm proudest of:

- **The AI runs in your browser.** Your key is stored encrypted in your browser, and requests go straight to the provider you chose, not through me. That's why it costs me nothing, and you no subscription.
- **Your decks stay with you.** In the browser, not on a server. That's why there's no account, and why keeping a copy matters.
- **Slide code runs in a sandbox.** The AI writes real code, so every slide runs in an isolated frame on a separate domain, and can't touch your key or the rest of the site.
- **The file that edits itself.** The editable HTML carries the whole editor inside it, so it works without a server.

## When something doesn't work

| You see | Do this |
|---|---|
| Quota exceeded, or the Gemini limit is reached | Today's free requests are used up. Wait until tomorrow, connect a second AI, or turn on billing in AI Studio. |
| "We are sorry, but you do not have access to Google AI Studio" | A school account the admin has blocked. Use a personal Google account. |
| Your decks are gone | They live in the browser: another browser, a private window or cleared data won't see them. Open the HTML file you saved through My decks › Open file. |
| "no Interactive Slides deck was found in this file" | The file wasn't made with Interactive Slides. Upload `deck.editable.html`, `deck.html` or `deck.json`. |
| The agent says "Install the engine first" | Run the command it shows: `npm install` in the `engine` folder. |
| No PDF or PowerPoint from the Skills | Google Chrome is missing. Install it, or upload `deck.editable.html` to the dashboard and export from there. |
| Save in the file downloads a copy instead of saving | Safari and Firefox don't let a page write to a file. Chrome and Edge save in place. |

## Worth remembering

- **The interface is in English**, and decks can be in any language.
- **Keep a copy** of every deck that matters: Share › HTML you can edit.
- **On Gemini's free tier**, no students' personal details.
- **PowerPoint is pictures**: to edit, use the editable file or the dashboard.
- **Check the deck before class.** The numbers are checked in code, but you're the teacher: go over the examples, the wording, and what you want the class to understand.

Try it at [InteractiveSlides.app](https://interactiveslides.app), and show me what you make.
