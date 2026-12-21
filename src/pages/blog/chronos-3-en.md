---
title: "Chronos-3: Amazon's Forecasting Model You Can Leave a Note For"
description: "Amazon released Chronos-3, an open forecasting model you can tell in plain words what's coming, like a holiday or a street festival. An explainer for business owners, and a setup guide with tested code for whoever installs it."
slug: chronos-3-en
lang: en
translation: chronos-3
layout: ../../layouts/ArticleLayout.astro
author: Tom Cohen
researchedThrough: "2026-12-07"
tags: ["AI", "Small business", "English"]
design: binder
---

On December 4, 2026, Amazon released Chronos-3, a forecasting model you can tell in words what's going to happen: next Monday is a holiday, there's a street festival on Thursday, the new branch moves to full opening hours on Saturday. Part one of this post is for business owners, and part two is for whoever will set it up, you or a friend who codes.

<figure style="margin:2.25rem auto;max-width:380px;">
<video src="/blog/chronos-3/chronos-3.mp4" poster="/blog/chronos-3/poster.webp" width="540" height="960" controls playsinline preload="metadata" aria-label="The Chronos-3 video (Hebrew): Tom explains how to leave a forecast a note, with a holiday at a power company and a festival near a bakery, in drawn illustrations." style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;"></video>
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">The video is in Hebrew. The charts, notes and code in it are redrawn for illustration, and the power company's and the bakery's numbers are made up.</figcaption>
</figure>

> [!TIP] In short
> Chronos-3 is open and free, under the Apache 2.0 license, which also allows commercial use. You write what's going to happen, a language model translates it into sentences the forecasting model can read, and the forecast changes to match. On the benchmark Amazon built, text cut forecast error by about 30% on average.

## Part one: for the business owner

The next four sections need no coding.

## Why a forecast misses the holiday

A forecasting model takes numbers from the past, such as how much you sold each day, and estimates the numbers for the days ahead. It sees that Fridays sell more and August is quiet, and carries those patterns forward. Chronos-3 was trained in advance, so you can give it your numbers and get a forecast without training it. According to Amazon, the models in the Chronos family have been downloaded more than 1.3 billion times from Hugging Face.

But if next Monday is a holiday, the model doesn't know. It only sees numbers, so it forecasts another ordinary Monday. Until now the fix was to add a column to the table, 1 on holidays and 0 on other days, and someone had to build it by hand. Some things are hard to turn into a column at all, because they happen once and exist only in words: a note from a supplier, a decision by the city, a message in the street's WhatsApp group.

## Leaving the forecast a note

With Chronos-3 you can attach plain text to a forecast. Amazon's first example is hourly electricity load in Austria before Easter Monday, April 22, 2019 (public ENTSO-E data). Without text, Chronos-3 forecast an ordinary Monday. Given a note that Monday is Easter Monday, plus how far load fell on the last two Easter Mondays, it forecast the dip, and its error fell by 53%.

Their other two examples are simulated scenarios: a new supermarket moving from a soft opening to full trading on Saturday (error down 79%), and cloud traffic moving from an old deployment to a new one over 24 hours (92%). These are single examples Amazon chose to show, and two of them are simulated.

> [!TIP] The note doesn't replace the numbers
> The forecast still rests on the business's history. The note tells it what will change, when, and roughly by how much.

## Example: a bakery and a street festival

I made this example up for illustration, and it has no measured result. It's close to Amazon's supermarket example, and the instructions Amazon wrote for the translator list a promotion or an event as things that move sales for a few days.

Say you run a bakery, and the till has your sales for every day. Next Thursday and Friday there's a festival on your street, and last time it was your busiest weekend. An ordinary forecast predicts a normal week, because nothing in the last few weeks hints at a festival, and the croissants run out mid-morning.

With Chronos-3 you write a note, in English and with full dates:

```text
Street festival on our street on Thursday 17 and Friday 18 December 2026. Last time it was our busiest weekend.
```

And the forecast rises on Thursday and Friday:

<figure style="margin:2.25rem auto;max-width:720px;">
<div style="border:1px solid rgba(224,208,193,.13);border-radius:18px;overflow:hidden;background:#171a19;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" class="c3b" role="img" aria-labelledby="c3b-en-t c3b-en-d" style="display:block;width:100%;height:auto"><title id="c3b-en-t">The bakery in festival week: a forecast without and with a note</title><desc id="c3b-en-d">An illustration with made-up numbers. Two weeks of daily sales as a cream line, with a regular Friday peak. After a 'today' line, two forecasts for next week: a dashed grey line that repeats an ordinary week, and a lilac line that rises on Thursday and Friday, the days marked by a pink 'festival' band. In the corner, a pink note: Street festival on our street, Thu + Fri.</desc><defs><pattern id="c3b-en-h" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><line x1="0" y1="0" x2="0" y2="12" stroke="#f49ac1" stroke-width="4" stroke-opacity=".5"/></pattern></defs><style>.c3b .f{font-family:"Fredoka","Nunito",system-ui,sans-serif;font-weight:600}.c3b .h{font-family:"Excalifont","Playpen Sans Hebrew",cursive}</style><rect x="517.2" y="92" width="54.6" height="230" rx="8" fill="url(#c3b-en-h)" stroke="#f49ac1" stroke-width="2.5"/><text x="544.5" y="82" text-anchor="middle" class="f" font-size="21" fill="#f49ac1">festival</text><path d="M30 324 Q330 327 626 322" fill="none" stroke="#e0d0c1" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/><path d="M430.1 104 V322" stroke="#e0d0c1" stroke-opacity=".5" stroke-width="2" stroke-dasharray="7 8"/><text x="430.1" y="94" text-anchor="middle" class="f" font-size="17" fill="#e0d0c1" fill-opacity=".75">today</text><text x="229.9" y="345" text-anchor="middle" class="f" font-size="17" fill="#b9bbbe">last two weeks</text><text x="444.4" y="345" text-anchor="middle" class="f" font-size="15" fill="#b9bbbe">M</text><text x="473.0" y="345" text-anchor="middle" class="f" font-size="15" fill="#b9bbbe">T</text><text x="501.6" y="345" text-anchor="middle" class="f" font-size="15" fill="#b9bbbe">W</text><text x="530.2" y="345" text-anchor="middle" class="f" font-size="15" fill="#f49ac1">T</text><text x="558.8" y="345" text-anchor="middle" class="f" font-size="15" fill="#f49ac1">F</text><text x="587.4" y="345" text-anchor="middle" class="f" font-size="15" fill="#b9bbbe">S</text><text x="616.0" y="345" text-anchor="middle" class="f" font-size="15" fill="#b9bbbe">S</text><path d="M44.0 228.4C48.8 230.2 63.1 239.6 72.6 239.4C82.1 239.1 91.7 230.3 101.2 227.1C110.7 223.9 120.3 229.3 129.8 220.2C139.3 211.0 148.9 164.6 158.4 172.4C167.9 180.2 177.5 256.0 187.0 266.8C196.5 277.6 206.1 242.2 215.6 237.0C225.1 231.8 234.7 236.8 244.2 235.6C253.7 234.4 263.3 230.6 272.8 229.8C282.3 229.0 291.9 233.2 301.4 230.9C310.9 228.6 320.5 223.1 330.0 215.9C339.5 208.8 349.1 181.1 358.6 188.1C368.1 195.0 377.7 249.1 387.2 257.8C396.7 266.5 411.0 243.2 415.8 240.3" fill="none" stroke="#e0d0c1" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M415.8 240.3C420.6 238.9 434.9 232.9 444.4 232.0C453.9 231.1 463.5 235.5 473.0 235.0C482.5 234.5 492.1 232.0 501.6 229.0C511.1 226.0 520.7 225.2 530.2 217.0C539.7 208.8 549.3 172.0 558.8 179.5C568.3 187.0 577.9 252.0 587.4 262.0C596.9 272.0 611.2 243.2 616.0 239.5" fill="none" stroke="#8a8d8b" stroke-width="4" stroke-dasharray="10 9" stroke-linecap="round"/><path d="M415.8 240.3C420.6 238.9 434.9 232.9 444.4 232.0C453.9 231.1 463.5 235.5 473.0 235.0C482.5 234.5 492.1 242.5 501.6 229.0C511.1 215.5 520.7 176.5 530.2 154.0C539.7 131.5 549.3 76.0 558.8 94.0C568.3 112.0 577.9 237.8 587.4 262.0C596.9 286.2 611.2 243.2 616.0 239.5" fill="none" stroke="#bf95f9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 386 H80" stroke="#8a8d8b" stroke-width="4" stroke-dasharray="10 9" stroke-linecap="round"/><text x="92" y="392" class="f" font-size="18" fill="#b9bbbe">without a note</text><path d="M250 386 H290" stroke="#bf95f9" stroke-width="5" stroke-linecap="round"/><text x="302" y="392" class="f" font-size="18" fill="#bf95f9">with the note</text><g transform="rotate(-4 150 50)"><rect x="34" y="16" width="250" height="70" rx="6" fill="#2a1f2b" stroke="#f49ac1" stroke-width="2.5"/><rect x="128" y="8" width="64" height="16" rx="3" fill="#e0d0c1" fill-opacity=".35"/><text x="48" y="45" class="h" font-size="19" fill="#f4ece4" direction="ltr">Street festival on our</text><text x="48" y="71" class="h" font-size="19" fill="#f4ece4" direction="ltr">street, Thu + Fri</text></g><path d="M292 46 Q477 30 511 70" fill="none" stroke="#bf95f9" stroke-width="3" stroke-linecap="round"/><path d="M511 70 l-14 -6 M511 70 l2 -15" stroke="#bf95f9" stroke-width="3" stroke-linecap="round"/></svg></div>
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">An illustration with made-up numbers, not model output. It shows the shape of what the note changes: the same week, with the two festival days higher.</figcaption>
</figure>

