import { adviceFields } from "./advice";

const opts = (...values) => values.map((value) => ({ value, label: value }));

export const feedbackFields = [
  { name: "toiminta", report: "Toiminta", type: "checkbox", label: "Mistä toiminnasta annat palautetta?", hint: "Voit valita useita.", required: true,
    options: opts("Kohtaamiskeskus", "Neuvonta", "Lasten ja nuorten liikunta", "Aikuisten liikunta", "Tyttöjen kerhot", "Poikien kerho", "Nuorten aikuisten illat", "Leirit, retket ja tapahtumat", "Ruokajakelu", "Kotisivut ja viestintä") },
  { name: "arvio", report: "Arvio", type: "radio", label: "Millainen kokemuksesi oli?", required: true, compact: true, options: opts("Erittäin hyvä", "Hyvä", "Ei hyvä eikä huono", "Huono", "Erittäin huono") },
  { name: "tervetullut", report: "Tunsi itsensä tervetulleeksi", type: "radio", label: "Tunsitko itsesi tervetulleeksi?", compact: true, options: opts("Kyllä", "Osittain", "En") },
  { name: "loysi", report: "Löysi toiminnan", type: "checkbox", label: "Mistä löysit toimintamme?", options: opts("Ystävä tai perhe", "Koulu", "Nuorisotila", "Instagram", "Facebook", "Kotisivu", "Google", "Juliste tai esite") },
  { name: "viesti", report: "Palaute", type: "textarea", label: "Mikä oli hyvää ja mitä voisimme parantaa?", hint: "Älä kirjoita kenenkään nimeä tai muita henkilötietoja.", max: 900 },
  { name: "vastaus", report: "Vastausosoite", type: "text", label: "Haluatko vastauksen? Kirjoita sähköpostisi tai puhelinnumerosi (vapaaehtoinen)", hint: "Jätä tyhjäksi, jos haluat antaa palautteen nimettömänä.", max: 120 },
];

export const membershipFields = [
  { name: "laji", report: "Jäsenlaji", type: "radio", label: "Millaiseksi jäseneksi haet?", required: true, options: [
    { value: "Varsinainen jäsen", label: "Varsinainen jäsen", detail: "Henkilö. Sinulla on yksi ääni yhdistyksen kokouksessa." },
    { value: "Kannattajajäsen", label: "Kannattajajäsen", detail: "Henkilö tai yhteisö. Voit osallistua ja puhua kokouksessa, mutta et äänestää." },
  ] },
  { name: "etunimet", report: "Etunimet", type: "text", label: "Etunimet", required: true, max: 100, half: true, autoComplete: "given-name" },
  { name: "sukunimi", report: "Sukunimi", type: "text", label: "Sukunimi", required: true, max: 80, half: true, autoComplete: "family-name" },
  { name: "kotikunta", report: "Kotikunta", type: "text", label: "Kotikunta", required: true, max: 60, half: true },
  { name: "puhelin", report: "Puhelin", type: "tel", label: "Puhelin", required: true, max: 30, half: true, autoComplete: "tel" },
  { name: "sahkoposti", report: "Sähköposti", type: "email", label: "Sähköposti", hint: "Lähetämme kokouskutsut sähköpostilla.", required: true, max: 120, autoComplete: "email" },
  { name: "tiedotekieli", report: "Tiedotteiden kieli", type: "radio", label: "Millä kielellä haluat tiedotteet? (vapaaehtoinen)", compact: true, options: opts("Suomi", "Englanti", "Somali", "Arabia") },
  { name: "yhteiso", report: "Yhteisö ja Y-tunnus", type: "text", label: "Yhteisön nimi ja Y-tunnus", hint: "Täytä vain, jos yhteisö hakee kannattajajäseneksi. Kirjoita silloin yhteyshenkilön nimi nimikenttiin.", max: 140, when: { name: "laji", value: "Kannattajajäsen" } },
  { name: "ika", report: "Hakijan ikä", type: "radio", label: "Oletko täyttänyt 18 vuotta?", required: true, compact: true, options: opts("Kyllä", "En") },
  { name: "huoltaja", report: "Huoltajan nimi ja puhelin", type: "text", label: "Huoltajan nimi ja puhelinnumero", hint: "Pyydämme huoltajalta suostumuksen ennen jäsenyyden hyväksymistä.", required: true, max: 140, when: { name: "ika", value: "En" } },
  { name: "tarkoitus", report: "Hyväksyy tarkoituksen", type: "consent", label: "Hyväksyn yhdistyksen tarkoituksen: maahanmuuttajien sopeutumisen edistämisen, oman kulttuurin ja kielen säilyttämisen sekä kulttuurien välisen yhteistyön (säännöt 2 §).", required: true },
  { name: "maksu", report: "Hyväksyy maksun", type: "consent", label: "Ymmärrän, että jäsenmaksu on 10 € vuodessa ja että saan maksuohjeet, kun hallitus on hyväksynyt hakemukseni.", required: true },
];

export const forms = {
  neuvonta: { subject: "Kotisivu: neuvontapyyntö", fields: adviceFields("fi") },
  palaute: { subject: "Kotisivu: palaute", fields: feedbackFields },
  jasenyys: { subject: "Kotisivu: jäsenhakemus", fields: membershipFields },
};

export const isVisible = (field, values) => !field.when || values[field.when.name] === field.when.value;

// Sama tarkistus selaimessa ja palvelimella. Palauttaa virheelliset kentät ja puhdistetut arvot.
export function validate(fields, input) {
  const clean = {}, errors = [];
  for (const f of fields) {
    if (!isVisible(f, input)) continue;
    let v = input[f.name];
    if (f.type === "checkbox") {
      v = Array.isArray(v) ? f.options.map((o) => o.value).filter((o) => v.includes(o)) : [];
      if (f.required && !v.length) errors.push(f.name);
    } else if (f.type === "radio") {
      v = f.options.some((o) => o.value === v) ? v : "";
      if (f.required && !v) errors.push(f.name);
    } else if (f.type === "consent") {
      v = v === true;
      if (f.required && !v) errors.push(f.name);
    } else {
      v = typeof v === "string" ? v.trim() : "";
      if (f.type !== "textarea") v = v.replace(/[\r\n]+/g, " ");
      if ((f.required && !v) || v.length > f.max) errors.push(f.name);
      else if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errors.push(f.name);
    }
    clean[f.name] = v;
  }
  return { clean, errors };
}

export function toText(fields, clean) {
  return fields.filter((f) => f.name in clean).map((f) => {
    const v = clean[f.name];
    const text = Array.isArray(v) ? v.join(", ") : v === true ? "kyllä" : v;
    return text ? `${f.report}: ${text}` : null;
  }).filter(Boolean).join("\n");
}
