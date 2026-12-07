---
title: "Chronos-3: מודל התחזיות של אמזון שאפשר להשאיר לו פתק"
description: "אמזון שחררו את Chronos-3, מודל תחזיות פתוח שאפשר לכתוב לו במילים מה הולך לקרות, כמו חג או פסטיבל ברחוב. הסבר לבעלי עסקים, ומדריך התקנה עם קוד שנבדק, למי שמקים את זה."
slug: chronos-3
lang: he
translation: chronos-3-en
layout: ../../layouts/ArticleLayout.astro
author: תום כהן
researchedThrough: "2026-12-07"
tags: ["AI", "עסקים קטנים", "הסבר"]
design: binder
---

ב־4 בדצמבר 2026 אמזון שחררו את Chronos-3, מודל תחזיות שאפשר לכתוב לו במילים מה הולך לקרות: יום שני הבא חג, יש פסטיבל ברחוב ביום חמישי, הסניף עובר לשעות פתיחה מלאות בשבת. החלק הראשון של הפוסט מיועד לבעלי עסקים, והשני למי שיתקין את זה, אתם או חבר שמבין בקוד.

<figure style="margin:2.25rem auto;max-width:380px;">
<video src="/blog/chronos-3/chronos-3.mp4" poster="/blog/chronos-3/poster.webp" width="540" height="960" controls playsinline preload="metadata" aria-label="הסרטון על Chronos-3: תום מסביר איך משאירים לתחזית פתק, עם דוגמה של חג בחברת חשמל ופסטיבל ליד מאפייה, באיורים מצוירים." style="display:block;width:100%;height:auto;border-radius:18px;border:1px solid rgba(224,208,193,.13);background:#1d201f;"></video>
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">הגרפים, הפתקים והקוד בסרטון צוירו מחדש להמחשה. הנתונים של חברת החשמל ושל המאפייה מומצאים.</figcaption>
</figure>

> [!TIP] בקצרה
> ‏Chronos-3 פתוח וחינמי, ברישיון Apache 2.0 שמתיר גם שימוש מסחרי. כותבים לו מה הולך לקרות, מודל שפה מתרגם את זה למשפטים שהוא יודע לקרוא, והתחזית משתנה בהתאם. במבחן שאמזון בנו, הטקסט הוריד את הטעות של התחזיות בכ־30% בממוצע.

## חלק א׳: לבעלי העסק

ארבעת הפרקים הבאים לא דורשים לדעת קוד.

## למה תחזית מפספסת את החג

מודל תחזיות מקבל מספרים מהעבר, למשל כמה מכרתם בכל יום, ומעריך מה יהיו המספרים בימים הבאים. הוא רואה שבימי שישי מוכרים יותר ושבאוגוסט שקט, וממשיך את הדפוסים האלה קדימה. ‏Chronos-3 אומן מראש, כך שאפשר לתת לו את המספרים שלכם ולקבל תחזית בלי לאמן אותו. לפי אמזון, המודלים במשפחת Chronos הורדו יותר מ־1.3 מיליארד פעמים מ־Hugging Face.

אבל אם יום שני הבא חג, המודל לא יודע. הוא רואה רק מספרים, ולכן יחזה עוד יום שני רגיל. עד עכשיו הפתרון היה להוסיף לטבלה עמודה, 1 בימי חג ו־0 בשאר הימים, ומישהו היה צריך לבנות אותה ביד. ויש דברים שקשה להפוך לעמודה בכלל, כי הם קורים פעם אחת וקיימים רק במילים: הודעה מהספק, החלטה של העירייה, הודעה בקבוצת הוואטסאפ של הרחוב.

## להשאיר לתחזית פתק

ב־Chronos-3 אפשר לצרף לתחזית טקסט רגיל. הדוגמה הראשונה של אמזון היא צריכת החשמל באוסטריה, שעה אחרי שעה, לפני Easter Monday ב־22 באפריל 2019 (נתונים ציבוריים של ENTSO-E). בלי טקסט, ‏Chronos-3 חזה יום שני רגיל. עם פתק שיום שני הוא Easter Monday, ועם מידע על כמה הצריכה ירדה בשני ה־Easter Monday הקודמים, הוא חזה את הירידה, והטעות ירדה ב־53%.

