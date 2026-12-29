// Viikko-ohjelma ja liikuntavuorot. Muokkaa aikoja vain tässä tiedostossa. Neuvonta-ajat ovat tiedostossa lib/advice.js.
const KESKUS = "Toimintakeskus, Myyräncolo 2. krs";

export const week = [
  { day: "Maanantai", items: [
    { time: "17–20", title: "Tyttöjen vapaa-ajan kerho, 13–17 v", place: "Myyrmäen nuorisotalo", note: "Kuukauden ensimmäinen maanantai" },
  ] },
  { day: "Tiistai", items: [
    { time: "10–14", title: "Neuvonta ja ohjaus", place: KESKUS, href: "/neuvonta" },
    { time: "11–14", title: "Yhteinen pöytä, ruokajakelu", place: KESKUS },
    { time: "17–20", title: "Poikien kerho, 10–15 v", place: KESKUS },
  ] },
  { day: "Keskiviikko", items: [
    { time: "17–19", title: "Nuorten aikuisten illat", place: "Skenesali" },
    { time: "17–21", title: "Kohtaamiskeskus auki", place: KESKUS },
  ] },
  { day: "Torstai", items: [
    { time: "17–19", title: "Tyttöjen kerho, 10–13 v", place: "Myyrmäen asukastila" },
    { time: "17–21", title: "Kohtaamiskeskus auki", place: KESKUS },
  ] },
  { day: "Perjantai–sunnuntai", items: [
    { time: "17–21", title: "Kohtaamiskeskus auki", place: KESKUS },
    { time: "", title: "Liikuntavuorot viidessä koulussa", place: "Katso ajat kouluittain", href: "/liikuntavuorot" },
  ] },
];

export const sports = [
  { school: "Pähkinärinteen koulu", area: "Pähkinärinne", times: ["pe–su 20–22"] },
  { school: "Lehtikuusen koulu", area: "Hakunila", times: ["pe 21–22", "la 18–19", "su 19–21"] },
  { school: "Länsimäen koulu", area: "Länsimäki", times: ["ke 20.30–22", "la 15–18", "su 18–19"] },
  { school: "Rajakylän koulu", area: "Rajakylä", times: ["pe 17–18"] },
  { school: "Kilterin koulu", area: "Myyrmäki", times: ["pe 19.30–21.30", "su 18–20"] },
];
