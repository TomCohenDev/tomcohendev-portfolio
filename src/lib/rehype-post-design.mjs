/**
 * Restructures a blog post's HTML for its design (binder, magazine or route), so posts stay plain Markdown.
 * Runs after Astro's heading ids. Writes the resolved design, accent and step list into the frontmatter,
 * where ArticleLayout reads them. See docs/superpowers/specs/2026-11-29-post-designs-design.md.
 */

export const DESIGNS = ["binder", "magazine", "route"];
export const ACCENTS = ["purple", "yellow", "green", "pink", "sky"];
export const STEP_RE = /^(?:שלב|Step)\s+(\d+):\s*/;
const NUMBERED_RE = /^(\d+)\.\s+/;

/** The explicit `design:` wins; otherwise 3+ step headings make a route, everything else a magazine. */
export function resolveDesign(frontmatter, stepCount) {
  if (DESIGNS.includes(frontmatter?.design)) return frontmatter.design;
  return stepCount >= 3 ? "route" : "magazine";
}

const el = (tagName, properties = {}, children = []) => ({ type: "element", tagName, properties, children });
const txt = (value) => ({ type: "text", value });
const isEl = (n, tag) => n?.type === "element" && (!tag || n.tagName === tag);
const isBlank = (n) => n.type === "text" && !n.value.trim();
const elements = (n) => (n.children || []).filter((c) => c.type === "element");
const toText = (n) => (n.type === "text" ? n.value : (n.children || []).map(toText).join(""));
const addClass = (n, ...names) => { n.properties.className = [...(n.properties.className || []), ...names]; };
const hasClass = (n, name) => (n.properties?.className || []).includes(name);

function walk(node, fn, parent = null) {
  fn(node, parent);
  // Copy: fn may replace children.
  for (const child of [...(node.children || [])]) walk(child, fn, node);
}

/** Removes a leading pattern from the first text node of `nodes`; returns the match or null. */
function stripPrefix(nodes, re) {
  const first = nodes.find((n) => !isBlank(n));
  if (!first || first.type !== "text") return null;
  const m = first.value.match(re);
  if (m) first.value = first.value.slice(m[0].length);
  return m;
}

const UI = {
  he: { copy: "העתקה", prompt: "פרומפט", stepWord: (n, t) => `שלב ${n} מתוך ${t}`, done: (n) => `סיימתי את שלב ${n}` },
  en: { copy: "Copy", prompt: "Prompt", stepWord: (n, t) => `Step ${n} of ${t}`, done: (n) => `Done with step ${n}` },
};

function codeBlock(pre, ui) {
  const code = elements(pre).find((c) => c.tagName === "code");
  const fromClass = (code?.properties.className || []).find((c) => String(c).startsWith("language-"));
  let lang = pre.properties.dataLanguage || (fromClass ? String(fromClass).slice(9) : "");
  if (lang === "plaintext") lang = "";
  // ```text is how these posts mark a prompt to copy.
  const label = lang === "text" ? ui.prompt : lang;
  return el("div", { className: ["code"] }, [
    el("div", { className: ["code-bar"] }, [el("span", {}, label ? [txt(label)] : []), el("button", { type: "button", className: ["code-copy"] }, [txt(ui.copy)])]),
    pre,
  ]);
}

function labelTable(table) {
  const heads = elements(table).find((c) => c.tagName === "thead");
  const labels = heads ? elements(elements(heads)[0] || { children: [] }).map((th) => toText(th).trim()) : [];
  for (const section of elements(table).filter((c) => c.tagName === "tbody")) {
    for (const tr of elements(section)) elements(tr).forEach((td, i) => { if (labels[i]) td.properties.dataLabel = labels[i]; });
  }
}

/** `> [!TIP] Title` / `> [!PULL]`: returns the replacement node, or null for a plain quote. */
function callout(bq) {
  const kids = bq.children.filter((c) => !isBlank(c));
  const p = kids[0];
  if (!isEl(p, "p") || p.children[0]?.type !== "text") return null;
  const m = p.children[0].value.match(/^\[!(TIP|PULL)\][ \t]*/);
  if (!m) return null;
  const first = p.children[0].value.slice(m[0].length);
  const nl = first.indexOf("\n");
  const titleText = nl === -1 ? (m[1] === "TIP" ? first : "") : first.slice(0, nl);
  const restFirst = nl === -1 ? (m[1] === "TIP" ? "" : first) : first.slice(nl + 1);
  const body = [...(restFirst ? [txt(restFirst)] : []), ...p.children.slice(1)];
  const more = kids.slice(1);
  if (m[1] === "PULL") {
    const pull = [...(body.length ? [el("p", {}, body)] : []), ...more];
    return el("blockquote", { className: ["pull"] }, pull);
  }
  return el("aside", { className: ["callout"] }, [
    ...(titleText.trim() ? [el("p", { className: ["callout-title"] }, [txt(titleText.trim())])] : []),
    ...(body.length ? [el("p", {}, body)] : []),
    ...more,
  ]);
}

function taskItem(li) {
  const host = isEl(elements(li)[0], "p") ? elements(li)[0] : li;
  const input = host.children.find((c) => isEl(c, "input"));
  if (!input) return;
  const rest = host.children.filter((c) => c !== input);
  const firstText = rest.find((c) => c.type === "text");
  if (firstText) firstText.value = firstText.value.replace(/^\s+/, "");
  const { checked } = input.properties;
  const box = el("input", { type: "checkbox", ...(checked ? { checked: true } : {}) });
  host.children = [el("label", {}, [box, el("span", { className: ["txt"] }, rest)])];
}