שתי הדוגמאות האחרות שלהם הן תרחישים מדומים: סופרמרקט חדש שעובר מפתיחה רכה לפתיחה מלאה בשבת (הטעות ירדה ב־79%), ותעבורה בענן שעוברת משרת ישן לחדש במשך 24 שעות (92%). אלה דוגמאות בודדות שאמזון בחרו להציג, ושתיים מהן מדומות.

> [!TIP] הפתק לא מחליף את המספרים
> התחזית עדיין נשענת על ההיסטוריה של העסק. הפתק אומר לה מה ישתנה, מתי, ובערך בכמה.

## דוגמה: מאפייה ופסטיבל ברחוב

את הדוגמה הזו המצאתי להמחשה, ואין לה תוצאה מדודה. היא דומה לדוגמת הסופרמרקט של אמזון, וההנחיות שאמזון כתבו למתרגם מונות מבצע או אירוע כדברים שמזיזים את המכירות לכמה ימים.

נניח שיש לכם מאפייה, ומהקופה יש לכם את המכירות של כל יום. בחמישי ובשישי הבאים יש פסטיבל ברחוב שלכם, ובפעם הקודמת זה היה סוף השבוע הכי עמוס שלכם. תחזית רגילה תחזה שבוע רגיל, כי בשבועות האחרונים אין שום רמז לפסטיבל, והקרואסונים ייגמרו באמצע הבוקר.

עם Chronos-3 כותבים פתק, באנגלית ועם תאריכים מלאים:

```text
Street festival on our street on Thursday 17 and Friday 18 December 2026. Last time it was our busiest weekend.
```

והתחזית עולה בחמישי ובשישי:

