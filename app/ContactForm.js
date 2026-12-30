"use client";

import { useEffect, useId, useRef, useState } from "react";
import { isVisible, toText, validate } from "./lib/forms";

const ADDRESS = "info@vantaayhdessary.fi";
const texts = {
  fi: { required: "pakollinen", fix: "Tarkista merkityt kohdat.", choose: "Valitse vaihtoehto.", fill: "Täytä tämä kohta.", accept: "Hyväksy tämä kohta.", sending: "Lähetetään…", sentTitle: "Viesti on lähetetty", mailTitle: "Lähetä viesti vielä sähköpostilla", mail: "Vastauksesi ovat valmiina viestissä. Avaa sähköposti ja paina Lähetä. Sähköpostiosoitteesi näkyy meille.", open: "Avaa sähköposti", copy: "Kopioi teksti", copied: "Teksti kopioitu", or: "Voit myös soittaa 046 844 2177 tai lähettää tekstin osoitteeseen", back: "Muokkaa vastauksia" },
  en: { required: "required", fix: "Check the marked fields.", choose: "Choose an option.", fill: "Fill in this field.", accept: "Please accept this.", sending: "Sending…", sentTitle: "Your message has been sent", mailTitle: "Send your message by email", mail: "Your answers are ready in the message. Open your email and press Send. We will see your email address.", open: "Open email", copy: "Copy text", copied: "Text copied", or: "You can also call 046 844 2177 or send the text to", back: "Edit answers" },
  so: { required: "waa qasab", fix: "Hubi meelaha la calaamadeeyay.", choose: "Dooro mid.", fill: "Buuxi meeshan.", accept: "Fadlan oggolow qodobkan.", sending: "Waa la dirayaa…", sentTitle: "Fariintaada waa la diray", mailTitle: "Fariinta iimayl ku dir", mail: "Jawaabahaagu waxay diyaar ku yihiin fariinta. Fur iimaylkaaga oo riix Dir. Cinwaanka iimaylkaaga waan arki doonnaa.", open: "Fur iimaylka", copy: "Koobi qoraalka", copied: "Qoraalka waa la koobiyeeyay", or: "Waxaad sidoo kale wici kartaa 046 844 2177 ama qoraalka u dir", back: "Wax ka beddel jawaabaha" },
  ar: { required: "إلزامي", fix: "تحقق من الحقول المحددة.", choose: "اختر أحد الخيارات.", fill: "املأ هذا الحقل.", accept: "يرجى الموافقة على هذا البند.", sending: "جارٍ الإرسال…", sentTitle: "تم إرسال رسالتك", mailTitle: "أرسل رسالتك بالبريد الإلكتروني", mail: "إجاباتك جاهزة في الرسالة. افتح بريدك الإلكتروني واضغط على إرسال. سيظهر لنا عنوان بريدك الإلكتروني.", open: "افتح البريد الإلكتروني", copy: "انسخ النص", copied: "تم نسخ النص", or: "يمكنك أيضًا الاتصال بالرقم 046 844 2177 أو إرسال النص إلى", back: "عدّل الإجابات" },
};

