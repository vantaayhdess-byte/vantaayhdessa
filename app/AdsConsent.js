"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { dirOf, href, languages, texts } from "./lib/i18n";

const TAG_ID = "AW-18664156201";
const PHONE_CLICK = "AW-18664156201/k5B2CJe269cdEKnY4cNF";
const FORM_SENT = "AW-18664156201/s7XTCOnJjdgdEKnY4cNF";
// v2: mittaukseen lisättiin lomakkeen lähetys, joten lupa kysytään uudelleen.
const KEY = "vantaa-ads-consent-v2";
const MAX_AGE = 180 * 24 * 60 * 60 * 1000;
const SCRIPT_ID = "vantaa-google-ads-tag";
const DENIED = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" };
const GRANTED = { ...DENIED, ad_storage: "granted", ad_user_data: "granted" };

function readChoice() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && (saved.value === "accepted" || saved.value === "rejected") &&
        typeof saved.time === "number" && Date.now() >= saved.time && Date.now() - saved.time < MAX_AGE) {
      return saved.value;
    }
  } catch { /* Storage may be unavailable; ask again. */ }
  return "pending";
}

function saveChoice(value) {
  try { localStorage.setItem(KEY, JSON.stringify({ value, time: Date.now() })); }
  catch { /* The choice still applies on this page. */ }
}

function startMeasurement() {
  // Preview and beta deployments must not send production measurement data.
  if (!["vantaayhdessary.fi", "www.vantaayhdessary.fi"].includes(window.location.hostname)) return;
  if (document.getElementById(SCRIPT_ID)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", DENIED);
  window.gtag("consent", "update", GRANTED);
  window.gtag("set", "allow_ad_personalization_signals", false);
  window.gtag("js", new Date());
  window.gtag("config", TAG_ID, { allow_ad_personalization_signals: false });
  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + TAG_ID;
  document.head.appendChild(script);
}

function report(target) {
  if (!document.getElementById(SCRIPT_ID) || typeof window.gtag !== "function") return;
  window.gtag("event", "conversion", { send_to: target });
}

function clearMeasurement() {
  if (document.getElementById(SCRIPT_ID) && typeof window.gtag === "function") {
    window.gtag("consent", "update", DENIED);
  }
  // Remove accessible first-party Google Ads measurement cookies on withdrawal.
  for (const entry of document.cookie.split(";")) {
    const name = entry.trim().split("=")[0];
    if (/^(_gcl_|_gac_)/.test(name)) {
      for (const domain of ["", "; domain=" + window.location.hostname, "; domain=.vantaayhdessary.fi"]) {
        document.cookie = name + "=; Max-Age=0; path=/" + domain;
      }
    }
  }
}

const buttonStyle = {
  padding: "10px 15px", minHeight: 44, border: "1px solid #035AA4", borderRadius: 8,
  background: "#fff", color: "#035AA4", fontSize: "0.95rem", fontWeight: 700,
  cursor: "pointer", fontFamily: "inherit"
};

export default function AdsConsent() {
  const pathname = usePathname();
  const [choice, setChoice] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    setChoice(readChoice());
    const sync = (event) => {
      if (event.key !== KEY && event.key !== null) return;
      const next = readChoice();
      if (next !== "accepted" && document.getElementById(SCRIPT_ID)) {
        clearMeasurement();
        window.location.reload();
        return;
      }
      setChoice(next);
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (choice !== "accepted") return;
    startMeasurement();
    const reportPhoneClick = (event) => {
      if (!event.isTrusted || event.defaultPrevented || event.button !== 0 || !(event.target instanceof Element)) return;
      if (!event.target.closest('a[href^="tel:"]')) return;
      report(PHONE_CLICK);
      // Do not prevent or delay the visitor's ordinary telephone link.
    };
    // ContactForm ilmoittaa vain onnistuneesta lähetyksestä. Lomakkeen nimeä tai sisältöä ei välitetä.
    const reportFormSent = () => report(FORM_SENT);
    document.addEventListener("click", reportPhoneClick, true);
    window.addEventListener("lomake-lahetetty", reportFormSent);
    return () => {
      document.removeEventListener("click", reportPhoneClick, true);
      window.removeEventListener("lomake-lahetetty", reportFormSent);
    };
  }, [choice]);

  function choose(value) {
    const wasMeasuring = Boolean(document.getElementById(SCRIPT_ID));
    saveChoice(value);
    setChoice(value);
    setSettingsOpen(false);
    if (value === "rejected" && wasMeasuring) {
      clearMeasurement();
      // A fresh document prevents a previously loaded script from sending further events.
      window.location.reload();
    }
  }

  if (choice === null) return null;
  const first = pathname.split("/")[1];
  const lang = languages.includes(first) ? first : "fi", t = texts[lang].cookies;
  const showBanner = choice === "pending" || settingsOpen;
  if (!showBanner) {
    return <div className="cookie-settings" lang={lang} dir={dirOf(lang)}><div className="wrap"><button type="button" onClick={() => setSettingsOpen(true)}>{t.settings}</button></div></div>;
  }
  return (
    <section lang={lang} dir={dirOf(lang)} aria-label={t.settings} style={{ position: "fixed", zIndex: 1100, bottom: 12, left: "50%", transform: "translateX(-50%)", width: "min(640px, calc(100% - 24px))", maxHeight: "calc(100dvh - 24px)", overflowY: "auto", boxSizing: "border-box", padding: 18, border: "1px solid #bfd0de", borderRadius: 14, background: "#fff", color: "#0D2B4E", boxShadow: "0 6px 32px #0003", fontSize: "0.95rem", lineHeight: 1.5 }}>
      <h2 style={{ margin: "0 0 8px", fontSize: "1.2rem", color: "#035AA4" }}>{t.title}</h2>
      <p style={{ margin: "0 0 8px" }}>{t.text}</p>
      <p style={{ margin: "0 0 12px" }}>{t.text2} <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" style={{ color: "#035AA4", textDecoration: "underline" }}>{t.google}</a> · <a href={href(lang, "/yhteystiedot")} style={{ color: "#035AA4", textDecoration: "underline" }}>{t.contact}</a>.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <button type="button" style={buttonStyle} onClick={() => choose("rejected")}>{t.reject}</button>
        <button type="button" style={buttonStyle} onClick={() => choose("accepted")}>{t.accept}</button>
        {choice !== "pending" && <button type="button" style={buttonStyle} onClick={() => setSettingsOpen(false)}>{t.close}</button>}
      </div>
    </section>
  );
}