"Our busiest weekend" is a hint, not a number, so the translator estimates the size from the history. If you have a number, write it: "Last time we sold about 60% more than a normal Thursday and Friday."

## What you do with the forecast

In a bakery it changes three decisions: how much dough to make each day, how many people to put on shift (better known when you write the rota than on the morning), and what to order from suppliers before the festival starts.

Chronos-3 gives each day a range: a middle forecast, plus values such as "there's a 10% chance you sell less than this" and "a 10% chance you sell more". If running out costs you more than leftover bread, plan the festival days by the top of the range.

It can also forecast the total of a whole week, or its peak, directly. You can't just add up daily forecasts: a product that sells about once a week, on an unpredictable day, gets a forecast of zero every day, even though the most likely weekly total is one. On Amazon's benchmarks, forecasting the total directly cut error by up to 30%. For now this only works without a note.

> [!TIP] How to write a good note
> Full dates, not "next week". What happened last time, and if you have a number, the number. Your city or country, so the translator knows which holidays apply to you. And only things you know will happen: according to the translator's instructions, a wrong statement makes the forecast worse than no statement at all.

## What you need to start

- Someone who can run Python. It's a library, not an app, and the code is in part two. If you don't code, send that part to a friend.
- Daily sales from the till in a CSV file: a date and an amount (or count) per day.
- A computer. The small version, tiny, runs on an ordinary processor. For base and large, Amazon says you need a graphics card (GPU).
- Translation for the note. The built-in way goes through Bedrock, Amazon's cloud service, and costs about 2.7 cents per forecast with Claude Opus 5.5, per Amazon. The other way is to write the sentence yourself, which costs nothing.

You don't need to train a model, build a holiday column or pay for a subscription. The model itself is free.

## Part two: for whoever sets it up

From here on, this is for the technical friend: what Chronos-3 receives, code from a CSV file to a forecast with a note, the three ways to translate, then the limits, privacy and what Amazon measured.

## What the model really reads

Chronos-3 doesn't read your note. The instructions Amazon wrote for the translator, `prompts/v1/system.md` in the repository, open like this: "You translate real-world text about a forecasting task into the fixed sentence forms a forecasting model was trained on. The model understands only these forms."

The reason is training. There aren't enough time series with descriptions in words, so Amazon generated synthetic ones, injected events such as spikes and level shifts into them, and described each event in a sentence from a template. The sentence is written from the event, so it's true by construction. The templates form a "restricted vocabulary", and the model understands only that. Here's a real sentence from Amazon's notebook, about cloud traffic coming back after an incident:

```plaintext
a temporary negative level shift, occurring at 1152 steps before the forecast window, returning to the previous baseline 144 steps into the forecast window, coming back steadily over 36 steps, with a height about 0.37 of the context range.
```

