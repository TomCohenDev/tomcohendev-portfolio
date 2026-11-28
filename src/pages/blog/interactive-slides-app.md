---
title: "Interactive Slides: מדריך מלא לכלי החינמי שמכין מצגות אינטראקטיביות עם AI"
description: "בניתי כלי חינמי שמכין מצגות כמו שלי: סימולציות, מחוונים, תלת־ממד ומספרים שנבדקים בקוד. בלי הרשמה. מדריך צעד אחר צעד לשתי הדרכים: הדשבורד ב־InteractiveSlides.app עם ה־AI שלכם, או ה־Skills החינמיים ב־Claude Code, ואיך עוברים ביניהן."
slug: interactive-slides-app
lang: he
translation: interactive-slides-app-en
layout: ../../layouts/ArticleLayout.astro
author: תום כהן
researchedThrough: "2026-11-29"
tags: ["הוראה", "AI", "מדריך"]
---

הרבה מכם שאלתם איך אני מכין את המצגות שלי: אינטראקטיביות, עם סימולציות ותלת־ממד, ובקיצור, מגניבות. אז בניתי כלי חינמי שמכין מצגות כאלה: **[InteractiveSlides.app](https://interactiveslides.app)**.

אין הרשמה, אין סיסמה ואין כרטיס אשראי. נכנסים ומתחילים. יש שתי דרכים לעבוד איתו:

1. **הדשבורד באתר.** מחברים את ה־AI שלכם (ל־Google Gemini יש מסלול חינמי), מתארים את השיעור, ומקבלים מצגת שאפשר לערוך, להציג מהטלפון ולשתף.
2. **ה־Skills, בחינם.** מורידים אותם לסוכן AI שלכם, למשל Claude Code או Codex, ומבקשים מצגת בשיחה רגילה.

ואפשר לעבור בין הדרכים: מצגת שהסוכן שלכם הכין נגררת לדשבורד, וממשיכים לערוך אותה שם.

בפוסט [מצגות שעושות דברים](/blog/interactive-slides) הראיתי איך בונים מצגות כאלה מאפס עם Claude Code. הכלי הזה עושה את זה בשבילכם. הפוסט הזה הוא המדריך המלא אליו.

<figure style="margin:2.25rem 0;">
<img src="/blog/interactive-slides-app/01-home.webp" alt="דף הבית של Interactive Slides: הכותרת What are we creating today, תיבה לתיאור השיעור עם דוגמה על עקרון פסקל, כפתור Add material, בחירת שפת המצגת ומספר השקפים, כפתור Let’s generate, ובצד כרטיס Prefer your own AI agent עם קישור להורדת ה־Skills." width="1600" height="866" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">דף הבית. מתארים את השיעור, בוחרים שפה ומספר שקפים, ולוחצים Let’s generate. מימין: הורדת ה־Skills.</figcaption>
</figure>

## מה יהיה לכם בסוף

- **מצגת שהכיתה משחקת איתה.** סימולציות עם מחוונים, גרפים שגוררים בהם נקודה, שאלות "נחשו ואז נגלה", תרשימים שנבנים צעד אחרי צעד, ותלת־ממד כשהנושא צריך אותו.
- **מספרים שנבדקים בקוד.** כל מספר על השקף מגיע מנוסחה, ולכל נוסחה יש בדיקות שחושבו ביד. שקף לא מגיע אליכם לפני שהבדיקות עוברות.
- **מצגת בכל שפה**, כולל עברית מימין לשמאל, כשהנוסחאות והמספרים נשארים משמאל לימין.
- **עריכה עם AI או ביד**, עם ביטול בלחיצה.
- **הצגה מהטלפון**: סורקים קוד QR, והטלפון הופך לשלט עם ההערות שלכם.
- **שיתוף וייצוא**: לינק שנפתח בטלפון, PDF, תמונות, PowerPoint, וקובץ HTML אחד שעובד בלי אינטרנט.

## למה מצגת שכתובה בקוד

קובץ PowerPoint הוא בעצם אוסף של דפים קבועים: תיבות טקסט, תמונות וצורות, כל אחת במקום קבוע, ואנימציות מתוך רשימה מוכנה מראש. אין שם חישוב ואין שום דבר שמגיב לסטודנטים.

דף אינטרנט כתוב ב־HTML, ‏CSS ו־JavaScript, והדפדפן יודע להריץ בו הכול: מחוונים, סימולציות, גרפים חיים ותלת־ממד. מאז שה־AI נהיה טוב בכתיבת קוד כזה, אין סיבה שמצגת תהיה תמונה. כלים כמו Gamma או Beautiful.ai כבר מכינים מצגות עם AI, אבל מהטקסט, התמונות והעיצובים של הפלטפורמה. Interactive Slides כותב לכל שקף את הקוד שלו.

את הסיפור של המעבר, ומה הוא עשה לסטודנטים שלי, כתבתי ב[החלפתי את המצגות בקוד](/blog/teach-site).

## מה צריך

- **דפדפן.** כרום או Edge עובדים הכי טוב, כי רק הם יודעים לשמור קובץ בחזרה לאותו מקום (על זה בהמשך).
- **לדשבורד: מפתח AI.** הכלי לא מגיע עם AI משלו: אתם מחברים את שלכם. הכי פשוט: מפתח חינמי של Google Gemini, בערך שלוש דקות. אפשר גם Claude, ‏OpenAI, ‏OpenRouter ועוד.
- **ל־Skills: סוכן AI במחשב**, כמו Claude Code או Codex, ו־Node 22 ומעלה. ל־PDF ול־PowerPoint צריך גם Google Chrome.
- **לא צריך לדעת לתכנת.**

מנוי ל־ChatGPT Plus, ל־Claude Pro או ל־Gemini לא כולל מפתח API. החיוב על API נפרד, גם כשההתחברות אותה התחברות.

---

## דרך 1: הדשבורד

### שלב 1: נכנסים ומשחקים עם הדוגמה

נכנסים ל־[interactiveslides.app](https://interactiveslides.app). אין מסך התחברות.

רוצים לראות קודם איך זה מרגיש? פתחו את [המצגת לדוגמה בעברית](https://interactiveslides.app/#/sample/he), על עקרון פסקל והמכבש ההידראולי (יש גם [באנגלית](https://interactiveslides.app/#/sample/en)). היא עובדת בלי AI בכלל: גוררים את המחוונים של הבוכנות, עוברים בין צעדים עם החיצים, עונים על שאלת החיזוי וגוררים את הנקודה על הגרף.

### שלב 2: מחברים AI

לוחצים **Connect your AI** למעלה מימין. המסך הראשון מסביר למה: ה־AI שייך לחברות כמו Google, ‏Anthropic ו־OpenAI, והן גובות על השימוש בו. אז במקום שתשלמו לי מנוי, אתם מחברים את החשבון שלכם ישירות.

<figure style="margin:2.25rem auto;max-width:600px;">
<img src="/blog/interactive-slides-app/02-connect.webp" alt="חלון Connect your AI: למה לחבר AI. Interactive Slides חינמי, וה־AI שייך לחברות כמו Google, Anthropic ו־OpenAI. שלוש נקודות: Free to start, ל־Gemini יש מסלול חינמי בלי כרטיס אשראי; Private, המפתח והמצגות נשארים בדפדפן ונשלחים רק ל־AI שבחרתם; In your control, אתם קובעים תקרת הוצאה. כפתור Get started." width="1180" height="940" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
</figure>

**מפתח חינמי של Gemini, בערך שלוש דקות:**

1. נכנסים ל־**[aistudio.google.com/apikey](https://aistudio.google.com/apikey)** עם חשבון Google פרטי.
2. בפעם הראשונה מאשרים את התנאים, ו־Google יוצרת פרויקט ומפתח. אם אין מפתח, לוחצים **Create API key**.
3. מעתיקים את המפתח.
4. חוזרים ל־Interactive Slides: **Connect your AI** › **Google Gemini**, מדביקים, ולוחצים **Connect**. האפליקציה בודקת את המפתח, מציעה מודלים, ו־**Test and save** מסיים.

**כדאי לדעת על המסלול החינמי:** יש מכסה יומית, ומצגת שלמה לוקחת עשרות בקשות, אז ביום עמוס אולי תצטרכו לחכות. ובמסלול החינמי Google עשויה להשתמש במה שאתם שולחים כדי לשפר את המוצרים שלה, אז **אל תדביקו שמות של תלמידים, ציונים או פרטים אישיים.** חומר של שיעור זה בסדר.

רוצים את המצגות הכי טובות? מפתח של Claude, בתשלום לפי שימוש. בחלון יש מדריך קצר לכל ספק, גם בעברית.

### שלב 3: מתארים את השיעור

בדף הבית כותבים מה השיעור. אפשר בעברית, אבל אני כותב את הפרומפטים באנגלית ומבקש שהשקפים יהיו בעברית. למשל:

```text
10th grade physics, 45 minutes: why you float without effort in the Dead Sea.
Open with a cube floating in a 3D tank. Let students drag the cube's density
and the liquid's density and watch it float or sink, with arrows for weight
and buoyant force. End with a prediction question.
```

- **Add material**: אפשר לצרף PDF, סיכום או תמונה של הלוח, והמצגת תתבסס עליהם.
- **Deck language**: בוחרים שפה מתוך 19, או כותבים כל שפה אחרת. מצגת בעברית מתהפכת לימין־לשמאל.
- **Slides**: כמה שקפים.

ולוחצים **Let’s generate**. התוכנית מוכנה בערך תוך חצי דקה.

### שלב 4: התוכנית, לפני שמשהו נבנה

לפני שנבנה שקף אחד, מקבלים תוכנית: כותרת ונקודות לכל שקף, ואיזה רכיב יהיה בו (סימולציה, גרף, שאלת חיזוי, תרשים שלבים).

<figure style="margin:2.25rem 0;">
<img src="/blog/interactive-slides-app/03-outline.webp" alt="מסך התוכנית של מצגת על עקרון פסקל בעברית: שבעה שקפים עם כותרת, תיאור קצר וסוג רכיב לכל אחד, למשל Simulation, Step diagram, Formula walkthrough ו־Predict, then reveal. למעלה בחירה בין התוכנית לבין מסלול חלופי. מימין תצוגה של המצגת כמו שתיראה. למטה Theme: Teach וכפתור Build 7 slides." width="1600" height="934" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">התוכנית. כאן משנים כותרות, מזיזים שקפים, מחליפים רכיב ובוחרים ערכת עיצוב. צולם במצב התרגול של האפליקציה, שבו ה־AI מדומה עם המצגת לדוגמה.</figcaption>
</figure>

כאן הכי זול לשנות דברים:

- **לערוך** כותרות ונקודות.
- **לגרור** שקפים לסדר אחר, להוסיף או למחוק.
- **להחליף רכיב**: נגיד, גרף במקום סימולציה.
- **לבחור מסלול חלופי**: ה־AI מציע גם גישה אחרת לאותו שיעור, ואפשר לעבור אליה בלחיצה.
- **לבחור ערכת עיצוב.** ברירת המחדל, Teach, היא המראה של [teach.tom-cohen.com](https://teach.tom-cohen.com).

כשהתוכנית טובה, לוחצים **Build**.

### שלב 5: הבנייה, והבדיקות

השקפים נבנים חמישה בכל פעם. ליד כל אחד רואים איפה הוא עומד: בתור, בבנייה, בדיקת מספרים, מוכן. שקף מוכן אפשר כבר לפתוח בזמן שהשאר נבנים, ו־**Stop** עוצר ושומר את מה שגמור.

<figure style="margin:2.25rem 0;">
<img src="/blog/interactive-slides-app/04-build.webp" alt="מסך הבנייה: Building slide 5 of 7 עם פס התקדמות וכפתור Stop. ברשימה השקפים 1 עד 4 מסומנים Ready, שקף 5 Checking design ו־6 ו־7 Building. מימין השקפים מופיעים אחד אחד, ולמטה יומן Build checks עם בדיקות שעברו, למשל F1 100 N, d1 50 mm, d2 200 mm נותן F2 1,600 N." width="1600" height="934" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">הבנייה. למטה, יומן הבדיקות: כל נוסחה רצה על ערכים שחושבו ביד. גם זה ממצב התרגול.</figcaption>
</figure>

כל שקף עובר שני סוגי בדיקות לפני שאתם רואים אותו:

- **בדיקת מספרים.** כל נוסחה רצה על ערכים שחושבו ביד. נכשלה? ה־AI מתקן ובודק שוב. יומן הבדיקות מראה כל בדיקה, עם הקלט והפלט.
- **בדיקת עיצוב.** השקף מצולם, ונבדק אם טקסט בורח מהשקף, אם יש טקסט על טקסט, אם הטקסט קטן מדי או חסר ניגודיות.

### שלב 6: עורכים עם AI

לוחצים על משהו בשקף ומבקשים בצ׳אט, למשל: "תן לצפיפות להגיע עד 2000".

השינוי מגיע כ**הצעה**, לא כעובדה. השקף מראה לפני ואחרי (מחזיקים B כדי לראות את המקור), הכרטיס מפרט מה משתנה ומריץ שוב את הבדיקות, ו־**Apply** מחיל את השינוי. לא אהבתם? Ctrl+Z (או Cmd+Z במק).

<figure style="margin:2.25rem 0;">
<img src="/blog/interactive-slides-app/05-editor.webp" alt="העורך עם המצגת לדוגמה בעברית. במרכז השקף להרים מכונית ביד אחת: גרף עמודות של כוח הדחיפה, כוח ההרמה ומשקל המכונית, שלושה כרטיסי ערכים ומחוונים לכוח ולקטרי הבוכנות. משמאל לשוניות Insert ו־Format עם רכיבים להוספה. מימין חלון Assistant לצ׳אט. למעלה Overview, שורת חיפוש עם Ctrl K, שפה, ערכת עיצוב, Share ו־Present." width="1600" height="1000" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">העורך. משמאל מוסיפים רכיבים, במרכז השקף, ומימין הצ׳אט עם ה־AI.</figcaption>
</figure>

כמה דברים שכדאי להכיר:

- **This slide only**, מעל הצ׳אט, קובע אם הבקשה נוגעת לשקף הזה או לכל המצגת.
- **כרטיס הערכים** משנה טווחים וערכי התחלה של סימולציה בלי AI בכלל.
- **Translate deck**, דרך כפתור השפה: מתרגמים את כל המצגת לשפה אחרת, כהצעה אחת.

### שלב 7: עורכים ביד

לא חייבים AI כדי לשנות שקף. לוחצים פעמיים על טקסט וכותבים, כמו במסמך. Ctrl+B ו־Ctrl+I עובדים, ונוסחה נפתחת בעורך משוואות ויזואלי: `/` עושה שבר, `^` חזקה, ויש כפתורים לשורש, ל־π, לאותיות יווניות וליחידות.

בלשונית **Insert** מוסיפים בלוקים (טקסט, רשימה, משוואה, טבלה, תמונה, וידאו), פריטים חופשיים בכל מקום בשקף (תיבת טקסט, צורה, חץ, קו), ורכיבים אינטראקטיביים (סימולציה, גרף, שאלה, תרשים שלבים, סידור שורות). אפשר גם להדביק או לגרור תמונה ישר לשקף. כל שינוי ביד הוא שלב אחד שמתבטל ב־Ctrl+Z, וה־AI רואה אותו בפעם הבאה שתבקשו ממנו משהו.

### שלב 8: ערכות עיצוב וקיצורי מקלדת

יש **11 ערכות עיצוב**: נייר, לוח גיר, טרמינל, שרטוט טכני, ניגודיות גבוהה ועוד. לוחצים על שם הערכה בסרגל העליון, ורואים את השקף שלכם בכל אחת לפני שבוחרים.

<figure style="margin:2.25rem 0;">
<img src="/blog/interactive-slides-app/06-themes.webp" alt="חלון Choose a theme: אותו שקף על המכבש ההידראולי ב־11 ערכות עיצוב, Teach, Notebook, Paper, Midnight, Blueprint, Chalkboard, Lab, Playful, Terminal, Journal ו־High contrast, לכל אחת פלטת צבעים, תיאור קצר והגופנים שלה." width="1600" height="1160" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
</figure>

ומי שאוהב מקלדת:

| קיצור | מה הוא עושה |
|---|---|
| Ctrl+K (במק Cmd+K) | שורת פקודות לכל דבר: פעולה, שקף, בדיקת עיצוב |
| R | Remix: השקף בפריסות אחרות, כהצעה |
| G | Overview: כל המצגת במבט אחד, מחולקת לפרקים |
| ← → | צעד אחורה וקדימה בשקף |
| Ctrl+Z | ביטול |

<figure style="margin:2.25rem auto;max-width:700px;">
<img src="/blog/interactive-slides-app/07-palette.webp" alt="שורת הפקודות: Type a command or a slide. פעולות: Remix the layout עם R, Overview עם G, Ask AI, Present from this slide, Present from the start, Run design check על השקף ועל כל המצגת. מתחת, Go to slide עם רשימת השקפים בעברית." width="1400" height="1340" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
</figure>

### שלב 9: מציגים, עם הטלפון כשלט

**Present** פותח מסך מלא. B מחשיך את המסך, ומספר ואחריו Enter קופץ לשקף.

**Presenter view** פותח חלון למציג: טיימר, השקף הנוכחי עם הצעדים שעוד יבואו, השקף הבא, ערכים מהירים לסימולציה, והערות שאפשר להגדיל.

והחלק שאני הכי אוהב: **Phone remote**. לוחצים, מופיע קוד QR, סורקים אותו עם המצלמה של הטלפון, והטלפון הופך לשלט: הצעד הבא, ההערות שלכם לשקף הזה, השקף הבא, טיימר, ואפילו כפתורים שמזיזים את הסימולציה על הלוח.

<figure style="margin:2.25rem 0;">
<img src="/blog/interactive-slides-app/09-remote.webp" alt="משמאל החלון Present with your phone: קוד QR (מטושטש כאן), קישור interactiveslides.app/remote, כפתור Copy link, קוד קצר (מטושטש), והערה שכל מי שסורק את הקוד יכול לשלוט בשקפים ולכן כדאי לחבר מחלון המציג. מימין מסך הטלפון: Remote, עקרון פסקל, מחובר למקרן, השקף הנוכחי, כפתורי Back ו־Next step, ערכים מהירים של 200, 300 ו־400 מילימטר, Say now עם ההערה לשקף, והשקף הבא." width="1600" height="806" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
<figcaption style="margin-top:12px;font-size:15px;line-height:1.7;">משמאל החיבור, מימין הטלפון. הקוד מטושטש כאן, כי הוא מאפשר לשלוט במצגת.</figcaption>
</figure>

כל מי שסורק את הקוד יכול להזיז את השקפים. אם תחברו מהמסך המלא, הקוד יופיע על המקרן מול כל הכיתה. לכן עדיף לחבר מחלון המציג, שרק אתם רואים.

### שלב 10: משתפים ומייצאים

הכול בתפריט **Share**:

<figure style="margin:2.25rem auto;max-width:640px;">
<img src="/blog/interactive-slides-app/08-share.webp" alt="תפריט Share: Share link (hosted viewer), HTML you can edit לעריכה, הצגה ושמירה בלי שרת, HTML for students לצפייה בלבד שעובד בלי אינטרנט, PDF של הצעד האחרון בכל שקף, Images PNG או JPG, ו־PowerPoint כתמונות." width="1380" height="760" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;border:1px solid rgba(224,208,193,.13);" />
</figure>

| מה | למה זה טוב |
|---|---|
| **Share link** | לינק לסטודנטים. בטלפון מחליקים בין שקפים והמחוונים עובדים, ואפשר להוסיף למסך הבית ולצפות גם בלי אינטרנט. |
| **HTML you can edit** | כל העורך בקובץ אחד. על זה בשלב הבא. |
| **HTML for students** | קובץ אחד לצפייה בלבד, שעובד בלי אינטרנט. |
| **PDF** | לפי הצעד האחרון של כל שקף, למי שלומד מנייר. |
| **Images** | PNG או JPG לכל שקף, או לכל צעד. |
| **PowerPoint** | כל שקף כתמונה, עם ההערות שלכם. הסימולציות הופכות לתמונות סטטיות והטקסט לא ניתן לעריכה. |

### שלב 11: שומרים עותק

**חשוב:** המצגות נשמרות בדפדפן שלכם, לא בשרת. ניקיתם את נתוני הדפדפן או עברתם למחשב אחר? הן לא שם. אז אחרי כל מצגת שחשובה לכם, **Share** › **HTML you can edit**.

הקובץ הזה מיוחד: הוא כולל את כל העורך. המצגת, התמונות, היסטוריית השינויים והקוד שעורך אותם, הכול בקובץ HTML אחד. לוחצים עליו פעמיים, הוא נפתח בדפדפן בלי שרת ובלי אינטרנט, וממשיכים לערוך ולהציג. **Save** (או Ctrl+S) כותב את המצגת בחזרה לתוך אותו קובץ: בכרום וב־Edge הוא שומר עליו במקום, ובספארי ובפיירפוקס מוריד עותק מעודכן. וגם אם סגרתם בלי לשמור, השינויים מחכים בדפדפן בפעם הבאה שתפתחו את הקובץ.

הצ׳אט עם ה־AI, הייצוא, הלינק לשיתוף והשלט בטלפון נשארים באתר. רוצים אותם שוב? מעלים את הקובץ חזרה, כמו בשלב האחרון למטה.

---

## דרך 2: ה־Skills, בסוכן AI שלכם

מעדיפים לעבוד בסוכן שלכם, על המנוי שלכם? ה־Skills הם ההוראות שהדשבורד משתמש בהן: איך מתכננים שיעור, איך כותבים שקף ברור, איך בונים סימולציה עם מספרים שנבדקים, תלת־ממד, עברית מימין לשמאל, ועוד. 19 Skills, ואיתם מנוע השקפים, בחינם.

### שלב 1: מורידים ומתקינים

מורידים מהכרטיס **Prefer your own AI agent?** בדף הבית, או ישר: [interactive-slides-skills.zip](https://interactiveslides.app/interactive-slides-skills.zip).

הכי פשוט: לתת לסוכן להתקין. ב־Claude Code:

```text
Download https://interactiveslides.app/interactive-slides-skills.zip and unzip it.
Copy every folder inside interactive-slides-skills/ into ~/.claude/skills/.
Then run npm install in ~/.claude/skills/interactive-slides/engine.
Tell me when it's done and list the skills you installed.
```

ביד, לפי ה־README שבקובץ:

- **Claude Code**: מעתיקים את כל התיקיות לתוך `~/.claude/skills/` (לכל הפרויקטים), או `.claude/skills/` בפרויקט אחד.
- **Codex וסוכנים אחרים**: `~/.agents/skills/`, או התיקייה שהסוכן שלכם קורא ממנה Skills.
- פעם אחת מתקינים את המנוע: `cd ~/.claude/skills/interactive-slides/engine && npm install` (צריך Node 22 ומעלה).
- ל־PDF ול־PowerPoint צריך Google Chrome במחשב.

### שלב 2: מבקשים מצגת

בשיחה רגילה:

```text
Use the interactive-slides skill. Make an interactive deck in Hebrew on
Archimedes' principle for 10th grade: a 3D tank where students drag the
cube's density and the liquid's density and watch it float or sink.
```

הסוכן עובד כמו הדשבורד: קודם שואל כמה שאלות (כיתה, שפה, כמה שקפים, אם צריך PDF), אחר כך כותב תוכנית ו**עוצר** כדי שתאשרו אותה, ורק אז בונה, בודק את המספרים, מצלם כל שקף ומתקן.

בסוף מקבלים:

| קובץ | מה עושים איתו |
|---|---|
| `deck.html` | מציגים. עובד בלי אינטרנט, גם בטלפון. |
| `deck.editable.html` | לוחצים פעמיים ועורכים ביד, בלי שרת. וזה הקובץ שמעלים לדשבורד. |
| `deck.pptx` | PowerPoint: תמונה לכל שקף, עם ההערות. |
| `deck.json` | המצגת עצמה. בה ממשיכים לעבוד עם הסוכן. |

אפשר לנסות את ה־Skills גם בצ׳אט רגיל באתר, אבל זה פחות אמין: הם צריכים להריץ קוד, להתקין את המנוע ולפעמים גם Chrome, ולא כל צ׳אט יכול. בסוכן שרץ במחשב שלכם זה עובד הכי טוב.

---

## ומשם, חזרה לדשבורד

וזה החלק שמחבר את הכול: לא משנה איפה הכנתם את המצגת, אפשר להמשיך איתה בדשבורד.

נכנסים ל־**My decks**, לוחצים **Open file** (או גוררים את הקובץ לדף), ובוחרים:

- `deck.editable.html` מה־Skills, או קובץ **HTML you can edit** מהדשבורד: המצגת חוזרת עם ההיסטוריה והתמונות.
- `deck.html` או `deck.json` מה־Skills: נפתחים כמצגת חדשה.

ומשם ממשיכים כרגיל: עורכים עם ה־AI בצ׳אט, מחליפים ערכת עיצוב, מציגים עם הטלפון ומשתפים לינק. אתם לא נעולים על אף אחת מהדרכים.

## איך זה חינם, בלי הרשמה

בקצרה, כי זה החלק שאני הכי גאה בו:

- **ה־AI רץ אצלכם בדפדפן.** המפתח נשמר מוצפן בדפדפן שלכם, והבקשות הולכות ישר לספק שבחרתם, לא דרכי. בגלל זה אין לי עלות, ואין לכם מנוי.
- **המצגות נשמרות אצלכם.** בדפדפן, לא בשרת. לכן אין חשבון, ולכן חשוב לשמור עותק.
- **הקוד של השקפים רץ בארגז חול.** ה־AI כותב קוד אמיתי, אז כל שקף רץ בחלון מבודד, על דומיין נפרד, ולא יכול לגעת במפתח שלכם או בשאר האתר.
- **הקובץ שעורך את עצמו.** ה־HTML שאפשר לערוך נושא בתוכו את כל העורך, ולכן הוא עובד בלי שרת.

## כשמשהו לא עובד

| רואים | עושים |
|---|---|
| Quota exceeded, או שהמכסה נגמרה ב־Gemini | נגמרו הבקשות החינמיות של היום. מחכים למחר, מחברים AI נוסף, או מפעילים חיוב ב־AI Studio. |
| "We are sorry, but you do not have access to Google AI Studio" | חשבון של בית ספר שהמנהל חסם. משתמשים בחשבון Google פרטי. |
| המצגות נעלמו | הן נשמרות בדפדפן: דפדפן אחר, חלון פרטי או ניקוי נתונים לא יראו אותן. פותחים את קובץ ה־HTML ששמרתם דרך My decks › Open file. |
| "no Interactive Slides deck was found in this file" | הקובץ לא נוצר ב־Interactive Slides. מעלים את `deck.editable.html`, `deck.html` או `deck.json`. |
| הסוכן כותב "Install the engine first" | מריצים את הפקודה שהוא מציג: `npm install` בתיקיית `engine`. |
| אין PDF או PowerPoint מה־Skills | חסר Google Chrome במחשב. מתקינים, או מעלים את `deck.editable.html` לדשבורד ומייצאים משם. |
| Save בקובץ מוריד עותק במקום לשמור | ספארי ופיירפוקס לא נותנים לאתר לכתוב לקובץ. בכרום וב־Edge הוא שומר במקום. |

## מה כדאי לזכור

- **הממשק באנגלית**, והמצגות בכל שפה.
- **שמרו עותק** של כל מצגת חשובה: Share › HTML you can edit.
- **במסלול החינמי של Gemini**, בלי פרטים אישיים של תלמידים.
- **PowerPoint הוא תמונות**: לעריכה, הקובץ שאפשר לערוך או הדשבורד.
- **תבדקו את המצגת לפני הכיתה.** המספרים נבדקים בקוד, אבל אתם המורים: עברו על הדוגמאות, על הניסוחים ועל מה שחשוב לכם שהכיתה תבין.

נסו את זה ב־[InteractiveSlides.app](https://interactiveslides.app), ותראו לי מה יצא לכם.
