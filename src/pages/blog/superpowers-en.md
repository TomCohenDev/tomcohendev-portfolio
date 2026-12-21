---
title: "How to Get Superpowers: The Full Guide to the Setup Where I Build Any App I Need"
description: "Cloud servers, T3 Code and kitshn: how I connected my PC, MacBook, servers and phone into one setup where AI agents build me any tool I need, on a Claude or ChatGPT subscription. Step by step, with alternatives for every part."
slug: superpowers-en
lang: en
translation: superpowers
layout: ../../layouts/ArticleLayout.astro
author: Tom Cohen
researchedThrough: "2026-12-21"
tags: ["AI", "Developer tools", "English"]
---

I stopped looking for apps that fit me. When I need something, I build it. A lead machine, a workout coach, a video editor, a personal morning newspaper: AI agents built all of them for me, and they run on the Claude subscription I already have.

This is the guide I promised in the video. It covers how the setup is built, how to put it together step by step, and what you can use instead of each part if you don't want my exact tools.

<figure style="margin:2.25rem auto;max-width:380px;">
<video src="/blog/superpowers/reel.mp4" poster="/blog/superpowers/reel.webp" width="540" height="960" controls playsinline preload="metadata" aria-label="How to get superpowers: Tom's setup (Hebrew video)" style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;"></video>
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">The video is in Hebrew. The screens in it are redrawn from the real tools, with sample data.</figcaption>
</figure>

## Before you start: this isn't for everyone

I'll say it the way I said it in the video: this is a setup for advanced users, and the learning curve is steep. You should be comfortable with:

- **A terminal and SSH.** We'll connect to a server, install things and read logs.
- **Git and GitHub.** Every project is a repo, and the agents work in branches.
- **Basic networking.** Domains, DNS, and why a server doesn't need a port open to the world.
- **Reading what the agent did.** The agent writes the code. You decide what ships.

The install itself is the easy part. The time goes into getting it right: permissions that hold, secrets that don't leak, and Skills that teach the agent to work the way you want. But once everything works, you can build almost any tool you can think of.

## What I built with it

