import { Fragment, useEffect, useState } from "react";
import { ArrowLeft, Bot, Check, ChevronDown, Clock, Map, ShieldCheck, TrendingUp, Workflow } from "lucide-react";
import "@/components/automation/automation.css";
import "@/components/course/ort.css";
import { LeadForm } from "@/components/automation/LeadForm";
import { adoption, audience, courseFaqs, pains, projectExamples, skills, stats, syllabus } from "@/components/course/content";
import { track } from "@/lib/analytics";

/**
 * The ORT version of the business automation course, in ORT colleges' colours (c.ort.org.il): navy, azure,
 * yellow, the magenta-to-plum stripe and the small V triangles, laid out like
 * their course pages. The syllabus is shared with /courses/business-automation (src/components/course/content.ts);
 * the date, hours, place and what to bring are this cohort's. No price or certificate appears here until ORT's
 * terms are known.
 */
export const ORT_COURSE_PATH = "/courses/business-automation-ort";
export const TITLE = "קורס אוטומציה עסקית עם AI | מכללות אורט";
export const DESCRIPTION =
  "קורס אוטומציה עסקית עם AI במכללת אורט כפר סבא: 10 מפגשים בכיתה, מתחילים ב־28 בפברואר 2027. בלי רקע בתכנות.";

const COURSE_NAME = "קורס אוטומציה עסקית עם AI";
const CTA = "לפרטים על המחזור הקרוב";