The data there is recorded every 5 minutes, so 144 steps are 12 hours. The note didn't say how deep the drop was, so the translator estimated it from the history.

- There are 11 statement types: `spike`, `jump`, `level_shift`, `mean_trend`, `volatility_regime`, `volatility_burst`, `periodic_volatility`, `seasonality`, `amplitude_trend`, `censor` (a ceiling or floor) and `waypoint` (a level the series will reach). Whatever doesn't fit one of them never reaches the model.
- Positions are in steps, "N steps into the forecast window", and step 0 is the first forecast step. With daily data, a step is a day.
- Heights are a fraction of the history's range, a percentage of the recent level, or a number in the series' own units.
- The translator adds its own knowledge: it fills in the date of a holiday you named, assumes the usual direction of an event when you didn't give one, and adds public holidays that fall in the forecast window in the series' region. When the region isn't clear, it adds nothing.

After translation, a small model called Qwen3-Embedding-0.6B turns the statements into numbers on your computer (it downloads on first use), and Chronos-3 reads them together with your data and marks the steps they refer to.

## The code, step by step

The code is built from Amazon's README and notebook, adapted to a sales file. We tested the free path (steps 1 to 4, 6 and 7) on my own computer, with made-up sales and chronos-3-tiny on the CPU, and it worked. We didn't run step 5, translating through Bedrock, because it costs money and needs an AWS account. Its code is copied from the notebook.

### 1. Install

You need Python 3.10 or later.

```bash
pip install "chronos-forecasting[text]>=3.0"
```

This also installs PyTorch and pandas. `[text]` adds boto3, which only the Bedrock translator needs. Amazon's notebooks use `[extras]`, which adds packages for parquet files and more. For a CSV file, `[text]` is enough.

### 2. Prepare the sales file

```csv
date,sales
2026-12-11,96
2026-12-12,41
2026-12-13,54
```

One row per day. Days missing from the export are added as missing values in the next step, and Chronos-3 handles those. On a day the shop was closed, write 0.

### 3. Load the model and the data

```python
import pandas as pd
import torch
from chronos import Chronos3Pipeline

device = "cuda" if torch.cuda.is_available() else "cpu"
model_id = "amazon/chronos-3-base" if device == "cuda" else "amazon/chronos-3-tiny"
pipeline = Chronos3Pipeline.from_pretrained(model_id, device_map=device)

sales = pd.read_csv("sales.csv", parse_dates=["date"])
context_df = (
    sales.set_index("date")["sales"]
    .asfreq("D")
    .rename_axis("timestamp")
    .rename("target")
    .reset_index()
)
context_df.insert(0, "item_id", "bakery")
```

- `device` and `model_id`: with an NVIDIA graphics card, base, the model Amazon used in its text examples. Without one, tiny, which Amazon recommends for CPUs. tiny is about 50 MB and base about 950 MB, and both download from Hugging Face the first time. There are also mini, small and large.
- `asfreq("D")`: a row for every day. A day missing from the file gets an empty value.
- `rename_axis`, `rename` and `reset_index`: give the columns the names the model expects, `timestamp` and `target`.
- `item_id`: which series each row belongs to. There's one here. For several products, give each its own `item_id`.

### 4. A forecast without a note

```python
horizon = 7
plain_df = pipeline.predict_df(context_df, prediction_length=horizon)
print(plain_df[["timestamp", "predictions", "0.1", "0.9"]])
```

Seven days ahead. `predictions` is the middle forecast (the median), `0.1` the value there's a 10% chance sales fall below, and `0.9` the value there's a 10% chance they go above. For the total of the whole week:

```python
week_df = pipeline.predict_df(context_df, prediction_length=horizon, aggregation="sum")
```

`"max"` gives the peak and `"min"` the low.

### 5. Add a note and translate it through Bedrock (paid)

You need an AWS account with Bedrock access, and credentials where boto3 reads them (for example after `aws configure`). Every translation is a paid call.