<figure style="margin:2.25rem auto;max-width:720px;">
<div style="border:1px solid rgba(224,208,193,.13);border-radius:18px;overflow:hidden;background:#171a19;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" class="c3b" role="img" aria-labelledby="c3b-he-t c3b-he-d" style="display:block;width:100%;height:auto"><title id="c3b-he-t">המאפייה, שבוע הפסטיבל: תחזית בלי פתק ועם פתק</title><desc id="c3b-he-d">איור עם מספרים מומצאים. שבועיים של מכירות יומיות בקו בצבע שמנת, עם שיא קבוע בימי שישי. אחרי קו 'היום' שתי תחזיות לשבוע הבא: קו אפור מקווקו שחוזר על שבוע רגיל, וקו סגול שעולה בחמישי ובשישי, הימים שמסומנים בפס ורוד 'פסטיבל'. בפינה פתק ורוד: Street festival on our street, Thu + Fri.</desc><defs><pattern id="c3b-he-h" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><line x1="0" y1="0" x2="0" y2="12" stroke="#f49ac1" stroke-width="4" stroke-opacity=".5"/></pattern></defs><style>.c3b .f{font-family:"Fredoka","Nunito",system-ui,sans-serif;font-weight:600}.c3b .h{font-family:"Excalifont","Playpen Sans Hebrew",cursive}</style><rect x="517.2" y="92" width="54.6" height="230" rx="8" fill="url(#c3b-he-h)" stroke="#f49ac1" stroke-width="2.5"/><text x="544.5" y="82" text-anchor="middle" class="f" font-size="21" fill="#f49ac1">פסטיבל</text><path d="M30 324 Q330 327 626 322" fill="none" stroke="#e0d0c1" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/><path d="M430.1 104 V322" stroke="#e0d0c1" stroke-opacity=".5" stroke-width="2" stroke-dasharray="7 8"/><text x="430.1" y="94" text-anchor="middle" class="f" font-size="17" fill="#e0d0c1" fill-opacity=".75">היום</text><text x="229.9" y="345" text-anchor="middle" class="f" font-size="17" fill="#b9bbbe">שבועיים אחרונים</text><text x="444.4" y="345" text-anchor="middle" class="f" font-size="15" fill="#b9bbbe">ב׳</text><text x="473.0" y="345" text-anchor="middle" class="f" font-size="15" fill="#b9bbbe">ג׳</text><text x="501.6" y="345" text-anchor="middle" class="f" font-size="15" fill="#b9bbbe">ד׳</text><text x="530.2" y="345" text-anchor="middle" class="f" font-size="15" fill="#f49ac1">ה׳</text><text x="558.8" y="345" text-anchor="middle" class="f" font-size="15" fill="#f49ac1">ו׳</text><text x="587.4" y="345" text-anchor="middle" class="f" font-size="15" fill="#b9bbbe">ש׳</text><text x="616.0" y="345" text-anchor="middle" class="f" font-size="15" fill="#b9bbbe">א׳</text><path d="M44.0 228.4C48.8 230.2 63.1 239.6 72.6 239.4C82.1 239.1 91.7 230.3 101.2 227.1C110.7 223.9 120.3 229.3 129.8 220.2C139.3 211.0 148.9 164.6 158.4 172.4C167.9 180.2 177.5 256.0 187.0 266.8C196.5 277.6 206.1 242.2 215.6 237.0C225.1 231.8 234.7 236.8 244.2 235.6C253.7 234.4 263.3 230.6 272.8 229.8C282.3 229.0 291.9 233.2 301.4 230.9C310.9 228.6 320.5 223.1 330.0 215.9C339.5 208.8 349.1 181.1 358.6 188.1C368.1 195.0 377.7 249.1 387.2 257.8C396.7 266.5 411.0 243.2 415.8 240.3" fill="none" stroke="#e0d0c1" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M415.8 240.3C420.6 238.9 434.9 232.9 444.4 232.0C453.9 231.1 463.5 235.5 473.0 235.0C482.5 234.5 492.1 232.0 501.6 229.0C511.1 226.0 520.7 225.2 530.2 217.0C539.7 208.8 549.3 172.0 558.8 179.5C568.3 187.0 577.9 252.0 587.4 262.0C596.9 272.0 611.2 243.2 616.0 239.5" fill="none" stroke="#8a8d8b" stroke-width="4" stroke-dasharray="10 9" stroke-linecap="round"/><path d="M415.8 240.3C420.6 238.9 434.9 232.9 444.4 232.0C453.9 231.1 463.5 235.5 473.0 235.0C482.5 234.5 492.1 242.5 501.6 229.0C511.1 215.5 520.7 176.5 530.2 154.0C539.7 131.5 549.3 76.0 558.8 94.0C568.3 112.0 577.9 237.8 587.4 262.0C596.9 286.2 611.2 243.2 616.0 239.5" fill="none" stroke="#bf95f9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M600 386 H560" stroke="#8a8d8b" stroke-width="4" stroke-dasharray="10 9" stroke-linecap="round"/><text x="548" y="392" text-anchor="end" class="f" font-size="18" fill="#b9bbbe">בלי פתק</text><path d="M420 386 H380" stroke="#bf95f9" stroke-width="5" stroke-linecap="round"/><text x="368" y="392" text-anchor="end" class="f" font-size="18" fill="#bf95f9">עם הפתק</text><g transform="rotate(-4 150 50)"><rect x="34" y="16" width="250" height="70" rx="6" fill="#2a1f2b" stroke="#f49ac1" stroke-width="2.5"/><rect x="128" y="8" width="64" height="16" rx="3" fill="#e0d0c1" fill-opacity=".35"/><text x="48" y="45" class="h" font-size="19" fill="#f4ece4" direction="ltr">Street festival on our</text><text x="48" y="71" class="h" font-size="19" fill="#f4ece4" direction="ltr">street, Thu + Fri</text></g><path d="M292 46 Q477 30 511 70" fill="none" stroke="#bf95f9" stroke-width="3" stroke-linecap="round"/><path d="M511 70 l-14 -6 M511 70 l2 -15" stroke="#bf95f9" stroke-width="3" stroke-linecap="round"/></svg></div>
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">איור עם מספרים מומצאים, לא תוצאה של המודל. הוא מראה את הצורה של מה שהפתק משנה: אותו שבוע, ושני הימים של הפסטיבל גבוהים יותר.</figcaption>
</figure>

