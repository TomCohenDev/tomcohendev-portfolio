# Brief for nykma: "I stopped editing videos"

Cleaned up from Tom's dictation (2026-12-01). Hand this file to nykma's agent as the brief, and it writes `pitch.md`.
Brand: **tomcohen** (Tom talking about his own tool, like `queue/2026-11-28-tomcohen-matkon`). Talking head, Hebrew, vertical 9:16, about 35 seconds.

---

## For the agent writing the pitch

- **The reference video:** this one copies Tom's best TikTok so far (about 4,000 views, his most watched): **shkuf-14**, "אני הפסקתי להכין את המצגות שלי ב־Gamma, Google Slides או Canva" (`queue/2026-11-24-tomcohen-shkuf-14/`, 1:49, 20 scenes). Watch `shkuf-14-9x16.mp4` and read its README before you pitch. Keep its shape, and change only the topic:
  1. **The hook is one sentence, "I stopped using X, Y, Z".** Tom is full frame and the names pop on his chest, then get crossed out. Here the names are Adobe and CapCut.
  2. **The second line names the replacement straight away** ("היום אני בונה אותם עם Claude Code"). Here it's line 2: AI edits the videos.
  3. **Show the old way, then the new.** In shkuf-14, his static Google Slides deck greys out and the live interactive deck replaces it. Here: an editing timeline done by hand, greyed out, then nykma making the same cut.
  4. **Then a quick run through what it does**, each point on its own live screen, never a still.
  5. **A short reaction beat with Tom full frame** ("וואו, זה כל כך הרבה יותר נוח"). Here it's line 5, "the video you're watching? it edited it".
  6. **A proof line.** In shkuf-14: "3 courses, 58 decks". Here: Product Hunt.
  7. **The CTA points to comments**, and the video ends on it.
  - shkuf-14 is 1:49. This script is shorter because the dictation is shorter. If the pitch wants more length, it should come from showing more of the product in step 4, not from new claims.
- **Production rules:** follow "Talking-head tutorials" in `brands/tomcohen/notes.md`: the layout, the captions, Tom in the circle, the stickers and movement, no yellow, no end card.
- **Footage:** nykma itself, recorded from the real app (the desk, a render, the brand kit) and from nobodyknowsmyapp.com. Real recordings of Adobe's and CapCut's sites for the hook, crossed out in lilac, with no price the page doesn't show.
- **Claims:** only what's in the script below. The lines marked ⚠ need Tom's check before recording (see the end).

## Packaging first (the MrBeast way)

Decide the title and thumbnail before the edit, and build the video to deliver what they promise. The thinking:

- **The click is the first edit.** If the title and thumbnail don't stop the scroll, nothing after them matters. Pitch these first, and pitch the cut only once they're settled.
- **One simple, big idea that anyone gets in half a second.** Here it's "I stopped editing videos". Nobody needs to know what nykma is to want to click it.
- **The thumbnail shows and the title tells.** Each carries a different half of the idea, and neither repeats the other.
- **The first 3 seconds repeat the promise word for word.** Whoever clicked on "I stopped editing" hears "הפסקתי…" right away and sees Adobe and CapCut crossed out. If the opening drifts from the thumbnail, people leave.
- **Never a dead moment.** Something changes every 2–3 seconds: a cut, a sticker, a zoom, a new screen. Cut any line that doesn't push the promise forward.
- **Honest packaging only.** Watch time, not clicks, decides what gets pushed, and a thumbnail the video doesn't keep loses. No fake shocked face, no "free" with no "for personal use", no UI the app can't show.

### Title (Hebrew, under 50 characters)

| | Title | Why |
|---|---|---|
| **A (main)** | הפסקתי לערוך סרטונים. AI עושה את זה בשבילי | The hook that worked on shkuf-14, plus the payoff |
| B | את הסרטון הזה לא אני ערכתי | A curiosity gap; the video answers it at line 5 |
| C | ביי אדובי, ביי קאפקט | Short and sharp; works best next to cover 1 |

There's no "free" in the titles on purpose: it's true only for personal use, and the place to say that is line 2 of the video. It goes on TikTok as the first line of the caption, and on YouTube Shorts and Reels as the title.

### Thumbnail (its own composition, not a frame from the video)

nykma makes it separately: in the pitch, the "Thumbnail:" line, a `Thumb` component that's its own composition (`.claude/guides/thumbnail.md`), rendered with `bun run render <slug> --thumbnail`. The format is a 9:16 cover for TikTok, Reels and Shorts, with the subject and words in the middle half so the Instagram grid's 3:4 crop doesn't cut them.

Three concepts that each change one thing. The pitch suggests the one to start with:

1. **Crossed out (recommended, it matches title A).** Tom close up, a relieved half-smile, looking at the camera. Above him, "Adobe" and "CapCut" as text (not logos), crossed out with a lilac line. In big type: **"הפסקתי לערוך"**. Dark background, the lilac frame from the site.
2. **Before / after.** Top half: an editing timeline full of cuts, in grey. Bottom half: the finished video in nykma's desk, bright. In big type: **"AI ערך את זה"**. Tom small in a corner or not there at all.
3. **The proof.** Tom pointing at a phone that plays this video, with a "נערך ע״י AI" badge on it. In big type: **"לא אני ערכתי"**. Goes with title B.

The rules for all three:
- At most four words, readable at 160 px wide.
- Lilac and dark, no yellow (`brands/tomcohen/notes.md`).
- The nykma brand small.
- Tom's face from a still shot for the thumbnail (see below), not a blurry frame from the video.

**Testing:** YouTube's Test & Compare doesn't work on Shorts, and TikTok has no thumbnail test. So post with one cover, log the views in the Social Desk, and try another concept on the next video. Don't change the cover after it's posted.

**Shoot it at the same session:** after the take, 10 seconds of Tom still in front of the camera, a few expressions (relieved, smiling, pointing down and to the side). That gives the thumbnail its face.

## The script

| # | Line (Hebrew, to say) | On screen |
|---|---|---|
| 1 | הפסקתי להשתמש באדובי, בקאפקט, ובכל כלי עריכת וידאו. | Adobe and CapCut (real recordings of their sites) springing in and getting crossed out |
| 2 | היום AI עורך לי את הסרטונים, והוא עושה עבודה מטורפת. ⚠ ולשימוש אישי, זה בחינם. | Before and after, as in shkuf-14: a timeline edited by hand greys out, then nykma's real renders cut fast; a "₪0" sticker on "בחינם" |
| 3 | הכלי נקרא nykma, ראשי תיבות של Nobody Knows My App. | The nykma logo; "Nobody Knows My App" typed out, the initials lighting up |
| 4 | מורידים אותו למחשב, מחברים אליו את הסוכן שלכם, כמו Claude Code, ומתחילים לערוך. | The download commands on nobodyknowsmyapp.com; a terminal with Claude Code running nykma |
| 5 | הסרטון שאתם רואים עכשיו? הוא ערך אותו. | The desk, open on **this** video's timeline |
| 6 | הוא עורך טוקינג הד כמו זה, סרטוני מוצר, וכמעט כל סוג של סרטון. | Quick cuts: a talking-head reel, a product ad, a third kind |
| 7 | ואם בא לכם לשנות משהו, הוא פותח דאשבורד ואתם משנים בעצמכם. | The desk: a small change made by hand, the preview updating |
| 8 | ⚠ הוא הגיע למקום העשרים ב־Product Hunt, ⚠ והוא מתעדכן כל הזמן. | "#20 Product Hunt" sticker; the changelog scrolling |
| 9 | רוצים לינק ומדריך? כתבו לי בתגובות. | Tom full frame; the video ends on this line |

About 75 words, so about 35 seconds at the lidim pace.

## ⚠ Check before recording

1. **"Free" (line 2).** nykma is free only for personal and noncommercial use. A company, or a freelancer editing for clients, needs a licence ($199 a year, half price until 31 December 2026; `COMMERCIAL.md`). It also needs an AI subscription to connect. That's why the script says "free for personal use" and not "completely free". Saying "completely free" would mislead every business owner watching.
2. **Product Hunt #20 (line 8).** Nothing in the repos records the rank. Say which list it was (of the day? the week?) and keep a screenshot. If it was #20 of the day, the line can say "מקום עשרים ביום שלו".
3. **"Updates every day" (line 8).** `CHANGELOG.md` has updates on 20 of the 32 days from 31 October to 1 December, so the line says "all the time". If you'd rather give the real number: "עשרים ימים של עדכונים בחודש האחרון".

## What changed from the dictation

- **Cut "already used in the industry".** nykma's brand file says it has no users or customers it can name. The changelog says one company asked for a licence on 1 December. If that turns into a sale and you want to say it, the line is "וחברה ראשונה כבר קנתה רישיון".
- **One CTA, at the end.** The dictation had three versions mid-video ("דברו איתי", "תגיבו", "קישור בתגובות"). I kept "כתבו לי בתגובות" and moved it to the end.
- "כל עריכת וידאו" became "כמעט כל סוג של סרטון", because "any video" is more than you can show.
- "הכלי הזה פותר כל כך הרבה בעיות" was cut. Lines 6 and 7 show the problems it solves.
- Reordered: hook, what it is, how to start, proof that it's real (this video), what it does, Product Hunt, CTA.

## Related

`drafts/video/nykma-free-editing.md` (2026-11-28) covers the same topic in a longer tutorial, about 75 seconds with the site, Blender and ElevenLabs. This one is the short version, built like the 4,000-view video.