- **A lead machine.** Every morning it finds new businesses, scores them and drafts a message for me to send. I wrote [a full guide](/blog/lead-machine), and another on [a version for a pest-control business](/blog/lead-madbir).
- **A workout coach.** It remembers all my workouts, builds me a daily plan, and logs what I eat, from a photo too. The code is open: [workout-coach on GitHub](https://github.com/TomCohenDev/workout-coach).
- **nykma, my video editor.** It also edited the video above. [The nykma guide](/blog/nykma-guide).
- **A personal morning newspaper.** A scheduled task on one of my servers reads the sources I picked every morning, writes an issue in Hebrew about what interests me, and publishes it at [tomcohen.dev/news](/news).
- **Next up:** a site with an agent that tracks my grocery shopping. I haven't built it yet, but this setup is for exactly that kind of idea.

## How the setup is built

I have five machines: a PC at home, a MacBook, two cloud servers (VPSs) and a phone. Each has a job:

- **The servers** are always on. They run the agents while I'm away from my desk, the scheduled tasks (like the newspaper), and some of the apps.
- **The PC and the MacBook** are where I work at a desk, and two more machines the agents can work on.
- **The phone** is a remote. From it I start a conversation with an agent, approve a step, or check what finished.

Three tools connect it all:

1. **A coding agent** (Claude Code or Codex) on every machine, signed in to my subscription. It writes the code and runs the commands.
2. **[T3 Code](https://github.com/pingdotgg/t3code)**, one app for all the agents. It runs the agents on the machine and shows every conversation on desktop, in the browser and on the phone. I call it a harness of harnesses: Claude Code, Codex and other agents in one place.
3. **[kitshn](https://kitshn.com)**, one map where I decide who can reach which machine, and through which I deploy apps to private addresses. I wrote [a separate post](/blog/t3-kitshn-en) about it and T3 Code.

A normal day looks like this: I'm at a café and remember a feature I want. I take out my phone, open the conversations already running on my machines, and ask. The agent works on the server, with access to the project, the tests and the deploy pipeline, and I approve from the phone.

## Step 1: a cloud server

Any Linux server you rent will do. It costs a monthly rent that depends on the provider and the size. What matters:

- **Memory.** Claude Code [needs at least 4 GB of RAM](https://code.claude.com/docs/en/setup#system-requirements), and you want headroom if you'll run apps on it too.
- **A supported OS.** Per the same page: Ubuntu 20.04+, Debian 10+, or Alpine 3.19+.
- **A regular user, not root.** The agents run with this user's permissions, so give it only what it needs.

```bash
# on the server, as root
adduser tom
usermod -aG sudo tom   # only if the agent really needs sudo
```

Log in with an SSH key, not a password. If you use kitshn or Tailscale, you don't need any port open to the world except SSH, and later you can close that one too.

## Step 2: a coding agent on your subscription

You don't need an API account: the agents run on the subscription you already have.

**Claude Code** works with [a Pro, Max or Ultra subscription](https://code.claude.com/docs/en/authentication). On the server:

```bash
curl -fsSL https://claude.ai/install.sh | bash
claude auth login
```

The server has no browser. When the link appears, press `c` to copy it, open it in a browser on your computer, and if a code appears, paste it back into the terminal. [Full instructions](https://code.claude.com/docs/en/authentication).

**Codex** works with a ChatGPT subscription: [Plus, Pro, Business, Edu or Enterprise](https://github.com/openai/codex#using-codex-with-your-chatgpt-plan). To install:

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
codex login --device-auth
```

Device-code login is meant for exactly this, a server with no browser. It's still in beta, and you have to turn it on first in your ChatGPT security settings. [OpenAI's explanation](https://developers.openai.com/codex/auth).

I run most of my work on Claude. All my agents, and every project that needs AI, run on that subscription.

## Step 3: T3 Code on every machine

T3 Code doesn't resell tokens. It [drives the agents you're already signed in to](https://github.com/pingdotgg/t3code#what-you-get) on the machine and gives them one interface.

**On the server** (no screen), install the `t3` command and run it as a background service:

```bash
curl -fsSL https://t3.codes/install.sh | sh
t3 up
```

`t3 up` sets up access from your other devices through T3 Connect and prints a sign-in link. [The service keeps running](https://github.com/pingdotgg/t3code/blob/main/docs/user/background-service.md) after you close the terminal. `t3 status` shows how other devices reach it.

**On the PC and MacBook**, install [the desktop app](https://t3.codes/download) and sign in to the same T3 Connect account. Every machine on the account shows up on its own.

**On the phone**, get the app from the [App Store](https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824) or [Google Play](https://play.google.com/store/apps/details?id=com.t3tools.t3code) and sign in to the same account.

A few things to know (as of December 2026, and it changes fast):

- **A machine limit.** A free T3 Connect account links [up to three host machines](https://github.com/pingdotgg/t3code/blob/main/docs/user/remote-access.md#more-machines-with-t3-chat). Phones and browsers don't count.
- **You can skip T3 Connect.** The same page covers connecting over your local network, over Tailscale, or over SSH from the desktop app.
- **Approve new devices.** Turn on the option in Settings → Sharing & access that requires approval for every new device.

At this point you already have an agent on an always-on server that you can manage from your phone. For a lot of people, that's enough.

## Step 4: kitshn, the map that connects everything

So far each machine stands alone. kitshn adds three things:

- **Access between machines.** An agent on my PC can hand a task to an agent on a server, or run a command there, only if I gave it that permission on the map.
- **Deploying apps.** An app goes from its repo to its own address, on Cloudflare or on one of my machines.
- **Secrets in one place.** API keys don't sit in files on disk.

On the map, every resource is a **Card** in a **Room**. A **Wire** gives a **Member** access to a Card or Room, and it says what's allowed, until when, and whether it needs approval. [The full explanation](https://github.com/Yarden-zamir/kitshn#understand-access).

### Install the map

kitshn runs on your Cloudflare account. According to [the install page](https://kitshn.com/install/), you need:

- A Cloudflare account you manage, with a Zero Trust team (there's a free plan).
- A security key or a passkey manager.
- An account API token. Paste it only at the installer's hidden prompt, never in a chat.

Then run the installer from that page. You can start with a free workers.dev address or bring your own domain. The page also has a prompt you paste into your agent, which walks you through the setup.

kitshn itself is open source ([MIT license](https://github.com/Yarden-zamir/kitshn/blob/main/LICENSE)). Some features, like file storage on R2, [ask you to enable billing on Cloudflare](https://github.com/Yarden-zamir/kitshn/blob/main/docs/user/infrastructure.md).

**Signing in with Google.** By default the installer turns on email-code and passkey sign-in. For me, every private app and invitation signs in with Google only: I added [Google as an identity provider in Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/google/) and removed the email code. That's my choice, not a requirement.

### Join your machines

On the map: **Machines → Add machine**. Give it a name and you get a command to run on the machine. [Per the docs](https://github.com/Yarden-zamir/kitshn/blob/main/docs/user/machines.md):

- **The code works once.** It's valid for an hour. Keep it out of chats and your shell history.
- **No open port.** The machine opens an outbound tunnel to Cloudflare, so it needs no inbound port.
- **Check it.** Run `kitshn status` on the machine, then wait for Agent connected on the map.

### Connect T3 Code to kitshn

Stock T3 Code doesn't know about kitshn. The connection between them (a T3 card on the map, handing tasks between machines, permissions set on the map) lives in a fork of T3 Code. [My fork is public](https://github.com/TomCohenDev/t3code), with one install command per OS and a list of everything it adds. The fork and the map need versions that match, so check its docs before you install.

Once the T3 server and kitshn run on the same machine under the same user, a `T3 on <machine>` card shows up on the map. To let one machine work on another, give the first machine a Wire to the second machine's T3 card. Start with read-only.

### Deploy an app

Each app gets a `kitshn.recipe.ts` file at the repo root. For a static site, for example:

```ts
import { defineApp, site } from "kitshn";

export default defineApp(site({ build: "npm ci && npm run build", output: "dist", hostname: true }));
```

There are recipes for Docker Compose on a machine, for a process without Docker, and for a Cloudflare Worker too. The first deploy of a repo waits for your approval, and after that every push to main deploys a new version through GitHub Actions. [The deploy guide](https://github.com/Yarden-zamir/kitshn/blob/main/docs/user/deploy-app.md).

**Don't publish by accident.** A new app stays private as long as no Wire gives `everyone` access, but a Wire that already sits on the Room applies to it too. Check the Room before the first deploy.

### Secrets

```bash
printf %s "$OPENROUTER_KEY" | kitshn vault set personal OPENROUTER_KEY
kitshn vault run personal -- npm run dev
```

`vault set` reads the value from stdin only, so it never shows up in your history. `vault run` injects the keys into the command's environment and masks them in logs. [The details](https://github.com/Yarden-zamir/kitshn/blob/main/docs/user/local-cli.md).

kitshn is a young project that changes fast. The commands here are correct as of December 2026. If something doesn't match, the docs in the repo win.

## Alternatives for every part

You don't need my tools. Here are the parts, and what you can use instead of each one:

| You need | I use | Alternative |
|---|---|---|
| **A network between the machines** | kitshn | [Tailscale](https://tailscale.com/kb/1151/what-is-tailscale), a private network you install with one command. Or [WireGuard](https://www.wireguard.com/) if you want to run it yourself. |
| **Private addresses with a login** | kitshn, on Cloudflare Access | [Cloudflare Tunnel](https://developers.cloudflare.com/tunnel/) together with [Access](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/), with Google as the identity provider. |
| **Deploying apps to your own server** | kitshn | [Coolify](https://coolify.io/docs/) or [Dokploy](https://docs.dokploy.com/docs/core), open-source platforms that deploy from Git on your server. |
| **Managing agents remotely** | T3 Code | The simplest: SSH and [tmux](https://github.com/tmux/tmux/wiki). Run the agent inside tmux, detach, and come back to it from anywhere, including an SSH app on your phone. |
| **An agent from your phone, without a server** | T3 Code | [Claude Code's Remote Control](https://code.claude.com/docs/en/remote-control) continues a session running on your machine from your phone. [Claude Code cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web) and [Codex in the cloud](https://chatgpt.com/codex) run on the vendor's infrastructure. |

If I were starting from scratch today, I'd do it in stages. First one server with Claude Code and tmux, or Remote Control. Then T3 Code, once there's more than one conversation to manage. And kitshn last, once there are several machines and apps that need an address.

## On security, briefly

An agent on a server can do anything its user can. A few rules I keep:

- **A dedicated user.** No root, and no sudo if you can avoid it.
- **Secrets in one place** (a vault or another secrets manager), not in `.env` files the agent can read and copy.
- **Narrow permissions between machines.** Read-only until there's a reason to give more.
- **Approval for anything that goes outside.** Publishing, a public deploy, a payment: the agent asks, and I approve.

## What now

When I need a new tool, I don't go looking for an app anymore. I tell an agent what I want. Most of the tools I use I built for myself, and some for friends and family too.

If you get stuck on one of the steps, or you build something with this setup, write to me. I want to see it.