"סוף השבוע הכי עמוס שלנו" הוא רמז, לא מספר, אז המתרגם יעריך את הגודל מההיסטוריה. אם יש לכם מספר, כתבו אותו, למשל `Last time we sold about 60% more than a normal Thursday and Friday.`

## מה עושים עם התחזית

במאפייה היא משנה שלוש החלטות: כמה בצק להכין לכל יום, כמה עובדים לשבץ (עדיף לדעת כשמסדרים את הסידור, לא באותו בוקר), ומה להזמין מהספקים לפני שהפסטיבל מתחיל.

‏Chronos-3 נותן לכל יום טווח: תחזית אמצעית, ולצידה ערכים כמו "יש סיכוי של 10% שתמכרו פחות מזה" ו"יש סיכוי של 10% שתמכרו יותר". אם מלאי שנגמר עולה לכם יותר מלחם שנשאר, תכננו את ימי הפסטיבל לפי הקצה העליון.

הוא יודע גם לחזות ישירות את הסכום של שבוע שלם, או את השיא שלו. אי אפשר פשוט לחבר תחזיות יומיות: מוצר שנמכר בערך פעם בשבוע, ביום לא צפוי, מקבל בכל יום תחזית של אפס, אף שבשבוע כולו הכי סביר שתהיה מכירה אחת. במבחנים של אמזון, חיזוי ישיר של הסכום הוריד את הטעות בעד 30%. כרגע זה עובד רק בלי פתק.

> [!TIP] איך כותבים פתק טוב
> תאריכים מלאים, לא "בשבוע הבא". מה קרה בפעם הקודמת, ואם יש מספר, המספר. העיר או המדינה, כדי שהמתרגם ידע אילו חגים חלים אצלכם. ורק דברים שאתם יודעים שיקרו: לפי ההנחיות של המתרגם, משפט שגוי פוגע בתחזית יותר מאשר אין משפט בכלל.

## מה צריך כדי להתחיל

- מישהו שמריץ פייתון. זו ספרייה, לא אפליקציה, והקוד נמצא בחלק השני. אם אתם לא כותבים קוד, שלחו את החלק הזה לחבר.
- המכירות היומיות מהקופה בקובץ CSV: תאריך וסכום (או כמות) לכל יום.
- מחשב. הגרסה הקטנה, tiny, רצה על מעבד רגיל. לגרסאות base ו־large אמזון כותבים שצריך כרטיס מסך (GPU).
- תרגום של הפתק. הדרך המובנית עוברת דרך Bedrock, שירות הענן של אמזון, ועולה לפי אמזון כ־2.7 סנט לתחזית עם Claude Opus 5.5. בדרך השנייה כותבים את המשפט לבד, וזה לא עולה כלום.

לא צריך לאמן מודל, לבנות עמודת חגים או לשלם על מנוי. המודל עצמו חינמי.

## חלק ב׳: למי שמתקין

מכאן זה לחבר הטכני: מה Chronos-3 מקבל, קוד מקובץ CSV ועד תחזית עם פתק, שלוש הדרכים לתרגם, ואחר כך המגבלות, הפרטיות ומה שאמזון מדדו.

## מה המודל באמת קורא

‏Chronos-3 לא קורא את הפתק שלכם. ההנחיה שאמזון כתבו למתרגם, ‏`prompts/v1/system.md` בריפו, נפתחת כך:

<blockquote lang="en" dir="ltr"><p>You translate real-world text about a forecasting task into the fixed sentence forms a forecasting model was trained on. The model understands only these forms.</p></blockquote>

