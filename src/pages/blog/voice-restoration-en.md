---
title: "I Forgot My Mic: How I Restored the Voice of an Ad Shot on an iPhone"
description: "An iPhone recording, far from the mouth, in a room with echo. How I restored the voice with Sidon, an open-source model, how I checked which words had changed, and the code I ran."
slug: voice-restoration-en
lang: en
translation: voice-restoration
layout: ../../layouts/ArticleLayout.astro
author: Tom Cohen
researchedThrough: "2026-12-31"
tags: ["AI", "Video", "English"]
---

I left my microphone at home and shot an ad on my iPhone alone, far from my mouth, in a room with a terrible echo.

<figure style="margin:2.25rem auto;max-width:420px;">
<video src="/blog/voice-restoration/before-after.mp4" poster="/blog/voice-restoration/poster.webp" width="540" height="540" controls playsinline preload="metadata" aria-label="Before and after voice restoration" style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;"></video>
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">The same Hebrew sentence twice: as the iPhone recorded it, then restored. Turn the sound on.</figcaption>
</figure>

## First try: ordinary processing

I ran the recording through EQ, compression and loudness matching. Tools like these change the balance of what is already in the file, and they leave the room echo there.

## What Sidon does

For the final version I used [Sidon](https://github.com/sarulab-speech/Sidon), an open-source speech restoration model by sarulab-speech, under the MIT license. It analyses the speech in the recording and generates the voice again, cleaner.

Because the voice is generated again, a word can change or disappear. So a large part of the work is checking.

## The process

1. Take the audio out of the video:

   ```sh
   ffmpeg -i take.mov -map 0:a:0 -ac 1 -ar 48000 voice.wav
   ```

2. Run Sidon over the whole recording, and again over each sentence on its own with different amounts of context around it.
3. Transcribe every result with a Hebrew Whisper model ([ivrit-ai](https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ct2)) and compare it with the script.
4. For each sentence, keep the version that preserved the most words, and fill in missing words from another one.
5. Match tone and loudness between sentences so the joins can't be heard.
6. Listen to every sentence before it goes into the edit.

## The code

This is the script that ran Sidon on the recording. It needs an NVIDIA card, Python and the packages `torch`, `torchaudio`, `transformers`, `soundfile` and `huggingface_hub`. The weights download from Hugging Face on the first run.

```python
"""Restore speech with Sidon (sarulab-speech/sidon-v0.1). Usage: restore.py in.wav out.wav"""
import sys

import soundfile as sf
import torch
import torchaudio.functional as F
import transformers
from huggingface_hub import hf_hub_download

fe = torch.jit.load(hf_hub_download("sarulab-speech/sidon-v0.1", "feature_extractor_cuda.pt"), map_location="cuda")
decoder = torch.jit.load(hf_hub_download("sarulab-speech/sidon-v0.1", "decoder_cuda.pt"), map_location="cuda")
pre = transformers.SeamlessM4TFeatureExtractor.from_pretrained("facebook/w2v-bert-2.0")

data, sr = sf.read(sys.argv[1], dtype="float32", always_2d=True)
wav = torch.from_numpy(data.mean(axis=1))
n_out = int(48_000 / sr * len(wav))
wav = 0.9 * wav / wav.abs().max()
wav = F.resample(F.highpass_biquad(wav.view(1, -1), sr, 50), sr, 16_000)
wav = torch.nn.functional.pad(wav, (0, 24_000)).view(-1)

out, cache = [], None
with torch.inference_mode():
    for chunk in wav.split(16_000 * 96):
        x = pre(torch.nn.functional.pad(chunk, (160, 160)), sampling_rate=16_000, return_tensors="pt")
        feat = fe(x["input_features"].to("cuda"))["last_hidden_state"]
        if cache is not None:
            feat = torch.cat([cache, feat], dim=1)
        out.append(decoder(feat.transpose(1, 2)).view(-1)[:-960])
        cache = feat[:, -1:]

sf.write(sys.argv[2], torch.cat(out)[:n_out].cpu().numpy(), 48_000, subtype="PCM_24")
```

```sh
python restore.py voice.wav restored.wav
```

Without a suitable card you can try [the browser demo](https://huggingface.co/spaces/sarulab-speech/sidon_demo_beta).
