# Post Designs Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Three post designs (Binder, Magazine, Route) chosen per post by frontmatter, with posts staying plain Markdown.

**Architecture:** A rehype plugin restructures each blog post's HTML at build time and writes the resolved design
into the frontmatter. `ArticleLayout.astro` reads it, renders the design's header pieces and one small client
script, and a new stylesheet styles all three designs.

**Tech Stack:** Astro 6 Markdown pipeline (unified, hast), plain CSS, vanilla JS, `node --test`.

**Spec:** `docs/superpowers/specs/2026-11-29-post-designs-design.md`

## Global Constraints

- Default design: `route` if 3+ `## שלב N:` / `## Step N:` headings, else `magazine`.
- `accent`: `purple | yellow | green | pink | sky`, default `purple`.
- Binder section colors rotate purple, yellow, green, pink, sky.
- `> [!TIP] Title` + next line = tip box; `> [!PULL]` = pull quote; plain `>` unchanged.
- Only files under `src/pages/blog/` are touched by the plugin.
- Logical CSS properties only; styles scoped under `.automation-page`; respect `prefers-reduced-motion`.

## Review Focus

- A post with raw HTML (`<figure>`, `<video>`, `<div dir="ltr">`) between headings: it must land inside the right section, unchanged.
- A table already wrapped in raw `<div class="article-table">`: no double wrapper, cells still labeled.
- English posts (`Step N:`), LTR: the route, tabs and corners mirror correctly.
- A post with content before the first `##` (the intro): it stays outside every section.
- Code blocks without a language (`data-language` missing or `plaintext`): the bar shows no empty label.

---

### Task 1: The plugin's shared transforms

**Files:**
- Create: `src/lib/rehype-post-design.mjs`
- Create: `src/lib/rehype-post-design.test.mjs`

**Interfaces:**
- Produces: `export default function rehypePostDesign(): (tree, file) => void`; `export function resolveDesign(frontmatter, stepCount): "binder" | "magazine" | "route"`; `export const STEP_RE`.
- Writes `file.data.astro.frontmatter.design`, `.accent`, `.steps: { n: number, id: string, title: string }[]`.

- [ ] Tests (`node --test src/lib`): resolveDesign defaults (0 steps → magazine, 3 → route, explicit wins); `##` sections wrap following siblings incl. raw HTML, intro stays outside; tables get `.tbl` wrapper and `data-label` (no double wrapper inside `.article-table`); code `pre` wrapped in `.code` with `.code-bar` and copy button; `[!TIP]`/`[!PULL]` conversion, plain `>` untouched; task list items get enabled checkbox inside `label`; all-italic last paragraph gets `footnote`; non-blog file untouched.
- [ ] Implement; run tests; commit.

### Task 2: Design-specific transforms

**Files:** Modify `src/lib/rehype-post-design.mjs`, its test.

- [ ] Tests: binder sections get `--c` rotation and a `.card`; `### 1. x` gets `.n` number; magazine `## 1. x` splits into `.num` + `.ht`, other h2 get `.ht`; a list whose items all start with `<strong>` gets `titled` and `.item-title` without trailing `.,:`; route wraps consecutive step sections in `.route`, each `section.step` gets `.stop`, `.step-word` ("שלב N מתוך T" / "Step N of T") and a `.step-done` button; frontmatter `steps` lists them.
- [ ] Implement; run tests; commit.

### Task 3: Wire into Astro and the layout

**Files:** Modify `astro.config.mjs`, `src/layouts/ArticleLayout.astro`; Create `src/components/content/post-designs.css`, `src/components/content/post-designs.client.ts`.

- [ ] `markdown.rehypePlugins: [rehypeHeadingIds, rehypeRaw, rehypePostDesign]`.
- [ ] Layout: `data-design` + `--accent` on the article; title split at first colon; Magazine band + overlapping cover; Route map from `frontmatter.steps` + sticky bar; Binder index from section headings (client builds it from `section > h2`).
- [ ] Client script: copy buttons, task-list and done-step persistence (`localStorage` key per slug, try/catch), binder index + route bar tracking.
- [ ] `npm run build` passes; screenshots of one post per design, desktop and 390px; commit.

### Task 4: Choose designs for existing posts

- [ ] `design: binder` on teach-site (+en); `accent: yellow` on black-october (+en). Build, check, commit.
