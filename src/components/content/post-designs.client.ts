/** Browser side of the post designs: copy buttons, saved checklists and steps, the binder index and the route bar. */

const read = (key: string): Record<string, boolean> => {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}") || {};
  } catch {
    return {};
  }
};
const write = (key: string, value: Record<string, boolean>) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or storage off: ticks just don't persist.
  }
};

export function initPostDesign() {
  const article = document.querySelector<HTMLElement>("article.pd");
  if (!article) return;
  const { slug = "", lang, design } = article.dataset;
  const english = lang === "en";

  // Copy buttons on code blocks.
  article.querySelectorAll<HTMLButtonElement>(".code-copy").forEach((button) => {
    const label = button.textContent;
    button.addEventListener("click", async () => {
      const code = button.closest(".code")?.querySelector("pre")?.textContent ?? "";
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = english ? "Copied" : "הועתק";
      } catch {
        button.textContent = english ? "Copy failed" : "ההעתקה נכשלה";
      }
      setTimeout(() => (button.textContent = label), 1500);
    });
  });

  // - [ ] checklists, saved per post.
  const tasksKey = `post:${slug}:tasks`;
  const tasks = read(tasksKey);
  article.querySelectorAll<HTMLInputElement>(".task-list input[type=checkbox]").forEach((box, i) => {
    if (i in tasks) box.checked = tasks[i];
    box.addEventListener("change", () => {
      tasks[i] = box.checked;
      write(tasksKey, tasks);
    });
  });

  // The site header is sticky on some pages; the route bar and the binder index sit below it.
  const siteHeader = document.querySelector<HTMLElement>("header.sticky");
  const setTop = () => {
    const bottom = siteHeader ? Math.max(0, siteHeader.getBoundingClientRect().bottom) : 0;
    article.style.setProperty("--pd-top", `${Math.round(bottom)}px`);
  };

  const sections = [...article.querySelectorAll<HTMLElement>(".pd-body > .post-section, .pd-body .route > .post-section")];
  const current = (list: HTMLElement[]) => {
    const line = window.innerHeight * 0.35;
    let index = -1;
    list.forEach((el, i) => {
      if (el.getBoundingClientRect().top < line) index = i;
    });
    return index;
  };

  let update = () => {};

  if (design === "binder") {
    const index = article.querySelector<HTMLElement>(".pd-index");
    if (index) {
      index.innerHTML = "";
      sections.forEach((section) => {
        const h2 = section.querySelector("h2");
        if (!h2?.id) return;
        const link = document.createElement("a");
        link.href = `#${h2.id}`;
        link.textContent = h2.textContent ?? "";
        link.style.setProperty("--c", section.style.getPropertyValue("--c"));
        index.append(link);
      });
      const links = [...index.querySelectorAll("a")];
      update = () => {
        const i = Math.max(current(sections), 0);
        links.forEach((link, j) => link.setAttribute("aria-current", String(i === j)));
      };
    }
  }

  if (design === "route") {
    const steps = [...article.querySelectorAll<HTMLElement>(".route > .step")];
    const doneKey = `post:${slug}:steps`;
    const done = read(doneKey);
    const total = steps.length;
    const bar = article.querySelector<HTMLElement>(".pd-routebar");
    const label = article.querySelector<HTMLElement>(".pd-routebar-label");
    const segs = [...article.querySelectorAll<HTMLElement>(".pd-segs i")];
    const stops = [...article.querySelectorAll<HTMLElement>(".pd-map li")];
    const count = article.querySelector<HTMLElement>(".pd-map-count");
    const now = article.querySelector<HTMLElement>(".pd-map-now");
    const route = article.querySelector<HTMLElement>(".route");
    const titleOf = (step: HTMLElement) => stops.find((s) => s.dataset.n === step.dataset.step)?.querySelector(".t")?.textContent ?? "";

    const setDone = (step: HTMLElement, on: boolean) => {
      done[step.dataset.step!] = on;
      step.classList.toggle("is-done", on);
      step.querySelector(".step-done")?.setAttribute("aria-pressed", String(on));
    };
    steps.forEach((step) => {
      setDone(step, !!done[step.dataset.step!]);
      step.querySelector(".step-done")?.addEventListener("click", () => {
        setDone(step, !done[step.dataset.step!]);
        write(doneKey, done);
        update();
      });
    });

    update = () => {
      const i = current(steps);
      const n = i >= 0 ? Number(steps[i].dataset.step) : 0;
      const rect = route?.getBoundingClientRect();
      bar?.classList.toggle("show", !!rect && rect.top < window.innerHeight * 0.35 && rect.bottom > 0);
      if (label && i >= 0) {
        const stepCount = document.createElement("span");
        stepCount.textContent = `${english ? "Step" : "שלב"} ${n}/${total}`;
        label.replaceChildren(stepCount, ` · ${titleOf(steps[i])}`);
      }
      segs.forEach((seg, j) => {
        const m = j + 1;
        seg.className = done[m] ? "done" : m === n ? "here" : m < n ? "past" : "";
      });
      stops.forEach((stop) => {
        const m = Number(stop.dataset.n);
        stop.classList.toggle("done", !!done[m]);
        stop.classList.toggle("here", m === n && !done[m]);
      });
      const finished = steps.filter((s) => done[s.dataset.step!]).length;
      if (count) count.textContent = english ? `${finished} of ${total} done` : `${finished} מתוך ${total} הושלמו`;
      if (now && i >= 0) now.textContent = `${english ? "You're on step" : "אתם בשלב"} ${n}: ${titleOf(steps[i])}`;
    };
  }

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      setTop();
      update();
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();
}