הסיבה היא האימון. אין מספיק סדרות זמן עם הסבר במילים, אז אמזון ייצרו סדרות סינתטיות, הזריקו לתוכן אירועים כמו קפיצות ושינויי רמה, ותיארו כל אירוע במשפט מתבנית. המשפט נכתב מתוך האירוע, ולכן הוא נכון בהגדרה. התבניות יוצרות "אוצר מילים מוגבל", והמודל מבין רק אותו. כך נראה משפט אמיתי מהמחברת של אמזון, על תעבורה בענן שחוזרת אחרי תקלה:

```plaintext
a temporary negative level shift, occurring at 1152 steps before the forecast window, returning to the previous baseline 144 steps into the forecast window, coming back steadily over 36 steps, with a height about 0.37 of the context range.
```

ירידה זמנית ברמה, שהתחילה 1,152 צעדים לפני חלון התחזית וחוזרת 144 צעדים לתוכו, בהדרגה לאורך 36 צעדים, בגובה של כ־0.37 מהטווח של ההיסטוריה. הנתונים שם נמדדים כל 5 דקות, אז 144 צעדים הם 12 שעות. הפתק לא אמר כמה עמוקה הירידה, והמתרגם העריך את זה מההיסטוריה.

- יש 11 סוגי משפטים: ‏`spike`, ‏`jump`, ‏`level_shift`, ‏`mean_trend`, ‏`volatility_regime`, ‏`volatility_burst`, ‏`periodic_volatility`, ‏`seasonality`, ‏`amplitude_trend`, ‏`censor` (תקרה או רצפה) ו־`waypoint` (רמה שהסדרה תגיע אליה). מה שלא נכנס לאחד מהם לא מגיע למודל.
- המיקום נכתב בצעדים, `N steps into the forecast window`, וצעד 0 הוא הצעד הראשון של התחזית. בנתונים יומיים צעד הוא יום.
- הגובה נכתב כחלק מהטווח של ההיסטוריה, כאחוז מהרמה האחרונה, או ביחידות של הסדרה.
- המתרגם מוסיף ידע משלו: הוא משלים תאריך של חג שציינתם בשמו, מניח את הכיוון הרגיל של אירוע כשלא כתבתם אותו, ומוסיף חגים שנופלים בחלון התחזית באזור של הסדרה. כשהאזור לא ברור, הוא לא מוסיף כלום.

אחרי התרגום, מודל קטן בשם Qwen3-Embedding-0.6B הופך את המשפטים לייצוג מספרי על המחשב שלכם (הוא יורד בשימוש הראשון), ו־Chronos-3 קורא אותם יחד עם המספרים ומסמן את הצעדים שהם מדברים עליהם.

## הקוד, צעד אחרי צעד

הקוד בנוי מה־README ומהמחברת של אמזון, מותאם לקובץ מכירות. את הדרך החינמית (צעדים 1 עד 4, 6 ו־7) בדקנו על המחשב שלי, עם נתוני מכירות מומצאים ו־chronos-3-tiny על המעבד, והיא עבדה. את צעד 5, התרגום דרך Bedrock, לא הרצנו, כי הוא עולה כסף ודורש חשבון AWS. הקוד שלו מועתק מהמחברת.

### 1. מתקינים

צריך Python בגרסה 3.10 ומעלה.

```bash
pip install "chronos-forecasting[text]>=3.0"
```

ההתקנה מביאה גם את PyTorch ואת pandas. ‏`[text]` מוסיף את boto3, שנדרש רק לתרגום דרך Bedrock. המחברות של אמזון משתמשות ב־`[extras]`, שמוסיף חבילות לקבצי parquet ועוד. לקובץ CSV מספיק `[text]`.

### 2. מכינים את קובץ המכירות

```csv
date,sales
2026-12-11,96
2026-12-12,41
2026-12-13,54
```

שורה לכל יום. ימים שחסרים בייצוא יתווספו בצעד הבא כערכים חסרים, ו־Chronos-3 יודע להתמודד איתם. ביום שהעסק היה סגור, כתבו 0.

### 3. טוענים את המודל ואת הנתונים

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

