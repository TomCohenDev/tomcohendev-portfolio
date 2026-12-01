---
title: "A Small-Business Lead System with Claude — From Search to Dashboard"
description: "The companion guide to my exterminator demo. Copy the prompts for lead research, a daily task, Google Sheets and a dashboard, and check each stage as you go."
slug: lead-madbir-en
lang: en
translation: lead-madbir
layout: ../../layouts/ArticleLayout.astro
author: Tom Cohen
researchedThrough: "2026-12-01"
tags: ["Automation", "AI", "Guide"]
---

After my earlier lead-system video, I received plenty of questions about setting it up. In this video, I follow one example from the search to the dashboard. Here are the steps and prompts, including the basics so you can start here.

The example is a pest-control business looking for newly opened restaurants around Tel Aviv. Replace the service, customer type and area in the prompts to adapt it to your own business.

<figure style="margin:2.25rem auto;max-width:380px;">
<video src="/blog/lead-madbir/reel.mp4" poster="/blog/lead-madbir/reel.webp" width="540" height="960" controls playsinline preload="metadata" aria-label="Hebrew video demonstrating a lead system from Claude research to Google Sheets and a dashboard" style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;"></video>
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">The exterminator's website is real. The interfaces are recreated, and the example restaurants and data are fictional. This is an animated demonstration. I have yet to verify the dashboard's live connection to the sheet.</figcaption>
</figure>

## What you are building

A list of potential customers, each with a source you can check, a relevance score and a draft message. Start with results inside Claude, schedule the research, then save the list in Google Sheets and display it in a dashboard.

You need a paid Claude account for scheduled tasks and a Google account for the sheet. Anthropic documents scheduling on its paid plans. [Scheduled task documentation](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork)

## 1. Pick the customer and the signal

In the video, I open [Amir's pest-control website](https://amiramadbir.co.il). It lists regular treatment for restaurants and other businesses in central Israel. I used it as an example of a business this approach could suit.

A recent restaurant opening is a reason to investigate. It does not establish that the restaurant wants a supplier or has yet to hire one.

Other examples include an office moving premises that may need cleaning, or a new business that may need a website.

## 2. Run the search once

Start a Cowork task, or a conversation in the new Claude experience, and paste this prompt.

```text
I provide regular pest-control services for restaurants and cafés
in Tel Aviv, Ramat Gan and Givatayim.

Find up to 10 restaurants, cafés and bakeries in this area
that opened in the last 60 days or are about to open.

For each, return the name, city, website or Google Maps link,
public business phone if available, opening date,
and a source link supporting the opening.

Give each a relevance score from 1 to 10 and explain the evidence.
The score is an estimate and does not mean the business requested help.

For scores of 7 or more, draft a short Hebrew message
introducing my service and asking whether they want details.

Use only information you find. Leave missing details blank.
Return fewer than 10 if you cannot find enough matching businesses.
List the results here, highest score first.
Do not contact anyone.
```

Open two or three sources. Check that the business exists, the opening is recent and the phone belongs to the business. Refine the prompt if the results are too broad.

## 3. Schedule the research

Once the results are useful, ask Claude to run the search every morning at 8 AM, using the Asia/Jerusalem time zone. Review the instructions and schedule before confirming.

In Cowork, use Scheduled, then New task. In the new Claude experience, describe the schedule in a conversation and confirm the proposed task. A connector that requires approval for each action can interrupt an unattended run. [Creating and managing scheduled tasks](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork)

At this stage, the results can stay inside Claude, as they do in the first part of the video.

## 4. Save the list in Google Sheets

Create a Google spreadsheet named Leads. Paste these headers into A1. If they land in one cell, split the text into columns using the comma separator.

```text
Name,City,Phone,Score,Why,Opened,Source,Website,Message,Status,Found on
```

Connect your Google account to Claude and enable the Google Sheets connector. Google Drive is a separate connector for finding and managing files. Paste the sheet's link and ask Claude to add a test row. Check the actual spreadsheet. [Google Workspace connector setup](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors)

Once writing works, add this to the daily task's instructions.

```text
My Leads spreadsheet is here: [paste the sheet URL].

Before searching, read the existing rows.
Skip businesses already listed by phone, website, or name and city.

Append only new businesses at the bottom, using the existing headers.
Set Status to New and Found on to the run date.
Do not delete or overwrite existing rows.
Report any read or write failure explicitly.
Do not send messages.
```

Run it manually and check the new rows. Run it again and check that the same businesses were not added twice.

## 5. Ask for the dashboard

An artifact is a small interface Claude creates beside the conversation. Ask for one with this prompt.

```text
Build a mobile-friendly, right-to-left Hebrew dashboard artifact
for this Google spreadsheet: [paste the sheet URL].

Use the Google Sheets connector to read the data.
Show leads found today, leads scoring 7 or more,
and counts grouped by Status.

For each lead, show its name, score, explanation,
source link and draft message.
Add a Copy button and an Open WhatsApp button,
only when a valid business phone is available.
The user will send the message manually.

Include a Refresh button and the last successful read time.
Show connection errors or missing permissions clearly.
Use the sheet's data only.
If no suitable read tool is available, explain what is missing.
```

Anthropic supports artifacts using connected apps after you approve their tools. What works depends on your account's connectors and permissions. [Artifacts and connected apps](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)

Change a score in the sheet and refresh the dashboard. Check that both the score and update time change. Then open it on your phone with an account that has access and repeat the check. A person opening a shared artifact may need to connect their own account.

## The morning routine

Review the new leads, open their sources and read the draft messages. Decide whom to approach and through which channel, adjust the wording, and send it yourself. Update Status to Sent or Replied.

Start with the search. Add scheduling, the sheet and the dashboard once the list is worth coming back to.

For more detail on the spreadsheet and adapting the system, see [the original lead-system guide](/blog/lead-machine-en).
