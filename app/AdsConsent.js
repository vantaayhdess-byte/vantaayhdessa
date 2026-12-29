"use client";

import { useEffect, useState } from "react";

const TAG_ID = "AW-18664156201";
const CONVERSION = "AW-18664156201/k5B2CJe269cdEKnY4cNF";
const KEY = "vantaa-ads-consent-v1";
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
  padding: "10px 15px", minHeight: 44, border: "1px solid #174b78", borderRadius: 8,
  background: "#fff", color: "#174b78", fontSize: "0.95rem", fontWeight: 700,
  cursor: "pointer", fontFamily: "inherit"
};

export default function AdsConsent() {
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
      if (!document.getElementById(SCRIPT_ID) || typeof window.gtag !== "function") return;
      window.gtag("event", "conversion", { send_to: CONVERSION });
      // Do not prevent or delay the visitor's ordinary telephone link.
    };
    document.addEventListener("click", reportPhoneClick, true);
    return () => document.removeEventListener("click", reportPhoneClick, true);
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
  const showBanner = choice === "pending" || settingsOpen;
  if (!showBanner) {
    return <button type="button" onClick={() => setSettingsOpen(true)} style={{ ...buttonStyle, position: "fixed", zIndex: 1100, bottom: 12, right: 12, fontSize: "0.8rem", padding: "6px 12px", background: "#fff", boxShadow: "0 2px 10px #0002" }}>Evästeasetukset</button>;
  }
  return (
    <section aria-label="Evästeasetukset" style={{ position: "fixed", zIndex: 1100, bottom: 12, left: "50%", transform: "translateX(-50%)", width: "min(640px, calc(100% - 24px))", maxHeight: "calc(100dvh - 24px)", overflowY: "auto", boxSizing: "border-box", padding: 18, border: "1px solid #bfd0de", borderRadius: 14, background: "#fff", color: "#142b3e", boxShadow: "0 6px 32px #0003", fontSize: "0.95rem", lineHeight: 1.5 }}>
      <h2 style={{ margin: "0 0 8px", fontSize: "1.2rem", color: "#174b78" }}>Evästeet ja mainonnan mittaus</h2>
      <p style={{ margin: "0 0 8px" }}>Vantaa yhdessä ry käyttää vapaaehtoista Google Ads -mittausta selvittääkseen, auttavatko mainokset löytämään yhdistyksen toiminnan. Jos annat luvan, Google voi käsitellä sivun osoitetta, selaimen ja laitteen tietoja, IP-osoitetta ja puhelinlinkin klikkausta sekä käyttää mittausevästeitä. Mittausta ei käytetä mainosten personointiin.</p>
      <p style={{ margin: "0 0 12px" }}>Mittaus on oletusarvoisesti pois päältä. Valintasi tallentuu selaimeesi 6 kuukaudeksi. Voit perua tai muuttaa valintaa koska tahansa kohdasta Evästeasetukset. Sivusto toimii myös ilman mittausta. <a href="https://policies.google.com/technologies/partner-sites?hl=fi" target="_blank" rel="noopener noreferrer" style={{ color: "#174b78", textDecoration: "underline" }}>Googlen tietojen käyttö</a> · <a href="/yhteystiedot" style={{ color: "#174b78", textDecoration: "underline" }}>Yhdistyksen yhteystiedot</a>.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <button type="button" style={buttonStyle} onClick={() => choose("rejected")}>Hylkää mittaus</button>
        <button type="button" style={buttonStyle} onClick={() => choose("accepted")}>Salli mittaus</button>
        {choice !== "pending" && <button type="button" style={buttonStyle} onClick={() => setSettingsOpen(false)}>Sulje</button>}
      </div>
    </section>
  );
}