```python
from chronos.chronos3.text import BedrockTranslator

text = (
    "Street festival on our street on Thursday 17 and Friday 18 December 2026. "
    "Last time it was our busiest weekend."
)
translator = BedrockTranslator(
    "us.anthropic.claude-opus-5-5", region_name="us-east-1", context_length=pipeline.model_context_length
)
forecast_texts = translator.translate_df(context_df, text, prediction_length=horizon)
forecast_texts.save("festival_texts.json")

note_df = pipeline.predict_df(context_df, text=forecast_texts, prediction_length=horizon)
```

`translate_df` makes one call to the language model per series, sending the note, the dates and statistics of the history. `save` keeps the translation, and `ForecastTexts.load("festival_texts.json")` loads it without paying again, as long as the data hasn't changed. To see what the model received:

```python
for st in forecast_texts.items["bakery"].statements:
    print(st.type, st.episodes, st.sentence)
```

`episodes` are the steps the statement applies to. A series whose translation fails is forecast without text, with a warning, and the reason is kept in `forecast_texts.failures`.

### 6. Without Bedrock: write the statement yourself (free)

The data ends on Sunday, December 13, so step 0 is Monday the 14th, Thursday is step 3, Friday step 4, and the level is back at step 5. The size comes from your own experience, here 60% above the recent level:

```python
from chronos.chronos3.text import ForecastTexts, ItemTranslation, Statement

festival = Statement(
    "a temporary positive level shift, occurring at 3 steps into the forecast window, "
    "returning to the previous baseline 5 steps into the forecast window, "
    "with a height about 60% of its recent level.",
    type="level_shift",
    episodes=((3, 4),),
)
my_texts = ForecastTexts(
    freq="D",
    prediction_length=horizon,
    text_version=pipeline.model.text_config.text_version,
    items={"bakery": ItemTranslation(cutoff=context_df["timestamp"].max(), statements=(festival,))},
)
note_df = pipeline.predict_df(context_df, text=my_texts, prediction_length=horizon)
```

The sentence follows the temporary `level_shift` template from the translator's instructions, and you can copy it and change only the numbers. `episodes` are the first and last steps it's in force, `cutoff` is the last day in the data, and `save` and `load` work here too.

The code doesn't check the wording. When we put free text in place of this sentence in the test ("the festival makes thursday and friday very busy for the bakery"), the forecast ran without an error and barely moved. Write only from the templates, or from a statement a translation already produced.

### 7. Compare

```python
compare = plain_df[["timestamp", "predictions"]].assign(with_note=note_df["predictions"].values)
print(compare)
```

On the made-up data, Thursday and Friday rose in the forecast and the other days moved a little. That shows the code works and the note reaches the model. It says nothing about accuracy on your sales.

## Three ways to translate

| Way | What you need | Cost | What's known about quality |
|---|---|---|---|
| `BedrockTranslator` | An AWS account | Per Amazon, about $27 per 1,000 forecasts with Opus 5.5 | Amazon evaluated translation quality with Opus 5.5 and Haiku 5.5 |
| Your own language model | A small Python class | Whatever your model costs | Not evaluated by Amazon |
| Writing it yourself | Working from the templates | Free | Not measured |

The Bedrock price is at on-demand pricing as of December 2026, averaged over Amazon's benchmark. The code says `BedrockTranslator` was also tested with OpenAI's GPT-6.1-sol and gpt-oss-120b and Z.ai's GLM 5, but translation quality was measured only with Opus 5.5 and Haiku 5.5.

For your own language model, subclass `Translator` and implement one method:

```python
from chronos.chronos3.text import TranslationError, Translator

class MyTranslator(Translator):
    def _complete(self, system, user, tool):
        # system: the parts of the system prompt (a list of strings)
        # user: the message with the note, the dates and the statistics
        # tool: name, description and input_schema (a JSON schema) of the tool the LLM must call
        # Call your LLM with tool use and return the arguments of its call to the tool, as a dict.
        # Raise TranslationError when the reply has no such call, so the item is asked again.
        ...

translator = MyTranslator(context_length=pipeline.model_context_length)
```

This is a skeleton: you write the call to your language model yourself. The translator's instructions are about 680 lines of rules, and a small model may not keep up, so print the statements after each translation and check them. Writing statements yourself suits an event that comes back every year: the same statement, with only the steps changed.

## Limits