- `device` ו־`model_id`: עם כרטיס מסך של NVIDIA, ‏base, המודל שאמזון השתמשו בו בדוגמאות הטקסט. בלי, tiny, שאמזון ממליצים עליו למעבד. ‏tiny שוקל כ־50MB ו־base כ־950MB, ושניהם יורדים מ־Hugging Face בפעם הראשונה. יש גם mini, ‏small ו־large.
- `asfreq("D")`: שורה לכל יום. יום שחסר בקובץ נוסף עם ערך ריק.
- `rename_axis`, ‏`rename` ו־`reset_index`: נותנים לעמודות את השמות שהמודל מצפה להם, `timestamp` ו־`target`.
- `item_id`: לאיזו סדרה שייכת כל שורה. כאן יש אחת. לכמה מוצרים, כל מוצר מקבל `item_id` משלו.

### 4. תחזית בלי פתק

```python
horizon = 7
plain_df = pipeline.predict_df(context_df, prediction_length=horizon)
print(plain_df[["timestamp", "predictions", "0.1", "0.9"]])
```

שבעה ימים קדימה. ‏`predictions` היא התחזית האמצעית (החציון), ‏`0.1` הערך שיש סיכוי של 10% שהמכירות יהיו מתחתיו, ו־`0.9` הערך שיש סיכוי של 10% שיהיו מעליו. ובשביל הסכום של השבוע כולו:

```python
week_df = pipeline.predict_df(context_df, prediction_length=horizon, aggregation="sum")
```

`"max"` נותן את השיא ו־`"min"` את השפל.

### 5. מוסיפים פתק ומתרגמים דרך Bedrock (בתשלום)

צריך חשבון AWS עם גישה ל־Bedrock, ופרטי התחברות במקום ש־boto3 קורא אותם (למשל אחרי `aws configure`). כל תרגום הוא קריאה בתשלום.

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

`translate_df` עושה קריאה אחת למודל השפה לכל סדרה, ושולח את הפתק, את התאריכים ואת הסטטיסטיקות של ההיסטוריה. ‏`save` שומר את התרגום, ו־`ForecastTexts.load("festival_texts.json")` טוען אותו בלי לשלם שוב, כל עוד הנתונים לא השתנו. כך רואים מה המודל קיבל:

```python
for st in forecast_texts.items["bakery"].statements:
    print(st.type, st.episodes, st.sentence)
```

`episodes` הם הצעדים שהמשפט חל עליהם. סדרה שהתרגום שלה נכשל נחזית בלי טקסט, עם אזהרה, והסיבה נשמרת ב־`forecast_texts.failures`.

### 6. בלי Bedrock: כותבים את המשפט לבד (חינם)

הנתונים נגמרים ביום ראשון 13 בדצמבר, אז צעד 0 הוא יום שני ה־14, חמישי הוא צעד 3, שישי צעד 4, והרמה חוזרת בצעד 5. את הגודל לוקחים מהניסיון שלכם, כאן 60% מעל הרמה האחרונה:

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

המשפט כתוב לפי התבנית של `level_shift` זמני מההנחיה של המתרגם, ואפשר להעתיק אותה ולשנות רק את המספרים. ‏`episodes` הם הצעד הראשון והאחרון שבהם הוא בתוקף, ‏`cutoff` הוא היום האחרון בנתונים, ו־`save` ו־`load` עובדים גם כאן.

הקוד לא בודק את הניסוח. כשבבדיקה שמנו במקום המשפט טקסט חופשי, `the festival makes thursday and friday very busy for the bakery`, התחזית רצה בלי שגיאה וכמעט לא זזה. כתבו רק לפי התבניות, או לפי משפט שכבר יצא מתרגום.

### 7. משווים

```python
compare = plain_df[["timestamp", "predictions"]].assign(with_note=note_df["predictions"].values)
print(compare)
```

על הנתונים המומצאים, חמישי ושישי עלו בתחזית ושאר הימים זזו מעט. זה מראה שהקוד עובד ושהפתק מגיע למודל. על הדיוק אצלכם זה לא אומר כלום.

## שלוש דרכים לתרגם