/** A list where every item starts in bold: the bold text becomes the item's title. */
function titledList(list) {
  const items = elements(list).filter((c) => c.tagName === "li");
  if (items.length < 2) return;
  const hosts = items.map((li) => (isEl(elements(li)[0], "p") ? elements(li)[0] : li));
  if (!hosts.every((h) => isEl(h.children.find((c) => !isBlank(c)), "strong"))) return;
  addClass(list, "titled");
  items.forEach((li, i) => {
    const host = hosts[i];
    const strong = host.children.find((c) => !isBlank(c));
    const rest = host.children.slice(host.children.indexOf(strong) + 1);
    if (rest[0]?.type === "text") rest[0].value = rest[0].value.replace(/^[\s.,:]+/, "");
    const title = toText(strong).replace(/[\s.,:]+$/, "");
    li.children = [el("div", {}, [el("span", { className: ["item-title"] }, [txt(title)]), ...rest, ...(host === li ? [] : li.children.filter((c) => c !== host && !isBlank(c)))])];
  });
}

function markFootnote(root) {
  const last = root.children.filter((c) => !isBlank(c)).at(-1);
  if (!isEl(last, "p")) return;
  const inner = last.children.filter((c) => !isBlank(c));
  if (inner.length === 1 && isEl(inner[0], "em")) addClass(last, "footnote");
}

/** Wraps every root-level h2 and the nodes after it in a <section>. Returns the sections. */
function sectionize(root) {
  const out = [];
  const sections = [];
  let current = null;
  for (const node of root.children) {
    if (isEl(node, "h2")) {
      current = el("section", { className: ["post-section"] }, [node]);
      sections.push(current);
      out.push(current);
    } else if (current) {
      if (!isBlank(node)) current.children.push(node);
    } else out.push(node);
  }
  root.children = out;
  return sections;
}

export default function rehypePostDesign() {
  return (tree, file) => {
    const path = String(file.path || file.history?.[0] || "").replaceAll("\\", "/");
    if (!path.includes("/src/pages/blog/")) return;
    file.data.astro ??= {};
    const fm = (file.data.astro.frontmatter ??= {});
    const ui = fm.lang === "en" ? UI.en : UI.he;

    const stepCount = tree.children.filter((n) => isEl(n, "h2") && STEP_RE.test(toText(n))).length;
    const design = resolveDesign(fm, stepCount);
    fm.design = design;
    fm.accent = ACCENTS.includes(fm.accent) ? fm.accent : "purple";

    // Element-level transforms, anywhere in the post. `seen` stops a wrapped node from being wrapped again.
    const seen = new WeakSet();
    walk(tree, (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (seen.has(child)) return child;
        seen.add(child);
        if (isEl(child, "pre")) return codeBlock(child, ui);
        if (isEl(child, "table")) {
          labelTable(child);
          if (hasClass(node, "article-table")) { if (!hasClass(node, "tbl")) addClass(node, "tbl"); return child; }
          return el("div", { className: ["tbl"] }, [child]);
        }
        if (isEl(child, "blockquote")) return callout(child) || child;
        return child;
      });
      if (isEl(node, "ul") && hasClass(node, "contains-task-list")) {
        addClass(node, "task-list");
        elements(node).forEach(taskItem);
      } else if (design === "magazine" && (isEl(node, "ul") || isEl(node, "ol"))) titledList(node);
      if (design === "binder" && isEl(node, "h3")) {
        const m = stripPrefix(node.children, NUMBERED_RE);
        if (m) node.children = [el("span", { className: ["n"], ariaHidden: "true" }, [txt(m[1])]), el("span", {}, node.children)];
      }
    });

    markFootnote(tree);
    const sections = sectionize(tree);
    const colors = ["purple", "yellow", "green", "pink", "sky"];
    const steps = [];

    sections.forEach((section, i) => {
      const h2 = section.children[0];
      if (design === "binder") {
        section.properties.style = `--c: var(--${colors[i % colors.length]})`;
        section.children = [h2, el("div", { className: ["card"] }, section.children.slice(1))];
      } else if (design === "magazine") {
        const m = stripPrefix(h2.children, NUMBERED_RE);
        const ht = el("span", { className: ["ht"] }, h2.children);
        if (m) {
          addClass(h2, "numbered");
          h2.children = [el("span", { className: ["num"] }, [txt(m[1])]), ht];
        } else h2.children = [ht];
      } else if (design === "route" && STEP_RE.test(toText(h2))) {
        const n = Number(stripPrefix(h2.children, STEP_RE)[1]);
        steps.push({ n, id: h2.properties.id, title: toText(h2).trim(), section });
      }
    });

    if (design === "route" && steps.length) {
      const total = steps.length;
      for (const { n, section } of steps) {
        const h2 = section.children[0];
        addClass(section, "step");
        section.properties.dataStep = String(n);
        h2.children = [el("span", { className: ["stop"], ariaHidden: "true" }, [txt(String(n))]), el("span", { className: ["step-word"] }, [txt(ui.stepWord(n, total))]), ...h2.children];
        section.children.push(el("button", { type: "button", className: ["step-done"], dataStep: String(n), ariaPressed: "false" }, [txt(ui.done(n))]));
      }
      const start = tree.children.indexOf(steps[0].section);
      const end = tree.children.indexOf(steps.at(-1).section);
      const route = el("div", { className: ["route"] }, tree.children.slice(start, end + 1).filter((c) => !isBlank(c)));
      tree.children.splice(start, end - start + 1, route);
    }
    fm.steps = steps.map(({ n, id, title }) => ({ n, id, title }));
  };
}