- One translation per forecast window. Tomorrow, when a day of sales is added, the steps shift, and you need to translate again or move the steps in your own statement. The same goes for changing the frequency or forecast length. An old translation raises an error, so you find out.
- With text, up to 1,024 steps ahead. With daily data that's nearly three years.
- `aggregation` (total, peak, low) doesn't work together with `text`.
- Series without a note, or whose translation failed, are forecast from numbers alone.
- With text, series forecast together don't share information with each other.
- A note with no matching template doesn't reach the model. The instructions tell the translator that an empty list is the right answer when no rule fits.

## Privacy

The translator sends the language model more than the note: for each series, also the dates, the column names and statistics of the history (minimum, maximum, mean, last value, recent level, spread, standout peaks and dips, and a repeating cycle). That's enough to know roughly how much the business sells and when, and with Bedrock it goes to Amazon's service. When you write statements yourself, nothing leaves the computer: Chronos-3 and Qwen3-Embedding run locally.

## What Amazon measured, and what it didn't

What they measured:

- Without text: Chronos-3 Large ranks first on fev-bench, GIFT-Eval and TIME among the models Amazon compared. Base beats Chronos-2 on 90% of tasks, and even tiny beats Chronos-2.
- With text: on fev-text, a benchmark Amazon built with real and simulated scenarios in seven families, including irrelevant text the model should ignore, text cut error by about 30% on average.
- Speed and cost: Chronos-3 (Base) with Opus 5.5 as translator took under 10 seconds per forecast, about 12 times as fast as having Opus 5.5 revise the forecast (about 100 seconds), and cost about $27 per 1,000 forecasts against about $1,120. That's a mean over 515 forecasts from 44 tasks, including the language model calls.
- Accuracy against the language model itself, where Chronos-3 didn't win: 59.1 for Chronos-3 with Opus 5.5, 62.1 when Opus 5.5 revises the forecast, and 61.7 when it forecasts directly (higher is better, with the language models at low reasoning effort). Against Haiku 5.5, Chronos-3 was 32 to 33 times as fast and also more accurate.

What they didn't measure, or didn't publish:

- fev-text was built by the same team. It isn't an independent benchmark.
- The 53%, 79% and 92% are single examples, and two of them are simulated.
- There's no quality data for other language models or for hand-written statements.
- Nothing on small businesses: not short histories, not notes in other languages, and no comparison with an owner who knows their street.

## FAQ

### Can I write the note in another language?

All of Amazon's examples are in English, and I didn't find an evaluation of other languages. The statements the model reads are always in English too. I'd write in English.

### How is it different from Chronos-2?

Chronos-2 came out in October 2025. It forecasts several series together and uses extra columns such as a holiday column, but it can't read text. Chronos-3 adds notes and direct forecasts of totals, peaks and lows, and it's more accurate.

### What if the note is irrelevant?

fev-text includes a family of irrelevant texts, so Amazon tested that. A wrong note, such as the wrong date, is another matter, and the translator's instructions say it hurts the forecast.

### Can I get a forecast every morning?

With a script that exports the sales and runs the code, yes. The forecast window moves every day, though, so you need to translate again (a paid call every day with Bedrock) or move the steps. I haven't built that.

## In short

A lot of what a business owner knows about next week lives in their head or in WhatsApp, and until now, for a forecast to know it, you had to turn it into a table. Chronos-3 takes it as a sentence. It needs someone who runs Python and hasn't been tested on small businesses, but it's free, and you can try it on next week's sales.

<style>
.automation-page article:is([data-slug="chronos-3"], [data-slug="chronos-3-en"]) { --yellow: #e0d0c1; --pd-yellow: #f49ac1; }
.automation-page article:is([data-slug="chronos-3"], [data-slug="chronos-3-en"]) .pd-body .callout { color: #2a1520; }
.automation-page article:is([data-slug="chronos-3"], [data-slug="chronos-3-en"]) .pd-body .callout:nth-of-type(even) { transform: rotate(0.7deg); }
</style>

*Sources: [Amazon's Chronos-3 post](https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language) (December 4, 2026), [the GitHub repository](https://github.com/amazon-science/chronos-forecasting) with its README, text notebook and translator instructions, [the model card on Hugging Face](https://huggingface.co/amazon/chronos-3-base), and [fev-text](https://github.com/autogluon/fev/tree/main/benchmarks/fev_text). Read on December 7, 2026.*
