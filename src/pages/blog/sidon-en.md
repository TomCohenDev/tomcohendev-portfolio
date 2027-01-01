---
title: "Don't Buy a Professional Microphone: Clean Up a Phone Recording with Sidon, Free and on Your Own PC"
description: "Sidon is an open-source model that restores speech from a noisy or phone recording. What it does, its licenses, how to run it on an NVIDIA GPU under Windows, the full script, and its limits."
slug: sidon-en
lang: en
translation: sidon
layout: ../../layouts/ArticleLayout.astro
author: Tom Cohen
researchedThrough: "2027-01-01"
tags: ["AI", "Video", "English"]
---

In the reel I show how to clean up a recording made on a phone, using a free model that runs on your own computer, without buying a professional microphone. This is the guide: what the model does, how to run it, and the full script.

<figure style="margin:2.25rem auto;max-width:380px;">
<video src="/blog/sidon/reel.mp4" poster="/blog/sidon/reel.webp" width="540" height="960" controls playsinline preload="metadata" aria-label="Don't buy a professional microphone" style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;"></video>
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">The reel this guide goes with. Turn the sound on.</figcaption>
</figure>

## What Sidon does

Sidon takes a speech recording that is noisy, echoey or far from the mouth, and returns clean speech. It works in two stages. First a w2v-BERT 2.0 feature predictor estimates what the clean speech should look like. Then a vocoder synthesizes a new voice from that.

It comes from sarulab-speech, the Saruwatari-Saito lab at the University of Tokyo. The links:

- [Code on GitHub](https://github.com/sarulab-speech/Sidon)
- [The sidon-v0.1 model on Hugging Face](https://huggingface.co/sarulab-speech/sidon-v0.1)

The sidon-v0.1 checkpoint is under the MIT license, and so is the code in the repository, so both can be used commercially. Not everything in the repository is: DialogueSidon and DialogueSidon2 are under CC BY-NC 4.0, which is non-commercial. If you pick another variant, check its license first.

## What you need

- An NVIDIA GPU.
- ffmpeg, on your PATH.
- uv, the Python package manager.

I ran these steps on Windows 11 with an NVIDIA RTX 4070 Ti Super (16 GB), and only there. I haven't tested any other machine.

## Running it

1. Create an environment:

   ```sh
   uv venv --python 3.12 venv
   ```

2. Install PyTorch with CUDA:

   ```sh
   uv pip install --python venv\Scripts\python.exe torch torchaudio --index-url https://download.pytorch.org/whl/cu128
   ```

3. Install the other packages:

   ```sh
   uv pip install --python venv\Scripts\python.exe transformers soundfile huggingface_hub numpy
   ```

4. Save the script below as `sidon.py`.
5. Run it on your recording. ffmpeg reads the file, so a video works too:

   ```sh
   venv\Scripts\python.exe sidon.py recording.mp4 clean.wav
   ```

The first run downloads the models. On my card, a recording of 3 minutes 19 seconds took about 40 seconds in total.

## The script

```python
# Restores a speech recording with Sidon v0.1 (sarulab-speech, MIT). Based on the authors' demo.
#   python sidon.py recording.mp4 clean.wav        (needs ffmpeg and an NVIDIA GPU)
import subprocess, sys
import numpy as np, soundfile as sf, torch, torchaudio, transformers
from huggingface_hub import hf_hub_download

src, out = sys.argv[1], sys.argv[2]
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-vn", "-ac", "1", "-ar", "48000", "-f", "f32le", "-"],
                     check=True, capture_output=True).stdout
wav = torch.from_numpy(np.frombuffer(raw, np.float32).copy())
n = len(wav)
wav = 0.9 * wav / wav.abs().max()
wav = torchaudio.functional.highpass_biquad(wav, 48_000, 50)
wav16 = torch.nn.functional.pad(torchaudio.functional.resample(wav, 48_000, 16_000), (0, 24_000))

def model(name):
    return torch.jit.load(hf_hub_download("sarulab-speech/sidon-v0.1", name), map_location="cuda")

features, decoder = model("feature_extractor_cuda.pt"), model("decoder_cuda.pt")
prepare = transformers.SeamlessM4TFeatureExtractor.from_pretrained("facebook/w2v-bert-2.0")

parts, last = [], None
with torch.inference_mode():
    for chunk in wav16.split(16_000 * 96):
        x = prepare(torch.nn.functional.pad(chunk, (160, 160)), sampling_rate=16_000, return_tensors="pt")["input_features"]
        f = features(x.cuda())["last_hidden_state"]
        if last is not None:
            f = torch.cat([last, f], dim=1)
        parts.append(decoder(f.transpose(1, 2)).view(-1)[:-960])
        last = f[:, -1:]
sf.write(out, torch.cat(parts)[:n].clamp(-1, 1).cpu().numpy(), 48_000)
print(out)
```

It converts the recording to mono at 48 kHz, runs the model's two stages on the GPU, and saves a WAV file.

## Limits

- Sidon generates the voice again instead of only cleaning it, so a word can come out wrong. Listen to the result before you publish it.
- A good studio microphone is still better than a restored recording.
- These steps were tested only on Windows 11 with an NVIDIA RTX 4070 Ti Super.

I used it in another case too, including checking every word against the script, in [I Forgot My Mic](/blog/voice-restoration-en).