| דרך | מה צריך | עלות | מה ידוע על האיכות |
|---|---|---|---|
| ‏`BedrockTranslator` | חשבון AWS | לפי אמזון, כ־27 דולר ל־1,000 תחזיות עם Opus 5.5 | אמזון בדקו את איכות התרגום עם Opus 5.5 ו־Haiku 5.5 |
| מודל שפה משלכם | מחלקה קטנה בפייתון | מה שהמודל שלכם עולה | לא נבדק על ידי אמזון |
| כתיבה ידנית | לעבוד לפי התבניות | חינם | אין מדידה |

המחיר של Bedrock הוא לפי התמחור לפי שימוש נכון לדצמבר 2026, כממוצע על המבחן של אמזון. בקוד כתוב ש־`BedrockTranslator` נוסה גם עם GPT-6.1-sol ו־gpt-oss-120b של OpenAI ועם GLM 5 של Z.ai, אבל את איכות התרגום מדדו רק עם Opus 5.5 ו־Haiku 5.5.

למודל שפה משלכם, יורשים מ־`Translator` וממשים פונקציה אחת:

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

זה שלד: את הקריאה למודל השפה כותבים בעצמכם. ההנחיה למתרגם היא כ־680 שורות של כללים, ומודל קטן עלול לא לעמוד בה, אז הדפיסו את המשפטים אחרי כל תרגום ובדקו אותם. כתיבה ידנית מתאימה במיוחד לאירוע שחוזר כל שנה: אותו משפט, ורק הצעדים משתנים.

## מגבלות

- תרגום אחד לכל חלון תחזית. מחר, כשנוסף יום מכירות, הצעדים זזים, וצריך לתרגם שוב או להזיז את הצעדים במשפט שכתבתם. אותו דבר כשמשנים תדירות או אורך תחזית. תרגום ישן מחזיר שגיאה, כך שתדעו.
- עם טקסט, עד 1,024 צעדים קדימה. ביומי זה קרוב לשלוש שנים.
- `aggregation` (סכום, שיא, שפל) לא עובד יחד עם `text`.
- סדרות בלי פתק, או שהתרגום שלהן נכשל, נחזות מהמספרים בלבד.
- כשיש טקסט, סדרות שנחזות יחד לא חולקות מידע זו עם זו.
- פתק שאין לו תבנית מתאימה לא מגיע למודל. ההנחיה אומרת למתרגם שרשימה ריקה היא התשובה הנכונה כשאין כלל שמתאים.

## פרטיות

המתרגם שולח למודל השפה יותר מהפתק: לכל סדרה גם את התאריכים, את שמות העמודות וסטטיסטיקות של ההיסטוריה (מינימום, מקסימום, ממוצע, הערך האחרון, הרמה האחרונה, פיזור, שיאים ושפלים בולטים ומחזור שחוזר). זה מספיק כדי לדעת בערך כמה העסק מוכר ומתי, ובדרך של Bedrock זה עובר לשירות של אמזון. בכתיבה ידנית שום דבר לא יוצא מהמחשב: ‏Chronos-3 ו־Qwen3-Embedding רצים אצלכם.

## מה אמזון מדדו, ומה לא

מה מדדו:

- בלי טקסט: ‏Chronos-3 Large במקום הראשון ב־fev-bench, ב־GIFT-Eval וב־TIME, מבין המודלים שאמזון השוו. ‏Base מדויק יותר מ־Chronos-2 ב־90% מהמשימות, וגם tiny עוקף את Chronos-2.
- עם טקסט: ב־fev-text, מבחן שאמזון בנו עם תרחישים אמיתיים ומדומים בשבע משפחות, כולל טקסט לא רלוונטי שצריך להתעלם ממנו, הטקסט הוריד את הטעות בכ־30% בממוצע.
- מהירות ועלות: ‏Chronos-3 (Base) עם Opus 5.5 כמתרגם לקח פחות מ־10 שניות לתחזית, פי 12 יותר מהר מאשר לתת ל־Opus 5.5 לתקן את התחזית (כ־100 שניות), ועלה כ־27 דולר ל־1,000 תחזיות לעומת כ־1,120. ממוצע של 515 תחזיות מ־44 משימות, כולל הקריאות למודל השפה.
- דיוק מול מודל השפה עצמו, ושם Chronos-3 לא ניצח: ‏59.1 ל־Chronos-3 עם Opus 5.5, ‏62.1 כש־Opus 5.5 מתקן את התחזית, ו־61.7 כשהוא חוזה ישירות (גבוה יותר עדיף, ומודלי השפה רצו עם מאמץ חשיבה נמוך). מול Haiku 5.5, ‏Chronos-3 היה מהיר פי 32 עד 33 וגם מדויק יותר.

