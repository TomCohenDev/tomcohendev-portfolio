#!/usr/bin/env node
/**
 * Builds the two ORT course PDFs, the course brochure and the syllabus (public/ort/), from the same content as the
 * course page. They name no date, day or time (Tom asked). Needs Google Chrome and a network for the font.
 *
 *   node --experimental-strip-types scripts/ort-syllabus.mjs [folder for page previews]
 */
import { readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import { syllabus, skills, audience, projectExamples } from "../src/components/course/content.ts";

const root = new URL("../", import.meta.url);
const logo = `data:image/png;base64,${readFileSync(new URL("public/ort/logo.png", root)).toString("base64")}`;
const photo = `data:image/jpeg;base64,${readFileSync(new URL("public/ort/kfar-saba.jpg", root)).toString("base64")}`;
const page = "https://tomcohen.dev/courses/business-automation-ort";

const gains = [
  ["אוטומציה לתהליך שלכם", "בונים אב־טיפוס עובד לתהליך אחד אמיתי מהעבודה."],
  ["פחות עבודה ידנית", "לידים, מיילים ומסמכים עוברים בין המערכות בלי העתקה והדבקה."],
  ["AI שעובד בשבילכם", "ממיין פניות, שולף פרטים, מסכם ומנסח טיוטות תשובה."],
  ["שליטה בתוצאה", "יודעים איפה אדם מאשר, מה קורה כשמשהו נשבר ומתי לא לסמוך על AI."],
  ["מספרים שאפשר להראות", "מודדים זמן, טעויות ועלות, לפני ואחרי."],
  ["הצעד הבא", "יוצאים עם דמו, תיעוד ותוכנית ל־30 הימים הבאים."],
];
const stages = [
  ["#d9a800", 0, 2],
  ["#0089cc", 2, 6],
  ["#c21fa0", 6, 8],
  ["#0f9d8a", 8, 10],
];
const colorOf = (i) => stages.find(([, from, to]) => i >= from && i < to)[0];
const list = (items, attrs = "") => `<ul${attrs}>${items.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const sheet = (body, n) => `<section class="page">
  <header><img src="${logo}" alt="מכללות אורט"><span>קורס אוטומציה עסקית עם AI</span></header>
  <main>${body}</main><footer><span>מכללת אורט כפר סבא, השרון 3</span><span>${n}</span></footer></section>`;
const sessions = (from, to) =>
  syllabus
    .slice(from, to)
    .map(
      (s, k) => `<article style="--c:${colorOf(from + k)}"><div class="n">${from + k + 1}</div><div>
        <h3>${s.topic}</h3><p>${s.summary}</p>${list(s.points)}<p class="result"><b>בסוף המפגש:</b> ${s.result}</p></div></article>`,
    )
    .join("");

const style = `
@page { size: A4; margin: 0; }
* { margin: 0; padding: 0; box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font: 10.5pt/1.5 "Noto Sans Hebrew", sans-serif; color: #061c3a; }
h1, h2, h3, .n, .big { font-stretch: 68%; font-weight: 800; line-height: 1.05; }
ul { list-style: none; }
.page { width: 210mm; height: 297mm; overflow: hidden; display: flex; flex-direction: column; break-after: page; position: relative; }
.page header, .page footer { display: flex; justify-content: space-between; align-items: center; padding: 0 16mm; color: #3f5273; font-weight: 600; font-size: 9pt; }
.page header { height: 22mm; flex: none; border-bottom: 1.2mm solid; border-image: linear-gradient(to left, #670969, #c21fa0, #00a1ed) 1; }
.page header img { height: 11mm; }
.page footer { height: 14mm; flex: none; margin-top: auto; border-top: 1px solid #dbe6f2; }
.page main { padding: 9mm 16mm 0; }
h2 { font-size: 24pt; color: #00326a; margin-bottom: 4mm; }
.cover { background: linear-gradient(200deg, #04152e, #00326a 65%, #0a4a8f); color: #fff; }
.cover .top { background: #fff; padding: 9mm 16mm; }
.cover .top img { height: 18mm; }
.cover .mid { padding: 34mm 16mm 0; }
.cover h1 { font-size: 66pt; line-height: .96; }
.cover h1 em { font-style: normal; color: #fbd550; }
.cover .sub { font-size: 16pt; margin-top: 8mm; max-width: 140mm; color: #e3efff; }
.cover .facts { margin-top: auto; display: grid; grid-template-columns: repeat(4, 1fr); padding: 10mm 16mm; border-top: 1px solid rgb(255 255 255 / .2); }
.cover .big { font-size: 40pt; color: #fbd550; display: block; }
.cover .stripe { height: 7mm; background: linear-gradient(to left, #670969, #c21fa0, #00a1ed); }
.cover svg { position: absolute; left: 14mm; top: 58mm; width: 34mm; }
.gains { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; margin-bottom: 8mm; }
.gains li { background: #eef7fd; border-top: 1.2mm solid #00a1ed; border-radius: 3mm; padding: 4mm 5mm; }
.gains h3 { font-size: 15pt; color: #00326a; margin-bottom: 1mm; }
.map { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm 4mm; }
.map li { display: flex; align-items: center; gap: 3mm; padding: 2.5mm 4mm; border-radius: 2.5mm; background: #061c3a; color: #fff; border-inline-start: 2mm solid var(--c); font-weight: 600; font-size: 10pt; }
.map b { font-size: 17pt; font-stretch: 68%; min-width: 6mm; color: #fbd550; }
article { display: grid; grid-template-columns: 13mm 1fr; gap: 3mm; padding: 2.4mm 0; border-bottom: 1px solid #dbe6f2; font-size: 9pt; line-height: 1.4; }
article:last-child { border: 0; }
.n { font-size: 27pt; color: var(--c); }
article h3 { font-size: 14pt; color: #00326a; margin-bottom: .6mm; }
article ul { columns: 2; column-gap: 6mm; margin: 1.2mm 0; }
article li { break-inside: avoid; padding-inline-start: 3.5mm; position: relative; }
article li::before { content: ""; position: absolute; inset-inline-start: 0; top: .55em; border: 1mm solid transparent; border-top: 1.6mm solid var(--c); }
.result b { color: #00326a; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; margin-bottom: 7mm; }
.box { background: #eef7fd; border-radius: 3mm; padding: 5mm 6mm; }
.box h3, .h3 { font-size: 15pt; color: #00326a; margin-bottom: 2mm; }
.bul li { padding: 1.8mm 0; border-top: 1px solid #cfe2f3; }
.where { display: flex; gap: 6mm; align-items: center; margin-bottom: 7mm; }
.where img { width: 75mm; border-radius: 3mm; }
.cta { display: block; background: #00326a; color: #fff; border-radius: 3mm; padding: 6mm; text-align: center; text-decoration: none; border-bottom: 2mm solid #c21fa0; }
.cta b { display: block; font-size: 20pt; font-stretch: 68%; color: #fbd550; }
`;

const doc = (title, pages) => `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><title>${title}</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Hebrew:wdth,wght@62.5..100,400..800&display=swap" rel="stylesheet">
<style>${style}</style></head><body>${pages}</body></html>`;

const cover = (kind) => `<section class="page cover">
  <div class="top"><img src="${logo}" alt="מכללות אורט"></div>
  <svg viewBox="0 0 120 260"><path d="M62 8l26 0-13 22z" fill="#e236b8"/><path d="M14 52l12 0 8 16 8-16 12 0-20 36z" fill="#fbd550"/><path d="M66 100l10 0 7 14 7-14 10 0-17 30z" fill="#00a1ed"/><path d="M10 140l16 0 11 22 11-22 16 0-27 50z" fill="#e236b8"/><path d="M70 196l12 0 8 16 8-16 12 0-20 36z" fill="#00a1ed"/></svg>
  <div class="mid">
    <h1>קורס<br>אוטומציה<br>עסקית <em>עם AI</em></h1>
    <p class="sub">בכיתה, במכללת אורט כפר סבא. בוחרים תהליך אמיתי מהעבודה, בונים לו אוטומציה עם Make ועם כלי AI, בודקים אותה ומציגים.</p>
    <p class="sub"><b>${kind}</b></p>
  </div>
  <div class="facts">
    <p><span class="big">10</span>מפגשים בכיתה</p><p><span class="big">40</span>שעות אקדמיות</p>
    <p><span class="big">1</span>פרויקט מהעבודה</p><p><span class="big">0</span>ניסיון בתכנות נדרש</p>
  </div>
  <div class="stripe"></div>
</section>`;

const cta = `<a class="cta" href="${page}"><b>מתעניינים בלימודים?</b>השאירו פרטים: <span dir="ltr">tomcohen.dev/courses/business-automation-ort</span></a>`;

const brochure = [
  cover("חוברת הקורס"),
  sheet(
    `<h2>מה תקבלו מהקורס</h2>
  <ul class="gains">${gains.map(([t, b]) => `<li><h3>${t}</h3><p>${b}</p></li>`).join("")}</ul>
  <h2>מפת הקורס</h2>
  <ul class="map">${syllabus.map((s, i) => `<li style="--c:${colorOf(i)}"><b>${i + 1}</b>${s.topic}</li>`).join("")}</ul>`,
    2,
  ),
  sheet(
    `<h2>למי הקורס מתאים</h2>
  <div class="cols">
    <div class="box"><h3>למי זה מתאים</h3><p>${audience[0].body}</p></div>
    <div class="box"><h3>מה מומלץ להביא</h3><p>מחשב נייד, ומנוי לפחות לאחד מסוכני ה־AI: Claude, OpenAI או Gemini. המנוי כרוך בעלות לפי תנאי הספק.</p>
      <h3 style="margin-top:4mm">תנאי קבלה</h3><p>לא נדרש ניסיון בתכנות. נדרשת שליטה בסיסית במחשב ויכולת לעבוד עם ממשקים באנגלית.</p></div>
  </div>
  <h3 class="h3">דוגמאות לפרויקטים</h3>${list(projectExamples, ' class="bul" style="margin-bottom:8mm"')}
  <div class="where"><img src="${photo}" alt=""><div><h3 class="h3">איפה לומדים</h3><p>מכללת אורט כפר סבא<br>השרון 3, כפר סבא<br>לימוד בכיתה</p></div></div>
  ${cta}`,
    3,
  ),
].join("");

const syllabusDoc = [
  cover("סילבוס"),
  sheet(`<h2>סילבוס: מפגשים 1–5</h2>${sessions(0, 5)}`, 2),
  sheet(`<h2>סילבוס: מפגשים 6–10</h2>${sessions(5, 10)}`, 3),
  sheet(`<h2>מה תדעו לעשות בסוף הקורס</h2>${list(skills, ' class="bul" style="margin-bottom:10mm"')}${cta}`, 4),
].join("");

const tmp = join(tmpdir(), "ort-course-pdf.html");
const files = [
  ["ort-ai-automation-course", "קורס אוטומציה עסקית עם AI", brochure],
  ["ort-ai-automation-syllabus", "קורס אוטומציה עסקית עם AI - סילבוס", syllabusDoc],
];
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({ viewport: { width: 794, height: 1123 } });
  for (const [name, title, pages] of files) {
    writeFileSync(tmp, doc(title, pages));
    await p.goto(pathToFileURL(tmp).href, { waitUntil: "networkidle" });
    await p.evaluate(() => document.fonts.ready);
    const over = await p.$$eval(".page:not(.cover)", (sheets) =>
      sheets.map((s) => Math.round(s.querySelector("main").getBoundingClientRect().bottom - s.querySelector("footer").getBoundingClientRect().top)),
    );
    console.log(name, "content past the footer, px per page:", over.join(" "));
    await p.pdf({ path: fileURLToPath(new URL(`public/ort/${name}.pdf`, root)), printBackground: true, preferCSSPageSize: true });
    if (process.argv[2]) {
      for (const [i, s] of (await p.$$(".page")).entries()) await s.screenshot({ path: `${process.argv[2]}/${name}-${i + 1}.png` });
    }
  }
} finally {
  await browser.close();
}
