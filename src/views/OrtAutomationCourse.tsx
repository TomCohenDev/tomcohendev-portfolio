import { Fragment, useEffect, useState } from "react";
import { ArrowLeft, Check, ChevronDown } from "lucide-react";
import "@/components/automation/automation.css";
import "@/components/course/ort.css";
import { LeadForm } from "@/components/automation/LeadForm";
import { adoption, audience, courseFaqs, pains, projectExamples, skills, stats, syllabus } from "@/components/course/content";
import { track } from "@/lib/analytics";

/**
 * The ORT version of the business automation course, in ORT colleges' colours (c.ort.org.il): navy, azure,
 * yellow, the magenta-to-plum stripe and the small V triangles. The syllabus and FAQ are shared with
 * /courses/business-automation (src/components/course/content.ts). No price, date or certificate appears here
 * until ORT's terms are known.
 */
export const ORT_COURSE_PATH = "/courses/business-automation-ort";
export const TITLE = "קורס אוטומציה עסקית עם AI | מכללות אורט";
export const DESCRIPTION =
  "קורס מעשי בן 10 מפגשים במכללות אורט: ממפים תהליך אמיתי מהעסק, בונים לו אוטומציה עם AI, בודקים ומציגים. בלי רקע בתכנות.";

const COURSE_NAME = "קורס אוטומציה עסקית עם AI";
const CTA = "לפרטים על המחזור הקרוב";

const facts = [
  { value: "10", label: "מפגשים, אחת לשבוע" },
  { value: "40", label: "שעות, 17:00–21:00" },
  { value: "1", label: "פרויקט אמיתי מהעסק שלכם" },
  { value: "0", label: "ניסיון בתכנות נדרש" },
];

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

/** The hero's picture: what a participant builds, running. */
const LiveFlow = () => (
  <figure className="ort-flow" aria-label="דוגמה לאוטומציה: ליד מטופס, סיווג עם AI, עדכון CRM, אישור אנושי ותשובה ללקוח">
    <ol>
      {[
        { t: "ליד חדש מטופס", s: "טריגר", c: "#fbd550" },
        { t: "AI מסווג ומנסח תשובה", s: "Claude · ChatGPT · Gemini", c: "#00a1ed" },
        { t: "ה־CRM מתעדכן ונפתחת משימה", s: "Make", c: "#22c3a6" },
        { t: "אדם מאשר", s: "נקודת בקרה", c: "#e236b8" },
        { t: "התשובה יוצאת ללקוח", s: "דוא״ל", c: "#ffffff" },
      ].map((step, i) => (
        <li key={step.t} style={{ "--c": step.c, "--i": i } as React.CSSProperties}>
          <span className="ort-flow-dot" aria-hidden="true" />
          <span className="ort-flow-t">{step.t}</span>
          <span className="ort-flow-s">{step.s}</span>
        </li>
      ))}
    </ol>
  </figure>
);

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
          <a href="#faq">שאלות</a>
        </nav>
        <a href="#contact" className="ort-btn ort-btn-small">
          להשארת פרטים
        </a>
      </div>
    </header>

    <main id="main">
      <section className="ort-hero" aria-labelledby="hero-title">
        <div className="ort-wrap ort-hero-grid">
          <div>
            <h1 id="hero-title">
              קורס אוטומציה עסקית <em>עם AI</em>
            </h1>
            <p>
              בעשרה מפגשים בוחרים תהליך אמיתי מהעבודה, בונים לו אוטומציה עם Make ועם כלי AI, בודקים אותה ומציגים. לבעלי עסקים ולאנשי תפעול, שיווק,
              מכירות ושירות.
            </p>
            <div className="ort-actions">
              <Cta location="hero" />
              <a href="#map" className="ort-link">
                למפת הקורס
              </a>
            </div>
          </div>
          <LiveFlow />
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

      <section className="ort-section ort-tint" aria-labelledby="skills-title">
        <div className="ort-wrap">
          <h2 id="skills-title" className="ort-h2">
            מה תדעו לעשות בסוף הקורס
          </h2>
          <ul className="ort-skills">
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
            {audience.map((a) => (
              <div key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="ort-section" aria-labelledby="faq-title">
        <div className="ort-wrap ort-narrow">
          <h2 id="faq-title" className="ort-h2">
            שאלות ותשובות
          </h2>
          <div className="ort-faq">
            {courseFaqs.map((f) => (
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
        <div className="ort-wrap ort-narrow">
          <h2 id="contact-title" className="ort-h2">
            מתעניינים בלימודים?
          </h2>
          <p className="ort-lead">השאירו שם, טלפון ודואר אלקטרוני, ונחזור אליכם עם פרטי המחזור הקרוב.</p>
          <div className="automation-page ort-form">
            <LeadForm site="courseOrt" />
          </div>
        </div>
      </section>
    </main>

    <footer className="ort-footer">
      <div className="ort-wrap">
        <img src="/ort/logo.png" alt="מכללות אורט" width={124} height={50} />
        <p>{COURSE_NAME}</p>
        <a href="/automation/privacy">מדיניות הפרטיות</a>
      </div>
    </footer>
  </div>
);

export default OrtAutomationCourse;
