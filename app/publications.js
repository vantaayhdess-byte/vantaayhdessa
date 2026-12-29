import approvedPublications from "./publications-approved.json";

// Historialliset julkaisut: näitä ei lähetetä uudelleen someen.
const historicalPublications = [
  { id: "17918836740481244", date: "2026-12-23", label: "23.12.2026", title: "Kohtaamiskeskus on auki myös jouluna", image: "/images/kohtaamiskeskus-jouluna.jpg", summary: "Kohtaamiskeskus ke–su klo 17–21. Tiistaisin neuvonta klo 10–14 ja Yhteinen pöytä -ruokajakelu klo 11–14. Toimintakeskus Myyräncolo, 2. krs. Maksuton ja kaikille avoin.", url: "https://www.instagram.com/p/DhJR3VeNIW5/" },
  { id: "17879058114639377", date: "2026-12-23", label: "23.12.2026", title: "Kiitos yhteisestä vuodesta 2026!", image: "/images/kiitos-2026.jpg", summary: "Lämmin kiitos lapsille, nuorille, perheille, vapaaehtoisille ja yhteistyökumppaneille. Rauhallista loppuvuotta ja hyvää uutta vuotta!", url: "https://www.instagram.com/p/DhSJ0t6jTKA/" },
  { id: "17974415301197441", date: "2026-12-21", label: "21.12.2026", title: "Viikko-ohjelma 2027 – tule mukaan!", image: "/images/viikko-ohjelma-2027.jpg", summary: "Tyttöjen kerho 13–17 v: kuun 1. ma klo 17–20. Poikien kerho 10–15 v: ti klo 17–20. Neuvonta ti klo 10–14 ja ruokajakelu klo 11–14. Kohtaamiskeskus ke–su klo 17–21. Nuorten aikuisten illat ke klo 17–19. Tyttöjen kerho 10–13 v: to klo 17–19.", url: "https://www.instagram.com/p/DhJRoc6NgY9/" },
  { id: "18000419381844110", date: "2026-12-21", label: "21.12.2026", title: "Joululoman toimintaa", image: "/images/joululoman-toimintaa.jpg", summary: "Elokuvaretki, Hoplop, SuperPark, FIFA-turnaus sekä yhdessäoloa ja ruokaa. Paikkoja on rajoitetusti; tarkista osallistuminen ja lupalappu yhdistykseltä.", url: "https://www.instagram.com/p/DhM_8pyQ4NF/" },
  { id: "18117355796223379", date: "2026-12-19", label: "19.12.2026", title: "Liikuntavuorot 2027", image: "/images/liikuntavuorot-2027.jpg", summary: "Lasten ja nuorten maksuton liikunta: Pähkinärinne pe–su 20–22, Länsimäki ke 20.30–22, la 15–18, su 18–19, Lehtikuusi pe 21–22, la 18–19, su 19–21, Kilteri pe 19.30–21.30, su 18–20 ja Rajakylä pe 17–18.", url: "https://www.instagram.com/p/DhJQnmOtT0c/" },
];

// Uudet hyväksytyt julkaisut tulevat samasta tiedostosta kuin someautomaatio.
const dateLabel = date => date.split("-").reverse().map(Number).join(".");
export const publications = [
  ...approvedPublications.filter(post => post.approved === true && post.brandChecked === true).map(post => ({
    ...post,
    label: dateLabel(post.date),
    summary: post.summary || post.caption,
    url: null,
  })),
  ...historicalPublications,
].sort((a, b) => b.date.localeCompare(a.date));
