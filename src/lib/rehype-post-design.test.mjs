// Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import { rehypeHeadingIds } from "@astrojs/markdown-remark";
import rehypePostDesign, { resolveDesign } from "./rehype-post-design.mjs";

async function render(md, frontmatter = {}, path = "/repo/src/pages/blog/post.md") {
  const file = await unified()
    .use(remarkParse).use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeHeadingIds).use(rehypePostDesign)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process({ value: md, path, data: { astro: { frontmatter: { ...frontmatter } } } });
  return { html: String(file), fm: file.data.astro.frontmatter };
}
const steps = (n, word = "שלב") => Array.from({ length: n }, (_, i) => `## ${word} ${i + 1}: title ${i + 1}\n\ntext ${i + 1}\n`).join("\n");

test("resolveDesign: default, step guides, explicit choice", () => {
  assert.equal(resolveDesign({}, 0), "magazine");
  assert.equal(resolveDesign({}, 2), "magazine");
  assert.equal(resolveDesign({}, 3), "route");
  assert.equal(resolveDesign({ design: "binder" }, 9), "binder");
  assert.equal(resolveDesign({ design: "nonsense" }, 0), "magazine");
});

test("writes design and accent into the frontmatter", async () => {
  assert.deepEqual((await render("## A\n\nx")).fm.design, "magazine");
  assert.equal((await render("## A\n\nx")).fm.accent, "purple");
  assert.equal((await render("## A\n\nx", { accent: "yellow" })).fm.accent, "yellow");
  assert.equal((await render("## A\n\nx", { accent: "red" })).fm.accent, "purple");
});

test("wraps each ## with what follows it; the intro stays outside", async () => {
  const { html } = await render("intro\n\n## One\n\na\n\n<figure><img src=\"x.webp\" alt=\"\"></figure>\n\n## Two\n\nb", { design: "route" });
  assert.match(html, /^<p>intro<\/p>\s*<section class="post-section"[^>]*><h2 id="one">One<\/h2>\s*<p>a<\/p>\s*<figure>/);
  assert.match(html, /<\/figure>\s*<\/section>\s*<section class="post-section"[^>]*><h2 id="two">/);
});

test("tables get a wrapper and a label on every cell", async () => {
  const { html } = await render("## T\n\n| Part | Price |\n|---|---|\n| Server | $6 |");
  assert.match(html, /<div class="tbl"><table>/);
  assert.match(html, /<td data-label="Part">Server<\/td>\s*<td data-label="Price">\$6<\/td>/);
});

test("raw HTML tables are left exactly as written", async () => {
  const raw = '<div class="article-table"><table><thead><tr><th>A</th></tr></thead><tbody><tr><td>1</td></tr></tbody></table></div>';
  const { html } = await render("## T\n\n" + raw);
  assert.ok(html.includes(raw));
  assert.doesNotMatch(html, /class="tbl"/);
});

test("code blocks get a bar with the language and a copy button", async () => {
  const { html } = await render("## C\n\n```bash\nls\n```\n\n```\nplain\n```");
  assert.match(html, /<div class="code"><div class="code-bar"><span>bash<\/span><button type="button" class="code-copy">/);
  assert.match(html, /<div class="code"><div class="code-bar"><span><\/span><button/);
});

test("[!TIP] and [!PULL] become a callout and a pull quote; a plain > stays", async () => {
  const { html } = await render("## Q\n\n> [!TIP] Good to know\n> Body text.\n\n> [!PULL]\n> Big line.\n\n> A plain quote.");
  assert.match(html, /<aside class="callout"><p class="callout-title">Good to know<\/p><p>Body text.<\/p><\/aside>/);
  assert.match(html, /<blockquote class="pull"><p>Big line.<\/p><\/blockquote>/);
  assert.match(html, /<blockquote>\s*<p>A plain quote.<\/p>\s*<\/blockquote>/);
});

test("task lists become checklists with one hit target per row", async () => {
  const { html } = await render("## L\n\n- [ ] first\n- [x] second");
  assert.match(html, /<ul class="contains-task-list task-list">/);
  assert.match(html, /<li class="task-list-item"><label><input type="checkbox"><span class="txt">first<\/span><\/label><\/li>/);
  assert.match(html, /<input type="checkbox" checked>/);
  assert.doesNotMatch(html, /disabled/);
});

test("an all-italic closing paragraph becomes a footnote", async () => {
  const { html } = await render("## End\n\ntext\n\n*Checked on 9 November.*");
  assert.match(html, /<p class="footnote"><em>Checked on 9 November.<\/em><\/p>/);
});

test("files outside src/pages/blog are left alone", async () => {
  const { html, fm } = await render("## A\n\nx", {}, "/repo/src/pages/news/x.md");
  assert.doesNotMatch(html, /section/);
  assert.equal(fm.design, undefined);
});

test("binder: rotating colors, a card under each tab, numbered ###", async () => {
  const { html } = await render("## A\n\na\n\n### 1. First thing\n\nx\n\n## B\n\nb", { design: "binder" });
  assert.match(html, /<section class="post-section" style="--c: var\(--purple\)"><h2 id="a">A<\/h2><div class="card"><p>a<\/p>/);
  assert.match(html, /<h3 id="1-first-thing"><span class="n" aria-hidden="true">1<\/span><span>First thing<\/span><\/h3>/);
  assert.match(html, /style="--c: var\(--yellow\)"><h2 id="b">B<\/h2><div class="card">/);
});

test("magazine: numbered headings, underlined headings, titled lists", async () => {
  const { html } = await render("## 1. First lesson\n\n- **Title one,** rest one\n- **Title two:** rest two\n\n## Plain\n\n- **only** bold\n- not bold");
  assert.match(html, /<h2 id="1-first-lesson" class="numbered"><span class="num">1<\/span><span class="ht">First lesson<\/span><\/h2>/);
  assert.match(html, /<ul class="titled">\s*<li><div><span class="item-title">Title one<\/span>rest one<\/div><\/li>/);
  assert.match(html, /<span class="item-title">Title two<\/span>rest two/);
  assert.match(html, /<h2 id="plain"><span class="ht">Plain<\/span><\/h2>/);
  assert.doesNotMatch(html.split("plain")[1], /titled/);
});

test("route: steps are wrapped, numbered and listed in the frontmatter", async () => {
  const { html, fm } = await render(`## Before\n\nb\n\n${steps(3)}\n## After\n\nz`);
  assert.equal(fm.design, "route");
  assert.deepEqual(fm.steps, [
    { n: 1, id: "שלב-1-title-1", title: "title 1" },
    { n: 2, id: "שלב-2-title-2", title: "title 2" },
    { n: 3, id: "שלב-3-title-3", title: "title 3" },
  ]);
  assert.match(html, /<section class="post-section"[^>]*><h2 id="before">/);
  assert.match(html, /<div class="route"><section class="post-section step" data-step="1">/);
  assert.match(html, /<span class="stop" aria-hidden="true">1<\/span><span class="step-word">שלב 1 מתוך 3<\/span>title 1<\/h2>/);
  assert.match(html, /<button type="button" class="step-done" data-step="1" aria-pressed="false">סיימתי את שלב 1<\/button><\/section>/);
  assert.match(html, /<\/section><\/div>\s*<section class="post-section"[^>]*><h2 id="after">/);
});

test("route in English", async () => {
  const { html, fm } = await render(steps(3, "Step"), { lang: "en" });
  assert.equal(fm.design, "route");
  assert.match(html, /<span class="step-word">Step 2 of 3<\/span>title 2/);
  assert.match(html, />Done with step 2<\/button>/);
});
