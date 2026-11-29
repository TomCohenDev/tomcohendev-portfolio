# Blog post designs: Binder, Magazine, Route

Approved by Tom on 2026-11-29, after two rounds of mockups (round 2 reviewed by a separate critique pass).

## Why

Every post used one plain layout: a title, a cover, and a long column of gray text. Tom wants posts that are
eye-catching and clearly sectioned, with more color, while posts stay plain Markdown that is easy to write.
Different posts want different shapes: a step-by-step guide, a news explainer and a teaching story are read
differently.

## Goals

- Three designs a post can use: **Binder**, **Magazine**, **Route**.
- A post picks one with a frontmatter line. Without that line, a sensible default applies.
- Writing stays plain Markdown. Everything is derived at build time from what the Markdown already says.
- Works in Hebrew (RTL) and English (LTR), on phones and desktop.

## Non-goals and anti-goals

- No per-post components, MDX or hand-written HTML for the new look.
- No change to URLs, SEO metadata, the blog index, RSS or covers.
- Anti-goal: a design that makes text harder to read than today, or that hides content on phones.
- Anti-goal: a new syntax that a post must learn before it looks right. New syntax is optional only.

## Approaches considered

1. **A rehype plugin that restructures the HTML, plus scoped CSS per design (chosen).** Wraps each `##` in a
   section, labels table cells, turns tips into callouts and so on, at build time. Posts stay plain Markdown.
2. **CSS only.** Not enough: tabs, cards, the route and phone tables need wrapper elements and data that Markdown
   doesn't produce.
3. **MDX with components per design.** More power, but every post would have to be rewritten and Tom would write
   components instead of Markdown. Rejected.

## How it works

### Choosing a design

- `design: binder | magazine | route` in a post's frontmatter.
- Default when missing: `route` if the post has 3 or more `## שלב N:` / `## Step N:` headings, otherwise `magazine`.
- `accent: purple | yellow | green | pink | sky` sets Magazine's one color (default purple).
- The plugin writes the resolved design back into the frontmatter, so the layout can read it.

### Shared, every design

- Header: back link, the EN/HE switch, tags, title, description, meta line. The title splits at its first colon
  into a large line and a subtitle.
- Code blocks: a bar with the language and a copy button.
- Tables: on narrow screens each row becomes label and value pairs. The labels come from the header cells.
- `> [!TIP] Title` followed by text on the next line becomes a tip box. `> [!PULL]` becomes a pull quote.
  A plain `>` stays a plain quote, because posts quote sources and prompts with it.
- `- [ ]` task lists become checklists you can tick, saved in the reader's browser per post.
- A closing paragraph that is entirely italic becomes a footnote.

### Binder (teaching and story posts)

- Every `##` is a colored tab sitting on a card that holds its section. Colors rotate purple, yellow, green,
  pink, sky.
- On wide screens, an index of the same tabs runs down the side, and the current one sticks out.
- `### 1. ...` sub-steps get a hand-drawn number. Plain bullets are hand-drawn dashes.
- Tips are a yellow sticky note. On phones, cards drop their side borders.

### Magazine (explainers and news)

- One accent color. The header sits on a full band of that color, and the cover overlaps the band's bottom edge.
- `## 1. ...` headings get a big numeral. Other `##` get a wavy underline.
- Bold text in paragraphs gets an accent underline.
- A list where every item starts in bold becomes titled rows. The bold text, without its trailing punctuation,
  is the title.
- `> [!PULL]` becomes a full-width accent band.

### Route (step-by-step guides)

- A route map in the header: one stop per step, linking to it. A stop turns green when its step is done.
- The route line starts at the first step heading; sections before it read normally.
- Each step heading shows "שלב N מתוך T" above the title, with a numbered stop on the line.
- Each step ends with a "done" button. Ticks and done steps are saved in the reader's browser.
- A thin bar appears at the top once you reach the steps: "שלב 2/12 · title", with one segment per step.

## Constraints

- Astro 6 Markdown pipeline: Shiki, then user rehype plugins, then heading ids, then rehype-raw. The plugin runs
  heading ids and rehype-raw itself first, so it sees ids and the raw HTML (figures, videos) as elements.
- Styles stay scoped under `.automation-page`, next to the existing `c-prose` styles.
- Respect `prefers-reduced-motion`; logical CSS properties only (start/end), so RTL and LTR both work.

## Left to the builder

- Exact spacing and type sizes, within the round-2 mockups.
- Which existing posts get an explicit `design:`/`accent:` line (mockups: teach-site is Binder, Black October is
  Magazine with a yellow accent).
- Mockups: round 2 HTML is the visual reference.
