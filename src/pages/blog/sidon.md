---
title: "אל תקנו מיקרופון מקצועי: איך לנקות הקלטה מהטלפון עם Sidon, בחינם ועל המחשב שלכם"
description: "Sidon הוא מודל קוד פתוח שמשחזר דיבור מהקלטה רועשת או מהקלטת טלפון. מה הוא עושה, ברישיון של מי, איך מריצים אותו על כרטיס NVIDIA במחשב עם Windows, הסקריפט המלא, והמגבלות."
slug: sidon
lang: he
translation: sidon-en
layout: ../../layouts/ArticleLayout.astro
author: תום כהן
researchedThrough: "2027-01-01"
tags: ["AI", "וידאו", "מדריך"]
---

בסרטון אני מראה איך מנקים הקלטה שנעשתה בטלפון בעזרת מודל חינמי שרץ על המחשב, בלי לקנות מיקרופון מקצועי. זה המדריך: מה המודל עושה, איך מריצים אותו, והסקריפט המלא.

<figure style="margin:2.25rem auto;max-width:380px;">
<video src="/blog/sidon/reel.mp4" poster="/blog/sidon/reel.webp" width="540" height="960" controls playsinline preload="metadata" aria-label="אל תקנו מיקרופון מקצועי" style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;"></video>
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">הסרטון שהמדריך הזה מלווה. להפעיל קול.</figcaption>
</figure>

## מה Sidon עושה

Sidon מקבל הקלטת דיבור רועשת, עם הד או רחוקה מהפה, ומחזיר דיבור נקי. הוא עובד בשני שלבים. קודם מנבא מודל מבוסס w2v-BERT 2.0 איך ייראה הדיבור הנקי. אחר כך ווקודר (vocoder) מסנתז מזה קול חדש.

המודל פותח בקבוצה sarulab-speech, מעבדת Saruwatari-Saito באוניברסיטת טוקיו. אלה הקישורים:

- [עמוד הקוד באתר GitHub](https://github.com/sarulab-speech/Sidon)
- [עמוד המודל sidon-v0.1 באתר Hugging Face](https://huggingface.co/sarulab-speech/sidon-v0.1)

הרישיון של נקודת הבדיקה sidon-v0.1 הוא MIT, והקוד במאגר גם הוא ברישיון MIT, כך שמותר להשתמש בהם גם בעבודה מסחרית. לא כל מה שבמאגר כך: הגרסה DialogueSidon, וגם DialogueSidon2, ברישיון CC BY-NC 4.0, שאוסר שימוש מסחרי. אם אתם בוחרים גרסה אחרת, בדקו את הרישיון שלה.

## מה צריך

- כרטיס מסך של NVIDIA.
- ffmpeg, כך שהפקודה ffmpeg עובדת בחלון הפקודות.
- uv, מנהל החבילות של Python.

את השלבים הבאים הרצתי על מחשב Windows 11 עם כרטיס NVIDIA RTX 4070 Ti Super עם זיכרון של 16 GB, ורק שם. על מחשב אחר לא בדקתי.

## ההרצה

1. יוצרים סביבה:

   ```sh
   uv venv --python 3.12 venv
   ```

2. מתקינים את PyTorch עם CUDA:

   ```sh
   uv pip install --python venv\Scripts\python.exe torch torchaudio --index-url https://download.pytorch.org/whl/cu128
   ```

3. מתקינים את שאר החבילות:

   ```sh
   uv pip install --python venv\Scripts\python.exe transformers soundfile huggingface_hub numpy
   ```

4. שומרים את הסקריפט שלמטה בקובץ בשם `sidon.py`.
5. מריצים אותו על ההקלטה. ffmpeg קורא את הקובץ, ולכן אפשר לתת גם סרטון:

   ```sh
   venv\Scripts\python.exe sidon.py recording.mp4 clean.wav
   ```

בהרצה הראשונה המודלים יורדים מהרשת. אצלי הקלטה באורך 3 דקות ו־19 שניות לקחה בסך הכל כ־40 שניות על הכרטיס הזה.

## הסקריפט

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

הוא ממיר את ההקלטה לערוץ אחד ב־48 קילוהרץ, מריץ את שני השלבים של המודל על הכרטיס, ושומר קובץ WAV.

## מגבלות

- Sidon יוצר את הקול מחדש ולא רק מנקה אותו, ולכן מילה יכולה לצאת שגויה. להקשיב לתוצאה לפני שמפרסמים.
- מיקרופון סטודיו טוב עדיין עדיף על הקלטה משוחזרת.
- השלבים כאן נבדקו רק על מחשב Windows 11 עם NVIDIA RTX 4070 Ti Super.

מקרה אחר שבו השתמשתי בו, כולל בדיקה של כל מילה מול התסריט, תיארתי ב[שכחתי את המיקרופון](/blog/voice-restoration).
