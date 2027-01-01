import approvedPublications from "./publications-approved.json";

// Historialliset julkaisut: näitä ei lähetetä uudelleen someen.
const historicalPublications = [
  {"id":"18130323493930057","date":"2026-12-31","label":"31.12.2026","title":"Hyvää uutta vuotta 2027!","image":"/images/hyvaa-uutta-vuotta-2027.png","alt":"Sinisiä ja oransseja ilotulitteita lumisen kaupungin yllä. Teksti: Hyvää uutta vuotta 2027. Alhaalla Vantaa yhdessä ry:n logo.","summary":"Vantaa yhdessä ry kiittää kaikkia toimintaan osallistuneita, vapaaehtoisia ja yhteistyökumppaneita kuluneesta vuodesta. Toimintamme on maksutonta ja kaikille avointa myös vuonna 2027. Tervetuloa mukaan!\n\ninfo@vantaayhdessary.fi, 046 844 2177","url":"https://www.instagram.com/p/Dhn7x-fhWS0/"},
  { id: "18264956959308807", date: "2026-12-31", label: "31.12.2026", title: "Hei nuori – nauti uudestavuodesta turvallisesti!", image: "/images/nuorten-uusivuosi-2027.jpg", summary: "Et tarvitse alkoholia tai huumeita pitääksesi hauskaa. Ole oma itsesi, nauti ystävien seurasta ja tee fiksuja valintoja.\n\n💙 Huolehdi itsestäsi ja kavereistasi.\n🧡 Kunnioita muiden rajoja.\n💙 Älä anna ryhmäpaineen ohjata päätöksiäsi.\n🧡 Huolehdi turvallisesta kotiinpaluusta.\n\nJos kaverisi tarvitsee apua, älä jätä häntä yksin. Hätätilanteessa soita 112.\n\nParas juhla on sellainen, josta kaikki palaavat turvallisesti kotiin.\n\nHyvää, iloista ja turvallista uutta vuotta 2027!", url: "https://www.instagram.com/p/DhnmzGclCJ_/" },
  { id: "18133576711998485", date: "2026-12-31", label: "31.12.2026", title: "Juhlitaan turvallisesti – hyvää uutta vuotta 2027!", image: "/images/uusivuosi-2027-turvallisuus.png", summary: "Ilotulitteet vain 18 vuotta täyttäneille. Sallittu aika ilman erillistä ilmoitusta: 31.12. klo 18 – 1.1. klo 02. Valitse avoin, sallittu paikka. Älä ammu kohti ihmisiä, eläimiä, autoja tai rakennuksia. Käytä suojalaseja ja noudata turvaetäisyyksiä. Vanhemmat, keskustelkaa nuorten kanssa. Hätätilanteessa soita 112.", url: "https://www.instagram.com/p/DhnZOV2io9x/" },
  { id: "17918836740481244", date: "2026-12-23", label: "23.12.2026", title: "Kohtaamiskeskus on auki myös jouluna", image: "/images/kohtaamiskeskus-jouluna.jpg", summary: "Kohtaamiskeskus on auki keskiviikosta sunnuntaihin klo 17–21. Tiistaisin saat neuvontaa klo 10–14, ja Yhteinen pöytä -ruokajakelu on avoinna klo 11–14. Tervetuloa toimintakeskukseen Myyräncolon toiseen kerrokseen. Toiminta on maksutonta ja kaikille avointa.", url: "https://www.instagram.com/p/DhJR3VeNIW5/" },
  { id: "17879058114639377", date: "2026-12-23", label: "23.12.2026", title: "Kiitos yhteisestä vuodesta 2026!", image: "/images/kiitos-2026.jpg", summary: "Lämmin kiitos kuluneesta vuodesta lapsille, nuorille, perheille, vapaaehtoisille ja yhteistyökumppaneille. Toivotamme rauhallista loppuvuotta ja hyvää uutta vuotta!", url: "https://www.instagram.com/p/DhSJ0t6jTKA/" },
  { id: "17974415301197441", date: "2026-12-21", label: "21.12.2026", title: "Viikko-ohjelma 2027 – tule mukaan!", image: "/images/viikko-ohjelma-2027.jpg", summary: "13–17-vuotiaiden tyttöjen kerho kokoontuu kuukauden ensimmäisenä maanantaina klo 17–20 ja 10–13-vuotiaiden torstaisin klo 17–19. 10–15-vuotiaiden poikien kerho kokoontuu tiistaisin klo 17–20. Nuorten aikuisten illat ovat keskiviikkoisin klo 17–19. Neuvontaa saat tiistaisin klo 10–14, ja ruokajakelu on tiistaisin klo 11–14. Kohtaamiskeskus on auki keskiviikosta sunnuntaihin klo 17–21.", url: "https://www.instagram.com/p/DhJRoc6NgY9/" },
  { id: "18000419381844110", date: "2026-12-21", label: "21.12.2026", title: "Joululoman toimintaa", image: "/images/joululoman-toimintaa.jpg", summary: "Joululomalla luvassa on elokuvaretki, käynnit Hoplopissa ja SuperParkissa, FIFA-turnaus sekä yhdessäoloa ja ruokaa. Paikkoja on rajoitetusti. Kysy yhdistykseltä vapaista paikoista ja huoltajan lupalapusta.", url: "https://www.instagram.com/p/DhM_8pyQ4NF/" },
  { id: "18117355796223379", date: "2026-12-19", label: "19.12.2026", title: "Liikuntavuorot 2027", image: "/images/liikuntavuorot-2027.jpg", summary: "Lapsille ja nuorille on maksuttomia liikuntavuoroja viidessä koulussa: Pähkinärinteen, Länsimäen, Lehtikuusen, Kilterin ja Rajakylän kouluissa. Tarkat ajat löydät Liikuntavuorot-sivulta.", url: "https://www.instagram.com/p/DhJQnmOtT0c/" },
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