function Field({ field: f, value, error, t, onChange }) {
  const id = useId();
  const describedBy = [f.hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const label = <>{f.label}{f.required && <span className="required"> ({t.required})</span>}</>;
  const message = error && <p className="field-error" id={`${id}-error`}>{f.type === "consent" ? t.accept : f.options ? t.choose : t.fill}</p>;
  if (f.type === "consent") return (
    <div className="field" data-field={f.name}>
      <label className="choice consent"><input type="checkbox" checked={value === true} onChange={(e) => onChange(e.target.checked)} aria-invalid={error || undefined} aria-describedby={describedBy} /><span>{label}</span></label>
      {message}
    </div>
  );
  if (f.options) return (
    <fieldset className="field" data-field={f.name} aria-describedby={describedBy}>
      <legend>{label}</legend>
      {f.hint && <p className="field-hint" id={`${id}-hint`}>{f.hint}</p>}
      <div className={f.compact ? "choices compact" : "choices"}>
        {f.options.map((o) => {
          const multi = f.type === "checkbox";
          const checked = multi ? (value || []).includes(o.value) : value === o.value;
          return (
            <label className="choice" key={o.value}>
              <input type={f.type} name={`${id}-${f.name}`} checked={checked} onChange={() => onChange(multi ? (checked ? value.filter((v) => v !== o.value) : [...(value || []), o.value]) : o.value)} />
              <span>{o.label}{o.detail && <small>{o.detail}</small>}</span>
            </label>
          );
        })}
      </div>
      {message}
    </fieldset>
  );
  const props = { id, value: value || "", maxLength: f.max, required: f.required, "aria-invalid": error || undefined, "aria-describedby": describedBy, onChange: (e) => onChange(e.target.value) };
  return (
    <div className={f.half ? "field half" : "field"} data-field={f.name}>
      <label className="field-label" htmlFor={id}>{label}</label>
      {f.hint && <p className="field-hint" id={`${id}-hint`}>{f.hint}</p>}
      {f.type === "textarea" ? <textarea rows={5} {...props} /> : <input type={f.type} autoComplete={f.autoComplete} {...props} />}
      {message}
    </div>
  );
}

export default function ContactForm({ form, subject, fields, submit, sentText, lang = "fi" }) {
  const t = texts[lang];
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState([]);
  const [state, setState] = useState("editing");
  const [copied, setCopied] = useState(false);
  const started = useRef(0), root = useRef(null), result = useRef(null), trap = useRef(null);
  useEffect(() => { started.current = Date.now(); }, []);
  useEffect(() => { if (state === "sent" || state === "email") result.current?.focus(); }, [state]);

  async function onSubmit(event) {
    event.preventDefault();
    const check = validate(fields, values);
    setErrors(check.errors);
    if (check.errors.length) {
      root.current.querySelector(`[data-field="${check.errors[0]}"]`)?.querySelector("input,textarea")?.focus();
      return;
    }
    setState("sending");
    try {
      const response = await fetch("/api/lomake", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ form, values: check.clean, website: trap.current.value, elapsed: Date.now() - started.current }) });
      setState(response.ok ? "sent" : "email");
      if (response.ok) window.dispatchEvent(new Event("lomake-lahetetty"));
    } catch { setState("email"); }
  }

  if (state === "sent") return <div className="form-result" ref={result} tabIndex={-1} role="status"><h2>{t.sentTitle}</h2><p>{sentText}</p></div>;
  if (state === "email") {
    const text = toText(fields, validate(fields, values).clean);
    return (
      <div className="form-result" ref={result} tabIndex={-1}>
        <h2>{t.mailTitle}</h2><p>{t.mail}</p>
        <div className="actions">
          <a className="button" href={`mailto:${ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`}>{t.open}</a>
          <button className="button secondary" type="button" onClick={async () => { try { await navigator.clipboard.writeText(text); setCopied(true); } catch { setCopied(false); } }}>{copied ? t.copied : t.copy}</button>
        </div>
        <pre lang="fi" dir="ltr">{text}</pre>
        <p>{t.or} <a href={`mailto:${ADDRESS}`}>{ADDRESS}</a>.</p>
        <button className="link-button" type="button" onClick={() => setState("editing")}>{t.back}</button>
      </div>
    );
  }
  return (
    <form className="contact-form" ref={root} onSubmit={onSubmit} noValidate>
      {fields.filter((f) => isVisible(f, values)).map((f) => (
        <Field key={f.name} field={f} value={values[f.name]} error={errors.includes(f.name)} t={t}
          onChange={(v) => { setValues((old) => ({ ...old, [f.name]: v })); setErrors((old) => old.filter((n) => n !== f.name)); }} />
      ))}
      <div className="trap" aria-hidden="true"><label>Website<input ref={trap} tabIndex={-1} autoComplete="off" /></label></div>
      <div className="form-end">
        <button className="button" type="submit" disabled={state === "sending"}>{state === "sending" ? t.sending : submit}</button>
        <p className="field-error" role="alert">{errors.length > 0 ? t.fix : ""}</p>
      </div>
    </form>
  );
}
