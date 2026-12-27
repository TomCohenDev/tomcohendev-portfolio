import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { CircleCheck, Loader2, Mail, MessageCircle, Phone, Quote } from "lucide-react";
import { track } from "@/lib/analytics";
import { Squiggle } from "./Doodles";
import { CONTACT, LEAD_ENDPOINT, frequencyOptions } from "./content";
import { SITES, type SiteKey } from "./sites";

type Fields = {
  fullName: string;
  business: string;
  contact: string;
  process: string;
  tools: string;
  frequency: string;
  consent: boolean;
};

type FieldName = keyof Fields;
type Status = "idle" | "submitting" | "success" | "error" | "rate_limited";

const EMPTY: Fields = { fullName: "", business: "", contact: "", process: "", tools: "", frequency: "", consent: false };

const MESSAGES: Partial<Record<FieldName, string>> = {
  fullName: "נא לכתוב שם (לפחות שני תווים).",
  contact: "נא לכתוב מספר טלפון או כתובת דואר אלקטרוני תקינים.",
  frequency: "נא לבחור אחת מהאפשרויות.",
  consent: "כדי שאוכל לחזור אליכם, צריך לסמן את האישור.",
};

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = (v: string) => {
  const digits = v.replace(/\D/g, "");
  return /^[+\d][\d\s\-().]*$/.test(v) && digits.length >= 9 && digits.length <= 15;
};

const validate = (f: Fields, contactOnly = false) => {
  const errors: Partial<Record<FieldName, string>> = {};
  if (f.fullName.trim().length < 2) errors.fullName = MESSAGES.fullName;
  const contact = f.contact.trim();
  if (contactOnly) {
    if (!isPhone(contact)) errors.contact = "נא לכתוב מספר טלפון תקין.";
    if (!isEmail(f.tools.trim())) errors.tools = "נא לכתוב כתובת דואר אלקטרוני תקינה.";
  } else if (!isEmail(contact) && !isPhone(contact)) {
    errors.contact = MESSAGES.contact;
  }
  if (!f.consent) errors.consent = MESSAGES.consent;
  return errors;
};

const ORDER: FieldName[] = ["fullName", "contact", "tools", "consent"];