const START = new Date(2027, 1, 28, 17, 30);
const ADDRESS = "השרון 3, כפר סבא";
const MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("מכללת אורט כפר סבא, השרון 3")}`;

const facts = [
  { value: "28.2", label: "תחילת הלימודים, 2027" },
  { value: "10", label: "מפגשים, אחת לשבוע" },
  { value: "40", label: "שעות אקדמיות, 17:30–21:00" },
  { value: "0", label: "ניסיון בתכנות נדרש" },
];

const tools = {
  claude: { name: "Claude", color: "#d97757" },
  openai: { name: "ChatGPT", color: "#101010" },
  googlegemini: { name: "Gemini", color: "#7b61c9" },
  make: { name: "Make", color: "#6d00cc" },
  n8n: { name: "n8n", color: "#ea4b71" },
  gmail: { name: "Gmail", color: "#ea4335" },
  googlesheets: { name: "Google Sheets", color: "#1e8e3e" },
  googlecalendar: { name: "Google Calendar", color: "#4285f4" },
  googledrive: { name: "Google Drive", color: "#0f9d8a" },
};
type ToolKey = keyof typeof tools;
const agents: ToolKey[] = ["claude", "openai", "googlegemini"];
const apps: ToolKey[] = ["make", "gmail", "googlesheets", "n8n", "googlecalendar", "googledrive"];

/** The tools each session works with, in syllabus order. */
const sessionTools: ToolKey[][] = [
  ["googlesheets"],
  agents,
  ["make", "gmail", "googlesheets"],
  ["make", "n8n"],
  ["make", "gmail"],
  agents,
  ["make", "claude"],
  ["make", "gmail"],
  ["googlesheets", "googledrive"],
  ["googlecalendar"],
];

/** A tool's logo (public/ort/tools, Simple Icons), painted in its own colour. */
const Logo = ({ tool }: { tool: ToolKey }) => (
  <i
    className="ort-logo"
    role="img"
    aria-label={tools[tool].name}
    style={{ backgroundColor: tools[tool].color, maskImage: `url(/ort/tools/${tool}.svg)`, WebkitMaskImage: `url(/ort/tools/${tool}.svg)` }}
  />
);

/** The course map: four stages, and the short name each session has on the wiring diagram. */
const stages = [
  { name: "מבינים את התהליך", color: "#fbd550", sessions: [0, 1] },
  { name: "בונים את האוטומציה", color: "#00a1ed", sessions: [2, 3, 4, 5] },
  { name: "מחזקים ומשלימים", color: "#e236b8", sessions: [6, 7] },
  { name: "מטמיעים ומציגים", color: "#22c3a6", sessions: [8, 9] },
];

const nodeNames = [
  "מיפוי התהליך",
  "עבודה עם AI",
  "אוטומציה ראשונה",
  "חיבור מערכות",
  "תנאים ואישורים",
  "AI בזרימה",
  "פתרון מלא",
  "טיפול בתקלות",
  "הטמעה בעסק",
  "הצגה ומשוב",
];

const stageOf = (session: number) => stages.find((s) => s.sessions.includes(session))!;

// The diagram snakes right to left in five rows of two, on a 400 x 560 canvas.
const nodes = syllabus.map((_, i) => {
  const row = Math.floor(i / 2);
  const rightSide = (i % 2 === 0) === (row % 2 === 0);
  return { x: rightSide ? 290 : 110, y: 56 + row * 112 };
});

const wire = (i: number) => {
  const a = nodes[i];
  const b = nodes[i + 1];
  if (a.y === b.y) return `M${a.x} ${a.y} L${b.x} ${b.y}`;
  const out = a.x > 200 ? 392 : 8;
  return `M${a.x} ${a.y} C${out} ${a.y} ${out} ${b.y} ${b.x} ${b.y}`;
};

const faqs = [
  courseFaqs[0],
  { q: "איפה ומתי לומדים?", a: "בכיתה, במכללת אורט כפר סבא, השרון 3. מתחילים ב־28 בפברואר 2027, אחת לשבוע בין 17:30 ל־21:00." },
  courseFaqs[2],
  courseFaqs[3],
  {
    q: "מה צריך להביא?",
    a: "מומלץ להגיע עם מחשב נייד ועם מנוי לפחות לאחד מסוכני ה־AI: Claude, OpenAI או Gemini. מנוי לכלי AI ואוטומציה כרוך בעלות לפי תנאי הספק.",
  },
];

/** What a participant leaves with: each line comes from a session result or a skill in content.ts. */
const gains = [
  { Icon: Workflow, title: "אוטומציה לתהליך שלכם", body: "בונים אב־טיפוס עובד לתהליך אחד אמיתי מהעבודה." },
  { Icon: Clock, title: "פחות עבודה ידנית", body: "לידים, מיילים ומסמכים עוברים בין המערכות בלי העתקה והדבקה." },
  { Icon: Bot, title: "AI שעובד בשבילכם", body: "ממיין פניות, שולף פרטים, מסכם ומנסח טיוטות תשובה." },
  { Icon: ShieldCheck, title: "שליטה בתוצאה", body: "יודעים איפה אדם מאשר, מה קורה כשמשהו נשבר ומתי לא לסמוך על AI." },
  { Icon: TrendingUp, title: "מספרים שאפשר להראות", body: "מודדים זמן, טעויות ועלות, לפני ואחרי." },
  { Icon: Map, title: "הצעד הבא", body: "יוצאים עם דמו, תיעוד ותוכנית ל־30 הימים הבאים." },
];

const Vees = ({ className = "" }: { className?: string }) => (
  <svg className={`ort-vees ${className}`} viewBox="0 0 120 260" aria-hidden="true">
    <path d="M62 8l26 0-13 22z" fill="#c21fa0" />
    <path d="M14 52l12 0 8 16 8-16 12 0-20 36z" fill="#fbd550" />
    <path d="M66 100l10 0 7 14 7-14 10 0-17 30z" fill="#00326a" />
    <path d="M10 140l16 0 11 22 11-22 16 0-27 50z" fill="#c21fa0" />
    <path d="M70 196l12 0 8 16 8-16 12 0-20 36z" fill="#00a1ed" />
  </svg>
);

const Cta = ({ location, className = "" }: { location: string; className?: string }) => (
  <a href="#contact" onClick={() => track("course_ort_cta_click", { location })} className={`ort-btn ${className}`}>
    {CTA}
    <ArrowLeft size={20} aria-hidden="true" />
  </a>
);

/** The hero's picture: the AI agents in the middle, the apps they are wired to going round them. */
const Orbit = () => (
  <div className="ort-orbit" role="img" aria-label="Claude, ChatGPT ו־Gemini מחוברים ל־Make, Gmail, Google Sheets, n8n, Google Calendar ו־Google Drive">
    {[
      { key: "outer", list: apps },
      { key: "inner", list: agents },
    ].map((ring) => (
      <div key={ring.key} className={`ort-ring ort-ring-${ring.key}`}>
        {ring.list.map((tool, i) => (
          <div key={tool} className="ort-spoke" style={{ "--a": `${(360 / ring.list.length) * i}deg`, "--i": i } as React.CSSProperties}>
            <span className="ort-wire-pulse" />
            <span className="ort-planet">
              <span className="ort-upright">
                <Logo tool={tool} />
              </span>
            </span>
          </div>
        ))}
      </div>
    ))}
    <div className="ort-core">
      <b>AI</b>
      <span>האוטומציה שלכם</span>
    </div>
  </div>
);

/** How long until the first session. Empty until the page runs, and once the course has started. */
const Countdown = () => {
  const [days, setDays] = useState(0);
  useEffect(() => setDays(Math.ceil((START.getTime() - Date.now()) / 86_400_000)), []);
  return days > 1 ? <p className="ort-countdown">בעוד {days} ימים</p> : null;
};

/** ORT's floating tab, gone once the form is on screen. */
const SideTab = () => {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting));
    const form = document.getElementById("contact");
    if (form) observer.observe(form);
    return () => observer.disconnect();
  }, []);
  return (
    <a href="#contact" onClick={() => track("course_ort_cta_click", { location: "tab" })} className={`ort-tab ${hidden ? "is-hidden" : ""}`}>
      מתעניינים בלימודים?
    </a>
  );
};

const CourseMap = () => {
  const [active, setActive] = useState(0);

  // The session nearest the middle of the screen is the one the diagram has reached.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.session));
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    document.querySelectorAll("[data-session]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const color = stageOf(active).color;

  return (
    <section id="map" className="ort-map" aria-labelledby="map-title">
      <div className="ort-wrap">
        <h2 id="map-title" className="ort-h2">
          מפת הקורס
        </h2>
        <p className="ort-lead">עשרה מפגשים בארבעה שלבים. כל מפגש מוסיף חלק לאוטומציה שלכם, עד שהיא עובדת מקצה לקצה.</p>

        <ol className="ort-stages">
          {stages.map((stage) => (
            <li key={stage.name} style={{ "--c": stage.color, flexGrow: stage.sessions.length } as React.CSSProperties}>
              <a href={`#session-${stage.sessions[0] + 1}`}>
                <strong>{stage.name}</strong>
                <span>
                  מפגשים {stage.sessions[0] + 1}–{stage.sessions[stage.sessions.length - 1] + 1}
                </span>
              </a>
            </li>
          ))}
        </ol>

        <div className="ort-map-grid">
          <ol className="ort-sessions">
            {syllabus.map((session, i) => (
              <li
                key={session.topic}
                id={`session-${i + 1}`}
                data-session={i}
                className={i === active ? "is-active" : undefined}
                style={{ "--c": stageOf(i).color } as React.CSSProperties}
              >
                <p className="ort-num">
                  מפגש <b>{i + 1}</b>
                </p>
                <h3>{session.topic}</h3>
                <p>{session.summary}</p>
                <div className="ort-chips">
                  {sessionTools[i].map((tool) => (
                    <span key={tool}>
                      <Logo tool={tool} />
                      {tools[tool].name}
                    </span>
                  ))}
                </div>
                <ul>
                  {session.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="ort-result">
                  <span>בסוף המפגש:</span> {session.result}
                </p>
              </li>
            ))}
          </ol>

          <div className="ort-canvas" aria-hidden="true">
            <div className="ort-canvas-inner">
              <p className="ort-canvas-head">
                <span>האוטומציה שלכם</span>
                <b style={{ color }}>
                  {active + 1}/{syllabus.length}
                </b>
              </p>
              <svg viewBox="0 0 400 560">
                {nodes.slice(1).map((_, i) => (
                  <Fragment key={i}>
                    <path d={wire(i)} className="ort-wire" />
                    <path
                      d={wire(i)}
                      pathLength={1}
                      className={`ort-wire-on ${i < active ? "is-on" : ""}`}
                      stroke={stageOf(i + 1).color}
                    />
                  </Fragment>
                ))}
                {nodes.map((n, i) => (
                  <a key={i} href={`#session-${i + 1}`} tabIndex={-1}>
                    <g
                      transform={`translate(${n.x} ${n.y})`}
                      className={`ort-node ${i <= active ? "is-on" : ""} ${i === active ? "is-now" : ""}`}
                      style={{ "--c": stageOf(i).color } as React.CSSProperties}
                    >
                      <rect x={-74} y={-30} width={148} height={60} rx={14} />
                      <text y={-5} className="ort-node-n">
                        {i + 1}
                      </text>
                      <text y={17}>{nodeNames[i]}</text>
                      <circle cx={-70} cy={-26} r={17} className="ort-node-badge" />
                      <foreignObject x={-81} y={-37} width={22} height={22}>
                        <Logo tool={sessionTools[i][0]} />
                      </foreignObject>
                    </g>
                  </a>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const OrtAutomationCourse = () => (
  <div className="ort" dir="rtl" lang="he">
    <header className="ort-header">
      <div className="ort-wrap">
        <img src="/ort/logo.png" alt="מכללות אורט" width={124} height={50} />
        <nav aria-label="ניווט בעמוד">
          <a href="#map">מפת הקורס</a>
          <a href="#fit">למי זה מתאים</a>
          <a href="#where">איפה לומדים</a>
          <a href="#faq">שאלות</a>
        </nav>
        <a href="#contact" className="ort-btn ort-btn-small">
          להשארת פרטים
        </a>
      </div>
    </header>

    <div className="ort-crumbs">
      <div className="ort-wrap">
        <a href="https://c.ort.org.il/">דף הבית</a>
        <span aria-hidden="true">‹</span>
        <a href="https://c.ort.org.il/kfar-saba/">מכללת אורט כפר סבא</a>
        <span aria-hidden="true">‹</span>
        <span aria-current="page">{COURSE_NAME}</span>
      </div>
    </div>

    <main id="main">
      <section className="ort-hero" aria-labelledby="hero-title">
        <div className="ort-wrap ort-hero-grid">
          <div>
            <h1 id="hero-title">
              קורס אוטומציה עסקית <em>עם AI</em>
            </h1>
            <p>
              בכיתה, במכללת אורט כפר סבא. בעשרה מפגשים בוחרים תהליך אמיתי מהעבודה, בונים לו אוטומציה עם Make ועם כלי AI, בודקים אותה ומציגים.
            </p>
            <div className="ort-actions">
              <Cta location="hero" />
              <a href="#map" className="ort-link">
                למפת הקורס
              </a>
            </div>
          </div>
          <Orbit />
        </div>
        <ul className="ort-wrap ort-facts">
          {facts.map((f) => (
            <li key={f.label}>
              <b>{f.value}</b>
              <span>{f.label}</span>
            </li>
          ))}
        </ul>
      </section>
      <div className="ort-stripe" />

      <section className="ort-section ort-gains" aria-labelledby="gains-title">
        <div className="ort-wrap">
          <h2 id="gains-title" className="ort-h2">
            מה תקבלו מהקורס
          </h2>
          <ul>
            {gains.map(({ Icon, title, body }) => (
              <li key={title}>
                <Icon size={34} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
          <div className="ort-gains-cta">
            <Cta location="gains" />
          </div>
        </div>
      </section>

      <div className="ort-marquee" aria-hidden="true" dir="ltr">
        <ul>
          {[0, 1, 2, 3].map((copy) =>
            [...agents, ...apps].map((tool) => (
              <li key={`${copy}-${tool}`}>
                <Logo tool={tool} />
                {tools[tool].name}
              </li>
            )),
          )}
        </ul>
      </div>

      <section className="ort-section" aria-labelledby="info-title">
        <Vees className="ort-vees-end" />
        <div className="ort-wrap ort-info">
          <div>
            <h2 id="info-title" className="ort-h2">
              מידע כללי על המסלול
            </h2>
            <p>
              קורס מעשי לבעלי עסקים, לאנשי תפעול, שיווק, מכירות ושירות ולכל מי שרוצה להיכנס לתחום. מחברים בין כלים, משלבים AI בצורה אחראית ובונים תהליך
              אוטומטי אמיתי, גם בלי רקע בתכנות.
            </p>
            <h2 className="ort-h2">משך הלימודים</h2>
            <p>40 שעות אקדמיות: 10 מפגשים, אחת לשבוע, בין 17:30 ל־21:00. מתחילים ב־28 בפברואר 2027.</p>
            <h2 className="ort-h2">תנאי הקבלה ללימודים</h2>
            <p>לא נדרש ניסיון בתכנות. נדרשת שליטה בסיסית במחשב ויכולת לעבוד עם ממשקים באנגלית.</p>
          </div>
          <div className="ort-date">
            <p>פתיחת המחזור</p>
            <b dir="ltr">28.2</b>
            <p>יום ראשון, 17:30</p>
            <Countdown />
            <Cta location="date" />
          </div>
        </div>
      </section>

      <section className="ort-section ort-why" aria-labelledby="why-title">
        <Vees className="ort-vees-start" />
        <div className="ort-wrap">
          <h2 id="why-title" className="ort-h2">
            יותר מדי מהעבודה בעסק עדיין נעשית ידנית
          </h2>
          <div className="ort-two">
            <ul className="ort-pains">
              {pains.map((pain) => (
                <li key={pain}>{pain}</li>
              ))}
            </ul>
            <div className="ort-adoption">
              <p className="ort-big" dir="ltr">
                {adoption.value}
              </p>
              <p className="ort-adoption-label">{adoption.label}, לפי סקרי הלמ״ס</p>
              {adoption.points.map((p) => (
                <div key={p.when} className="ort-bar">
                  <span>{p.when}</span>
                  <i>
                    <i style={{ width: `${p.percent}%` }} />
                  </i>
                  <b dir="ltr">{p.percent}%</b>
                </div>
              ))}
              <ul>
                {stats.map((s) => (
                  <li key={s.value}>
                    <b dir="ltr">{s.value}</b>
                    <span>{s.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="ort-section" aria-labelledby="skills-title">
        <div className="ort-wrap">
          <h2 id="skills-title" className="ort-h2">
            נושאי לימוד עיקריים
          </h2>
          <ul className="ort-skills ort-box">
            {skills.map((skill) => (
              <li key={skill}>
                <Check size={22} aria-hidden="true" />
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CourseMap />

      <section className="ort-section" aria-labelledby="projects-title">
        <div className="ort-wrap">
          <h2 id="projects-title" className="ort-h2">
            דוגמאות לפרויקטים
          </h2>
          <ul className="ort-projects">
            {projectExamples.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="fit" className="ort-section ort-tint" aria-labelledby="fit-title">
        <Vees className="ort-vees-end" />
        <div className="ort-wrap">
          <h2 id="fit-title" className="ort-h2">
            למי הקורס מתאים
          </h2>
          <div className="ort-fit">
            {[audience[0], audience[2]].map((a) => (
              <div key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </div>
            ))}
            <div>
              <h3>מה מומלץ להביא</h3>
              <p>מחשב נייד, ומנוי לפחות לאחד מסוכני ה־AI:</p>
              <ul className="ort-bring">
                {agents.map((tool) => (
                  <li key={tool}>
                    <Logo tool={tool} />
                    {tool === "openai" ? "OpenAI" : tools[tool].name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="where" className="ort-section" aria-labelledby="where-title">
        <div className="ort-wrap">
          <h2 id="where-title" className="ort-h2">
            איפה לומדים
          </h2>
          <a className="ort-campus" href={MAPS} target="_blank" rel="noopener noreferrer">
            <img src="/ort/kfar-saba.jpg" alt="מבנה מכללת אורט כפר סבא" width={325} height={145} loading="lazy" />
            <span>
              <b>מכללת אורט כפר סבא</b>
              <span>{ADDRESS}</span>
              <span>לימוד בכיתה בלבד</span>
              <em>ניווט למכללה</em>
            </span>
          </a>
        </div>
      </section>

      <section id="faq" className="ort-section" aria-labelledby="faq-title">
        <div className="ort-wrap ort-narrow">
          <h2 id="faq-title" className="ort-h2">
            שאלות ותשובות
          </h2>
          <div className="ort-faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <ChevronDown size={22} aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="ort-stripe" />
      <section id="contact" className="ort-contact" aria-labelledby="contact-title">
        <div className="ort-wrap ort-contact-grid">
          <div>
            <h2 id="contact-title" className="ort-h2">
              מתעניינים בלימודים?
            </h2>
            <p>מלאו את הטופס ונחזור אליכם בהקדם.</p>
            <img className="ort-presenter" src="/ort/presenter.webp" alt="" width={800} height={1200} loading="lazy" />
          </div>
          <div className="automation-page ort-form">
            <LeadForm site="courseOrt" />
          </div>
        </div>
      </section>
    </main>

    <SideTab />

    <footer className="ort-footer">
      <Vees className="ort-vees-footer" />
      <div className="ort-wrap">
        <img src="/ort/logo.png" alt="מכללות אורט" width={124} height={50} />
        <p>
          {COURSE_NAME} · {ADDRESS}
        </p>
        <a href="/automation/privacy">מדיניות הפרטיות</a>
      </div>
    </footer>
  </div>
);

export default OrtAutomationCourse;