מה לא מדדו, או לא פרסמו:

- ‏fev-text נבנה על ידי אותו צוות. זה לא מבחן עצמאי.
- ה־53%, ה־79% וה־92% הן דוגמאות בודדות, ושתיים מהן מדומות.
- על מודלי שפה אחרים ועל משפטים שכותבים ביד אין נתוני איכות.
- אין שום דבר על עסקים קטנים: לא היסטוריה קצרה, לא פתקים בשפות אחרות, ולא השוואה לבעל עסק שמכיר את הרחוב שלו.

## שאלות נפוצות

### אפשר לכתוב את הפתק בעברית?

כל הדוגמאות של אמזון באנגלית, ולא מצאתי אצלם בדיקה של שפות אחרות. גם המשפטים שהמודל קורא תמיד באנגלית. הייתי כותב באנגלית.

### מה ההבדל מ־Chronos-2?

‏Chronos-2 יצא באוקטובר 2025, ויודע לחזות כמה סדרות יחד ולהשתמש בעמודות נוספות כמו עמודת חגים, אבל לא לקרוא טקסט. ‏Chronos-3 מוסיף פתקים וחיזוי ישיר של סכום, שיא ושפל, והוא מדויק יותר.

### מה אם הפתק לא רלוונטי?

‏fev-text כולל משפחה של טקסטים לא רלוונטיים, כך שאמזון בדקו את זה. פתק שטועה, כמו תאריך לא נכון, הוא סיפור אחר, וההנחיה של המתרגם אומרת שהוא פוגע בתחזית.

### אפשר לקבל תחזית כל בוקר?

עם סקריפט שמייצא את המכירות ומריץ את הקוד, כן. רק שחלון התחזית זז כל יום, אז צריך לתרגם מחדש (קריאה בתשלום בכל יום, ב־Bedrock) או להזיז את הצעדים. את זה לא בניתי.

## בקיצור

הרבה ממה שבעל עסק יודע על השבוע הבא נמצא בראש או בוואטסאפ, ועד עכשיו, כדי שתחזית תדע אותו, הייתם צריכים להפוך אותו לטבלה. ‏Chronos-3 מקבל אותו כמשפט. הוא דורש מישהו שמריץ פייתון ולא נבדק על עסקים קטנים, אבל הוא חינמי, ואפשר לנסות אותו על המכירות של השבוע הבא.

<style>
.automation-page article:is([data-slug="chronos-3"], [data-slug="chronos-3-en"]) { --yellow: #e0d0c1; --pd-yellow: #f49ac1; }
.automation-page article:is([data-slug="chronos-3"], [data-slug="chronos-3-en"]) .pd-body .callout { color: #2a1520; }
.automation-page article:is([data-slug="chronos-3"], [data-slug="chronos-3-en"]) .pd-body .callout:nth-of-type(even) { transform: rotate(0.7deg); }
</style>

*מקורות: [הפוסט של אמזון על Chronos-3](https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language) (4 בדצמבר 2026), [הריפו בגיטהאב](https://github.com/amazon-science/chronos-forecasting) עם ה־README, מחברת הטקסט וההנחיה של המתרגם, [כרטיס המודל ב־Hugging Face](https://huggingface.co/amazon/chronos-3-base), ו־[fev-text](https://github.com/autogluon/fev/tree/main/benchmarks/fev_text). נקראו ב־7 בדצמבר 2026.*