export const LeadForm = ({
  seed = [],
  onSent,
  site = "automation",
  inline = false,
}: {
  seed?: string[];
  onSent?: () => void;
  site?: SiteKey;
  /** Lays the fields out side by side, for a form in the middle of a page. Meant for `contactOnly` forms. */
  inline?: boolean;
}) => {
  const s = SITES[site];
  const contactOnly = !!s.form.contactOnly;
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState("");
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  // Items ticked on the "where does the time go" board become a starting point for the description.
  useEffect(() => {
    if (!seed.length) return;
    setFields((prev) =>
      prev.process.trim() ? prev : { ...prev, process: `מה שמוכר לי:\n${seed.map((s) => `• ${s}`).join("\n")}\n\nאצלנו בפועל: ` },
    );
  }, [seed]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
    if (status === "error" || status === "rate_limited") errorRef.current?.focus();
  }, [status]);

  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    track(`${s.event}_form_start`);
  };

  const set = <K extends FieldName>(name: K, value: Fields[K]) => {
    markStarted();
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(fields, contactOnly);
    setErrors(found);
    const first = ORDER.find((name) => found[name]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(LEAD_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...fields, website: honeypot, page: window.location.pathname }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setStatus("success");
        onSent?.();
        track(`${s.event}_form_submit_success`, { has_business: !!fields.business.trim(), frequency: fields.frequency || "none" });
        return;
      }
      if (res.status === 429) {
        setStatus("rate_limited");
        return;
      }
      if (res.status === 422 && data.fields) {
        const serverErrors: Partial<Record<FieldName, string>> = {};
        for (const key of Object.keys(data.fields) as FieldName[]) serverErrors[key] = MESSAGES[key];
        setErrors(serverErrors);
        setStatus("idle");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="a-card a-sent text-center" role="status">
        <CircleCheck className="mx-auto h-11 w-11 text-[var(--a-accent)]" strokeWidth={1.75} aria-hidden="true" />
        <h3 ref={successRef} tabIndex={-1} className="mt-4 text-2xl font-semibold text-[var(--a-ink)] outline-none">
          הפרטים נשלחו
        </h3>
        <p className="mt-2 text-[16px] text-[var(--a-muted)]">
          תודה{fields.fullName.trim() ? `, ${fields.fullName.trim().split(" ")[0]}` : ""}. {s.form.sentNote ?? "אחזור אליכם בהקדם."}
        </p>
      </div>
    );
  }

  const inputBase =
    "mt-2 block w-full rounded-xl border bg-[#141716] px-4 py-3 text-[16px] text-[var(--a-ink)] placeholder:text-[var(--a-muted)]/60 transition-colors focus:border-[var(--a-accent)] focus:shadow-[0_0_0_4px_rgba(191,149,249,0.12)]";
  const border = (name: FieldName) => (errors[name] ? "border-red-400/80" : "border-[var(--a-line)]");
  const describedBy = (name: FieldName, hint?: boolean) =>
    [hint ? id(`${name}-hint`) : "", errors[name] ? id(`${name}-error`) : ""].filter(Boolean).join(" ") || undefined;
  // In the short form every field is required, so it carries no asterisks and no note about them.
  const star = !contactOnly && <span aria-hidden="true">*</span>;
  const ErrorText = ({ name }: { name: FieldName }) =>
    errors[name] ? (
      <p id={id(`${name}-error`)} className="mt-1.5 text-[14px] text-red-300">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={`a-card space-y-6 ${inline ? "a-card-glow" : ""}`} aria-describedby={id("intro")}>
      <p id={id("intro")} className={contactOnly ? "sr-only" : "text-[14px] text-[var(--a-muted)]"}>
        {contactOnly ? (
          "כל השדות הם חובה."
        ) : (
          <>
            שדות שמסומנים ב־<span aria-hidden="true">*</span>
            <span className="sr-only">כוכבית</span> הם חובה.
          </>
        )}
      </p>

      <div
        className={
          inline ? "!mt-0 grid items-start gap-4 md:grid-cols-3" : contactOnly ? "!mt-0 grid gap-5 sm:grid-cols-2" : "space-y-6"
        }
      >
        <div className={contactOnly ? (inline ? "" : "sm:col-span-2") : "grid gap-6 sm:grid-cols-2"}>
          <div>
            <label htmlFor={id("fullName")} className="text-[15px] font-semibold text-[var(--a-ink)]">
              שם מלא {star}
            </label>
            <input
              id={id("fullName")}
              name="fullName"
              autoComplete="name"
              required
              value={fields.fullName}
              onChange={(e) => set("fullName", e.target.value)}
              onFocus={markStarted}
              aria-invalid={!!errors.fullName}
              aria-describedby={describedBy("fullName")}
              className={`${inputBase} ${border("fullName")}`}
            />
            <ErrorText name="fullName" />
          </div>
          {!contactOnly && (
            <div>
              <label htmlFor={id("business")} className="text-[15px] font-semibold text-[var(--a-ink)]">
                {s.form.businessLabel ?? "עסק או תחום פעילות"} <span className="font-normal text-[var(--a-muted)]">(לא חובה)</span>
              </label>
              <input
                id={id("business")}
                name="business"
                autoComplete="organization"
                value={fields.business}
                onChange={(e) => set("business", e.target.value)}
                onFocus={markStarted}
                className={`${inputBase} ${border("business")}`}
              />
            </div>
          )}
        </div>

        <div>
          <label htmlFor={id("contact")} className="text-[15px] font-semibold text-[var(--a-ink)]">
            {contactOnly ? "טלפון" : "טלפון או דואר אלקטרוני"} {star}
          </label>
          <input
            id={id("contact")}
            name="contact"
            type={contactOnly ? "tel" : undefined}
            autoComplete={contactOnly ? "tel" : undefined}
            dir="auto"
            required
            value={fields.contact}
            onChange={(e) => set("contact", e.target.value)}
            onFocus={markStarted}
            aria-invalid={!!errors.contact}
            aria-describedby={describedBy("contact", !contactOnly)}
            className={`${inputBase} ${border("contact")} text-start`}
          />
          {!contactOnly && (
            <p id={id("contact-hint")} className="mt-1.5 text-[14px] text-[var(--a-muted)]">
              איך הכי נוח שאחזור אליכם.
            </p>
          )}
          <ErrorText name="contact" />
        </div>

        {contactOnly ? (
          <div>
            <label htmlFor={id("tools")} className="text-[15px] font-semibold text-[var(--a-ink)]">
              דואר אלקטרוני
            </label>
            <input
              id={id("tools")}
              name="tools"
              type="email"
              autoComplete="email"
              dir="auto"
              required
              value={fields.tools}
              onChange={(e) => set("tools", e.target.value)}
              onFocus={markStarted}
              aria-invalid={!!errors.tools}
              aria-describedby={describedBy("tools")}
              className={`${inputBase} ${border("tools")} text-start`}
            />
            <ErrorText name="tools" />
          </div>
        ) : (
          <>
            <div>
              <label htmlFor={id("process")} className="text-[15px] font-semibold text-[var(--a-ink)]">
                {s.form.processLabel} <span className="font-normal text-[var(--a-muted)]">(לא חובה)</span>
              </label>
              <textarea
                id={id("process")}
                name="process"
                rows={5}
                value={fields.process}
                onChange={(e) => set("process", e.target.value)}
                onFocus={markStarted}
                aria-describedby={describedBy("process", true)}
                className={`${inputBase} ${border("process")} resize-y leading-relaxed`}
              />
              <p id={id("process-hint")} className="mt-1.5 text-[14px] leading-relaxed text-[var(--a-muted)]">
                {s.form.processHint}
              </p>
            </div>

            <div>
              <label htmlFor={id("tools")} className="text-[15px] font-semibold text-[var(--a-ink)]">
                {s.form.toolsLabel} <span className="font-normal text-[var(--a-muted)]">(לא חובה)</span>
              </label>
              <input
                id={id("tools")}
                name="tools"
                value={fields.tools}
                onChange={(e) => set("tools", e.target.value)}
                onFocus={markStarted}
                aria-describedby={id("tools-hint")}
                className={`${inputBase} ${border("tools")}`}
              />
              <p id={id("tools-hint")} className="mt-1.5 text-[14px] text-[var(--a-muted)]">
                {s.form.toolsHint}
              </p>
            </div>
          </>
        )}
      </div>

      {s.form.showFrequency && (
        <fieldset>
          <legend className="text-[15px] font-semibold text-[var(--a-ink)]">
            כמה פעמים התהליך קורה? <span className="font-normal text-[var(--a-muted)]">(לא חובה)</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {frequencyOptions.map((opt) => {
              const on = fields.frequency === opt.value;
              return (
                <label
                  key={opt.value}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-[15px] transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--a-accent)] ${
                    on
                      ? "border-[var(--a-accent)] bg-[var(--a-accent)]/15 text-[var(--a-ink)]"
                      : "border-[var(--a-line)] text-[var(--a-muted)] hover:text-[var(--a-ink)]"
                  }`}
                >
                  <input
                    type="radio"
                    name="frequency"
                    value={opt.value}
                    checked={on}
                    onChange={() => set("frequency", opt.value)}
                    className="sr-only"
                  />
                  {opt.label}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Honeypot for bots. Hidden from people and from assistive tech. */}
      <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label>
          אתר
          <input tabIndex={-1} autoComplete="off" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      <div className={inline ? "flex flex-wrap items-center justify-between gap-4" : "space-y-6"}>
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed text-[var(--a-ink)]">
            <input
              type="checkbox"
              name="consent"
              checked={fields.consent}
              onChange={(e) => set("consent", e.target.checked)}
              aria-invalid={!!errors.consent}
              aria-describedby={describedBy("consent")}
              className="mt-1 h-[18px] w-[18px] flex-none accent-[#bf95f9]"
            />
            <span>
              אני מאשר/ת שתחזרו אליי בנוגע לפנייה הזו. {star}
              <span className="mt-1 block text-[14px] text-[var(--a-muted)]">
                הפרטים משמשים רק לטיפול בפנייה.{" "}
                <a href="/automation/privacy" className="underline underline-offset-2 hover:text-[var(--a-ink)]">
                  מדיניות הפרטיות
                </a>
              </span>
            </span>
          </label>
          <ErrorText name="consent" />
        </div>

        {(status === "error" || status === "rate_limited") && (
          <div
            ref={errorRef}
            tabIndex={-1}
            role="alert"
            className="basis-full rounded-xl border border-red-400/50 bg-red-400/[0.07] px-4 py-3 text-[15px] leading-relaxed text-[var(--a-ink)] outline-none"
          >
            {status === "rate_limited" ? (
              <>נשלחו כמה פניות ברצף. נסו שוב בעוד דקה.</>
            ) : s.hideContact ? (
              <>משהו השתבש והפנייה לא נשלחה. נסו שוב בעוד כמה דקות.</>
            ) : (
              <>
                משהו השתבש והפנייה לא נשלחה. אפשר לנסות שוב, או לפנות אליי ישירות בטלפון{" "}
                <a href={`tel:${CONTACT.phoneTel}`} className="font-semibold underline" dir="ltr">
                  {CONTACT.phoneDisplay}
                </a>{" "}
                או בדואר אלקטרוני{" "}
                <a href={`mailto:${CONTACT.email}`} className="font-semibold underline" dir="ltr">
                  {CONTACT.email}
                </a>
                .
              </>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className={`a-btn a-btn-solid justify-center disabled:cursor-wait disabled:opacity-70 ${inline ? "max-md:w-full" : "w-full"}`}
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              שולח…
            </>
          ) : (
            (s.form.submitLabel ?? "לתיאום שיחת היכרות")
          )}
        </button>
      </div>
    </form>
  );
};

type ContactQuote = { text: string; name: string; source?: ReactNode };

const AUTOMATION_HEADING = (
  <>
    בואו נמצא איפה העסק שלכם{" "}
    <span className="relative inline-block">
      מאבד זמן וכסף
      <Squiggle className="absolute -bottom-3 start-0 h-3 w-full text-[#f49ac1]" />
    </span>
  </>
);

const AUTOMATION_INTRO =
  "מה קורה היום, באילו כלים אתם משתמשים ואיפה התהליך נתקע? נבדוק יחד אם אוטומציה יכולה לעזור. הצטרפו לאלפי עסקים בישראל שכבר משתמשים בבינה מלאכותית.";

// Quote from Yonatan (Nightwing).
const AUTOMATION_QUOTE: ContactQuote = {
  text: "תום הבין מהר את המגבלות של העסק שלנו ואת הצרכים שלנו. בזכות המערכת שהוא בנה לנו חסכנו אלפי שקלים, ויכולנו לקבל ולעקוב אחרי הזמנות בלי מאמץ בכלל.",
  name: "יונתן",
  source: (
    <>
      <bdi>Nightwing</bdi>
    </>
  ),
};

export const ContactSection = ({
  seed = [],
  site = "automation",
  heading = AUTOMATION_HEADING,
  intro = AUTOMATION_INTRO,
  quote = AUTOMATION_QUOTE,
}: {
  seed?: string[];
  site?: SiteKey;
  heading?: ReactNode;
  intro?: string;
  /** null leaves the quote out. */
  quote?: ContactQuote | null;
}) => {
  const ev = SITES[site].event;
  const whatsappHref = SITES[site].whatsappHref ?? CONTACT.whatsappHref;
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" aria-labelledby="contact-title" className="a-grid-bg isolate border-t border-[var(--a-line)]">
      {/* On desktop the portrait is pinned to the bottom of this box, so it stands on the section's bottom edge.
          After sending, the form shrinks to a short message, so extra bottom room keeps the portrait clear of the text. */}
      <div className={`relative mx-auto grid max-w-6xl gap-12 px-5 py-24 md:px-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16 ${sent ? "lg:pb-[20rem]" : ""}`}>
        {/* Desktop: the quote lines up with the top of the form; the rest is centred in the space below it,
            above the room reserved for the portrait at the bottom. */}
        <div className="lg:flex lg:flex-col lg:self-stretch lg:pb-[13rem]">
          {quote && (
            <figure className="mb-12 rounded-2xl border border-[var(--a-accent)]/30 bg-[#222524] p-6 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.9)] lg:max-w-[25rem]">
              <Quote className="h-7 w-7 text-[var(--a-accent)] max-md:mx-auto" aria-hidden="true" />
              <blockquote className="mt-3 text-xl font-medium leading-relaxed text-[var(--a-ink)] md:text-2xl">{quote.text}</blockquote>
              <figcaption className="mt-3 text-[15px] text-[var(--a-muted)]">
                <span className="text-[var(--a-ink)]">{quote.name}</span>
                {quote.source && <> · {quote.source}</>}
              </figcaption>
            </figure>
          )}
          <div className="lg:my-auto">
            <h2 id="contact-title" className="a-h2 relative">
              {heading}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[var(--a-muted)] lg:pe-8">{intro}</p>
            <ul className="mt-8 space-y-3 text-[16px]">
              <li>
                <a
                  href={`tel:${CONTACT.phoneTel}`}
                  onClick={() => track(`${ev}_contact_click`, { method: "phone", location: "contact" })}
                  className="inline-flex items-center gap-3 text-[var(--a-ink)] hover:text-[var(--a-accent)]"
                >
                  <Phone className="h-5 w-5 text-[var(--a-accent)]" aria-hidden="true" />
                  <span className="sr-only">טלפון: </span>
                  <span dir="ltr">{CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track(`${ev}_contact_click`, { method: "whatsapp", location: "contact" })}
                  className="inline-flex items-center gap-3 text-[var(--a-ink)] hover:text-[var(--a-accent)]"
                >
                  <MessageCircle className="h-5 w-5 text-[var(--a-accent)]" aria-hidden="true" />
                  וואטסאפ<span className="sr-only"> (נפתח בחלון חדש)</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  onClick={() => track(`${ev}_contact_click`, { method: "email", location: "contact" })}
                  className="inline-flex items-center gap-3 text-[var(--a-ink)] hover:text-[var(--a-accent)]"
                >
                  <Mail className="h-5 w-5 text-[var(--a-accent)]" aria-hidden="true" />
                  <span className="sr-only">דואר אלקטרוני: </span>
                  <span dir="ltr">{CONTACT.email}</span>
                </a>
              </li>
            </ul>
          </div>
          <img
            src="/automation/tom.png"
            alt="איור של תום כהן מנופף לשלום"
            width={1402}
            height={1122}
            loading="lazy"
            className="mt-10 w-56 translate-y-[2.32%] drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)] max-lg:-mb-12 max-md:mx-auto sm:w-64 lg:absolute lg:bottom-0 lg:right-8 lg:mt-0 lg:w-[22rem]"
          />
        </div>
        {/* The doodle sits behind the form without moving it: the phone and the dotted trail rise into the empty
            space above the form (the top padding of this section plus the bottom padding of the one before), then
            the trail runs down the side to the envelope. The doodle is 921 units wide and the form spans 682 of
            them from 128 in, so the horizontal values hold at every desktop width. It is sized for the full form,
            so it goes away once the form is replaced by the short thank-you message. */}
        <div className="relative">
          {!sent && (
            <img
              src="/automation/contact.svg"
              alt=""
              width={921}
              height={1545}
              loading="lazy"
              className="pointer-events-none absolute left-[-18.8%] top-0 -z-10 hidden w-[135%] max-w-none -translate-y-[14.5%] opacity-80 lg:block"
            />
          )}
          <LeadForm seed={seed} site={site} onSent={() => setSent(true)} />
        </div>
      </div>
    </section>
  );
};
