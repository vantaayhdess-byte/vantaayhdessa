// Sivuston kielet ja tekstit. Suomi on alkuperäinen kieli. Jos muutat suomenkielistä tekstiä, muuta myös en, so ja ar.
// Neuvonnan tekstit ovat tiedostossa advice.js ja aikataulut tiedostossa ../schedule.js.
export const languages = ["fi", "en", "so", "ar"];
export const names = { fi: "Suomi", en: "English", so: "Soomaali", ar: "العربية" };
export const dirOf = (lang) => (lang === "ar" ? "rtl" : "ltr");
export const href = (lang, path) => (lang === "fi" ? path : path === "/" ? `/${lang}` : `/${lang}${path}`);
export const pagePaths = ["/", "/toiminta", "/toimintakalenteri", "/liikuntavuorot", "/kuvagalleria", "/neuvonta", "/jaseneksi", "/palaute", "/ajankohtaista", "/tietoa-meista", "/yhteystiedot", "/tietosuoja"];
export const pageMeta = (lang, path, title, description) => ({
  title, description,
  alternates: { canonical: href(lang, path), languages: { ...Object.fromEntries(languages.map((l) => [l, href(l, path)])), "x-default": path } },
  openGraph: { title, description, url: href(lang, path), siteName: "Vantaa yhdessä ry", locale: { fi: "fi_FI", en: "en_GB", so: "so_SO", ar: "ar_AR" }[lang], type: "website", images: ["/images/vantaa-yhdessa-virallinen-logo.jpeg"] },
});

export const texts = {
  fi: {
    skip: "Siirry sisältöön", menu: "Valikko", mainMenu: "Päävalikko", home: "Etusivu", logoAlt: "Vantaa yhdessä ry, yhteisöllisyyttä edistämässä. Etusivulle", readPrivacy: "Lue tietosuojaseloste",
    nav: { "/toiminta": "Toiminta", "/neuvonta": "Neuvonta ja ohjaus", "/jaseneksi": "Jäsenyys", "/palaute": "Palaute", "/ajankohtaista": "Ajankohtaista", "/tietoa-meista": "Meistä", "/yhteystiedot": "Yhteystiedot" },
    activityNav: ["Mitä teemme", "Viikko-ohjelma", "Liikuntavuorot", "Kuvia toiminnasta"],
    footer: { visit: "Tule käymään", place: "Toimintakeskus, Myyräncolo 2. krs", open: "Avoinna ke–su klo 17–21", contact: "Ota yhteyttä", follow: "Seuraa meitä", privacy: "Tietosuojaseloste" },
    front: {
      meta: ["Vantaa yhdessä ry | Yhdessä olemme enemmän", "Maksutonta toimintaa, liikuntaa ja monikielistä neuvontaa Vantaalla. Tutustu Vantaa yhdessä ry:n toimintaan."],
      title: "Yhdessä olemme enemmän", intro: "Maksutonta toimintaa ja neuvontaa kaikille vantaalaisille.", sections: "Sivuston osiot",
      cards: [["Toiminta", "Kerhoja, liikuntaa ja kohtaamisia lapsille, nuorille ja aikuisille.", "Katso toiminta"], ["Neuvonta ja ohjaus", "Apua arjen asioihin suomeksi, englanniksi, somaliksi ja arabiaksi.", "Pyydä neuvontaa"], ["Jäsenyys", "Tule mukaan päättämään, mitä teemme yhdessä.", "Liity jäseneksi"]],
      news: "Ajankohtaista", allNews: "Kaikki julkaisut", ask: "Mitä mieltä olet toiminnastamme?", askTime: "Vastaaminen vie pari minuuttia.", askButton: "Anna palautetta",
    },
    activities: {
      meta: ["Toiminta | Vantaa yhdessä ry", "Kerhoja, liikuntaa ja yhteistä tekemistä eri-ikäisille vantaalaisille. Kaikki toimintamme on maksutonta."],
      title: "Löydä oma tapasi osallistua.", intro: "Kerhoja, liikuntaa ja yhteistä tekemistä eri-ikäisille vantaalaisille. Kaikki toimintamme on maksutonta.",
      sections: [
        ["Toimintakeskus", "Toimintakeskus sijaitsee Länsi-Vantaalla Myyräncolon kulttuuritalon toisessa kerroksessa. Se on kaikenikäisille avoin kohtaamispaikka, jonka tavoitteena on edistää vieraskielisten kuntalaisten hyvinvointia ja osallisuutta. Toimintakeskus tarjoaa monipuolista ja helposti lähestyttävää toimintaa. Se on paikka, jossa voi viettää vapaa-aikaa, tavata uusia ihmisiä ja osallistua yhteiseen tekemiseen. Keskuksessa järjestetään tapahtumia ja työpajoja. Toiminnan tavoitteena on vahvistaa yhteisöllisyyttä, lisätä ihmisten välistä vuorovaikutusta ja edistää hyvää yhteiseloa."],
        ["Jalkautuva nuorisotyö ja kerhotoiminta", "Nuorisotyöllä ja kerhotoiminnalla ehkäistään syrjäytymistä ja häiriökäyttäytymistä, vahvistetaan lasten ja nuorten osallisuutta ja tarjotaan turvallista, mielekästä tekemistä sekä mahdollisuuksia kasvaa osana yhteisöä."],
        ["Matalan kynnyksen harrastustoiminta", "Harrastusten korkeat kustannukset voivat estää monia maahanmuuttajaperheitä tarjoamasta lapsilleen mahdollisuutta harrastaa. Yhdistyksemme tarjoaa maksutonta ja matalan kynnyksen harrastustoimintaa lapsille, nuorille ja aikuisille. Järjestämme viikoittain lasten ja nuorten liikuntaryhmiä sekä aikuisten palloilukerhoja."],
      ],
      seeWeek: "Katso viikko-ohjelma", seeSports: "Katso liikuntavuorot",
    },
    week: { meta: ["Viikko-ohjelma 2027 | Vantaa yhdessä ry", "Kerhot, kohtaamiskeskus ja muu viikoittainen toiminta. Muutoksista kerromme Instagramissa ja Facebookissa."], title: "Viikko-ohjelma", intro: "Kerhot, kohtaamiskeskus ja muu viikoittainen toiminta. Muutoksista kerromme Instagramissa ja Facebookissa.", list: "Viikon tapahtumat päivittäin" },
    sports: { meta: ["Liikuntavuorot 2027 | Vantaa yhdessä ry", "Lasten ja nuorten vuorot ovat avoimia ja maksuttomia. Tule mukaan!"], title: "Liikuntavuorot", intro: "Lasten ja nuorten vuorot ovat avoimia ja maksuttomia. Tule mukaan!", young: "Lapset ja nuoret", area: "Alue", school: "Koulu", times: "Ajat", adults: "Aikuiset", adultText: "Miesten palloilukerho lauantaisin ja sunnuntaisin Myyrmäessä klo 20–22.", more: "Lisätiedot ja ilmoittautuminen:" },
    contact: { meta: ["Yhteystiedot | Vantaa yhdessä ry", "Soita, kirjoita tai tule käymään toimintakeskuksessa."], title: "Tervetuloa juttelemaan.", intro: "Soita, kirjoita tai tule käymään toimintakeskuksessa.", visit: "Vieraile toimistollamme", visitText: "Jönsaksentie 6 A 11, 01600 Vantaa. Myyräncolo – Myyrinpuhos, Myyrmäki. Sovi vierailusta etukäteen.", call: "Soita meille", write: "Kirjoita meille", callButton: "Soita 046 587 0831", writeButton: "Lähetä sähköpostia" },
    about: {
      meta: ["Tietoa meistä | Vantaa yhdessä ry", "Hyvinvoivat perheet ja yhteisöllinen Vantaa. Tutustu Vantaa yhdessä ry:n visioon, missioon ja arvoihin."],
      title: "Vantaa kuuluu meille kaikille.", vision: "Visio", visionText: "Visiomme on hyvinvoivat perheet ja nuoret sekä yhteisöllinen Vantaa, jossa jokainen tuntee kuuluvansa yhteisöön ja tulee kohdatuksi yhdenvertaisesti.",
      mission: "Missio", missionText: "Missiomme on edistää yhteisöllisyyttä ja yhdenvertaisuutta, jossa jokaisella on mahdollisuus osallistua, vaikuttaa ja tulla hyväksytyksi omana itsenään.",
      values: "Arvot", value1: "Yhteisölähtöisyys", value1Text: "Suunnittelemme toimintaa yhdessä asukkaiden, nuorten, perheiden ja kumppanien kanssa.", value2: "Yhdenvertaisuus", value2Text: "Toimintamme on maksutonta ja kaikille avointa. Mukaan on helppo tulla.",
      who: "Keitä olemme", whoText: "Vantaa yhdessä ry on vuoden 2018 alussa perustettu poliittisesti ja uskonnollisesti sitoutumaton yhdistys. Edistämme kasvavan ja monikulttuuristuvan Vantaan asukkaiden hyvinvointia ja osallisuutta.",
      partners: "Yhteistyökumppanit", city: "Vantaan kaupunki", join: "Sinun paikkasi on vapaana", note: "Sivun kuvitukset on tehty tekoälyllä.",
      alt: ["Paperikuvitus: eri-ikäiset ihmiset syövät yhdessä pitkän pöydän ääressä kerrostalopihalla.", "Paperikuvitus: ihmiset kulkevat yhdessä sisään suuresta avoimesta ovesta.", "Paperikuvitus: joukko ihmisiä tekee yhdessä suurta tilkkupeittoa.", "Paperikuvitus: ihmisiä istuu tuoleilla ympyrässä, ja yksi oranssi tuoli on vapaana."],
    },
    news: { meta: ["Ajankohtaista | Vantaa yhdessä ry", "Vantaa yhdessä ry:n uusimmat julkaisut ja tiedotteet."], title: "Ajankohtaista", intro: "Uusimmat julkaisumme ja tiedotteemme.", poster: "Avaa juliste", instagram: "Katso Instagramissa" },
    member: {
      meta: ["Liity jäseneksi, 10 € vuodessa | Vantaa yhdessä ry", "Hae Vantaa yhdessä ry:n jäseneksi. Jäsenmaksu on 10 € vuodessa. Hallitus hyväksyy uudet jäsenet."],
      title: "Liity jäseneksi", intro: "Jäsenenä olet mukana päättämässä yhdistyksen toiminnasta. Jäsenmaksu on 10 € vuodessa.", form: "Jäsenhakemus", submit: "Lähetä jäsenhakemus", sent: "Kiitos hakemuksestasi! Hallitus käsittelee sen, ja saat meiltä vastauksen ja maksuohjeet.",
      perYear: "vuodessa", how: "Näin liittyminen etenee", steps: ["Täytä hakemus tällä sivulla.", "Hallitus käsittelee hakemuksen.", "Saat vastauksen ja maksuohjeet. Älä maksa ennen sitä."], free: "Voit osallistua toimintaamme maksutta myös ilman jäsenyyttä.",
      data: "Tietosi", dataText: "Käytämme tietojasi vain jäsenyyden hoitamiseen. Yhdistyslaki edellyttää, että jäsenluettelossa on jäsenen koko nimi ja kotipaikka.",
    },
    feedback: {
      meta: ["Anna palautetta | Vantaa yhdessä ry", "Anna palautetta Vantaa yhdessä ry:n toiminnasta. Vastaaminen vie pari minuuttia."],
      title: "Anna palautetta", intro: "Kerro, mikä toimii ja mitä voisimme tehdä paremmin. Vastaaminen vie pari minuuttia.", submit: "Lähetä palaute", sent: "Kiitos palautteestasi! Käytämme sitä toimintamme kehittämiseen.",
      use: "Mihin palautetta käytetään?", useText: "Kokoamme palautteen ja kehitämme toimintaa sen pohjalta.", safety: "Koskeeko asia lapsen tai nuoren turvallisuutta? Soita meille", emergency: "Hätätilanteessa soita 112.",
    },
    gallery: {
      meta: ["Kuvagalleria | Vantaa yhdessä ry", "Kuvia yhteisistä hetkistä, lasten ja nuorten toiminnasta, liikunnasta ja kohtaamisista."],
      title: "Kuvia toiminnasta", intro: "Yhteisiä retkiä, leikkiä, liikuntaa ja kohtaamisia.", all: "Kaikki", topics: "Kuvien aiheet", count: "kuvaa. Avaa kuva suurempana painamalla.", open: "Avaa kuva", close: "Sulje kuva", prev: "Edellinen kuva", next: "Seuraava kuva",
      videos: "Hetkiä videolla", videosText: "Lyhyitä välähdyksiä yhteisestä toiminnasta. Käynnistä video painamalla toistopainiketta.", openVideo: "Avaa video", ctaTitle: "Seuraava yhteinen hetki?", ctaText: "Tutustu toimintaan ja tule mukaan meidän joukkoomme.", ctaButton: "Tutustu toimintaan",
    },
    cookies: {
      settings: "Evästeasetukset", title: "Evästeet ja mainonnan mittaus",
      text: "Vantaa yhdessä ry käyttää vapaaehtoista Google Ads -mittausta selvittääkseen, auttavatko mainokset löytämään yhdistyksen toiminnan. Jos annat luvan, Google voi käsitellä sivun osoitetta, selaimen ja laitteen tietoja, IP-osoitetta ja puhelinlinkin klikkausta sekä käyttää mittausevästeitä. Mittausta ei käytetä mainosten personointiin.",
      text2: "Mittaus on oletusarvoisesti pois päältä. Valintasi tallentuu selaimeesi 6 kuukaudeksi. Voit perua tai muuttaa valintaa koska tahansa kohdasta Evästeasetukset. Sivusto toimii myös ilman mittausta.",
      google: "Googlen tietojen käyttö", contact: "Yhdistyksen yhteystiedot", reject: "Hylkää mittaus", accept: "Salli mittaus", close: "Sulje",
    },
  },

  en: {
    skip: "Skip to content", menu: "Menu", mainMenu: "Main menu", home: "Home", logoAlt: "Vantaa yhdessä ry, building community. Go to the home page", readPrivacy: "Read the privacy notice",
    nav: { "/toiminta": "Activities", "/neuvonta": "Advice and guidance", "/jaseneksi": "Membership", "/palaute": "Feedback", "/ajankohtaista": "News", "/tietoa-meista": "About us", "/yhteystiedot": "Contact" },
    activityNav: ["What we do", "Weekly programme", "Sports sessions", "Photos"],
    footer: { visit: "Visit us", place: "Community centre, Myyräncolo, 2nd floor", open: "Open Wed–Sun 17:00–21:00", contact: "Contact us", follow: "Follow us", privacy: "Privacy notice" },
    front: {
      meta: ["Vantaa yhdessä ry | Together we are more", "Free activities, sports and multilingual advice in Vantaa, Finland. Get to know the association Vantaa yhdessä ry."],
      title: "Together we are more", intro: "Free activities and advice for everyone in Vantaa.", sections: "Sections of the site",
      cards: [["Activities", "Clubs, sports and meeting places for children, young people and adults.", "See activities"], ["Advice and guidance", "Help with everyday matters in Finnish, English, Somali and Arabic.", "Ask for advice"], ["Membership", "Join us in deciding what we do together.", "Become a member"]],
      news: "News", allNews: "All news", ask: "What do you think of our activities?", askTime: "It only takes a couple of minutes.", askButton: "Give feedback",
    },
    activities: {
      meta: ["Activities | Vantaa yhdessä ry", "Clubs, sports and things to do together for people of all ages in Vantaa. All our activities are free of charge."],
      title: "Find your own way to take part.", intro: "Clubs, sports and things to do together for people of all ages in Vantaa. All our activities are free of charge.",
      sections: [
        ["Community centre", "Our community centre is in western Vantaa, on the second floor of the Myyräncolo culture house. It is a meeting place open to people of all ages, and it aims to support the wellbeing and inclusion of residents who speak other languages. You can spend your free time here, meet new people and join in shared activities. We also organise events and workshops. We want to strengthen community, bring people together and help everyone live well side by side."],
        ["Outreach youth work and clubs", "Our youth work and clubs prevent exclusion and disruptive behaviour and strengthen the participation of children and young people. They offer safe, meaningful things to do and chances to grow as part of a community."],
        ["Hobbies that are easy to join", "The high cost of hobbies can stop many immigrant families from offering their children a hobby. Our association offers free hobby activities that are easy to join for children, young people and adults. Every week we run sports groups for children and young people and ball game clubs for adults."],
      ],
      seeWeek: "See the weekly programme", seeSports: "See the sports sessions",
    },
    week: { meta: ["Weekly programme 2027 | Vantaa yhdessä ry", "Clubs, the meeting centre and other weekly activities. We announce changes on Instagram and Facebook."], title: "Weekly programme", intro: "Clubs, the meeting centre and other weekly activities. We announce changes on Instagram and Facebook.", list: "Activities by day" },
    sports: { meta: ["Sports sessions 2027 | Vantaa yhdessä ry", "Sessions for children and young people are open and free. Come and join!"], title: "Sports sessions", intro: "Sessions for children and young people are open and free. Come and join!", young: "Children and young people", area: "Area", school: "School", times: "Times", adults: "Adults", adultText: "Men’s ball game club on Saturdays and Sundays in Myyrmäki, 20:00–22:00.", more: "More information and registration:" },
    contact: { meta: ["Contact | Vantaa yhdessä ry", "Call, write or visit us at the community centre."], title: "Come and talk with us.", intro: "Call, write or visit us at the community centre.", visit: "Visit our office", visitText: "Jönsaksentie 6 A 11, 01600 Vantaa. Myyräncolo – Myyrinpuhos, Myyrmäki. Please agree on your visit in advance.", call: "Call us", write: "Write to us", callButton: "Call 046 587 0831", writeButton: "Send an email" },
    about: {
      meta: ["About us | Vantaa yhdessä ry", "Families that are doing well and a Vantaa with a strong sense of community. Read our vision, mission and values."],
      title: "Vantaa belongs to all of us.", vision: "Vision", visionText: "Our vision is families and young people who are doing well, and a Vantaa with a strong sense of community, where everyone feels they belong and is met as an equal.",
      mission: "Mission", missionText: "Our mission is to promote community and equality, so that everyone can take part, have a say and be accepted as they are.",
      values: "Values", value1: "Led by the community", value1Text: "We plan our activities together with residents, young people, families and partners.", value2: "Equality", value2Text: "Our activities are free and open to everyone. It is easy to join.",
      who: "Who we are", whoText: "Vantaa yhdessä ry is an association founded in early 2018. It is not tied to any political party or religion. We promote the wellbeing and inclusion of the people of Vantaa, a growing and increasingly multicultural city.",
      partners: "Partners", city: "City of Vantaa", join: "There is a place for you", note: "The illustrations on this page were made with AI.",
      alt: ["Paper illustration: people of all ages eat together at a long table in a courtyard.", "Paper illustration: people walk together through a large open door.", "Paper illustration: a group of people make a large patchwork quilt together.", "Paper illustration: people sit on chairs in a circle, and one orange chair is free."],
    },
    news: { meta: ["News | Vantaa yhdessä ry", "The latest news from Vantaa yhdessä ry."], title: "News", intro: "Our latest news. The posters are in Finnish.", poster: "Open the poster", instagram: "See on Instagram" },
    member: {
      meta: ["Become a member, €10 a year | Vantaa yhdessä ry", "Apply for membership of Vantaa yhdessä ry. The fee is €10 a year. The board approves new members."],
      title: "Become a member", intro: "As a member you help decide what the association does. The membership fee is €10 a year.", form: "Membership application", submit: "Send application", sent: "Thank you for your application! The board will process it, and we will send you an answer and payment instructions.",
      perYear: "a year", how: "How joining works", steps: ["Fill in the application on this page.", "The board processes your application.", "You get an answer and payment instructions. Do not pay before that."], free: "You can also take part in our activities for free without being a member.",
      data: "Your information", dataText: "We use your information only to manage your membership. The Finnish Associations Act requires the member list to include each member’s full name and place of residence.",
    },
    feedback: {
      meta: ["Give feedback | Vantaa yhdessä ry", "Give feedback on the activities of Vantaa yhdessä ry. It only takes a couple of minutes."],
      title: "Give feedback", intro: "Tell us what works and what we could do better. It only takes a couple of minutes.", submit: "Send feedback", sent: "Thank you for your feedback! We use it to improve our activities.",
      use: "How do we use the feedback?", useText: "We collect the feedback and use it to improve our activities.", safety: "Is this about the safety of a child or young person? Call us", emergency: "In an emergency, call 112.",
    },
    gallery: {
      meta: ["Photos | Vantaa yhdessä ry", "Photos of shared moments, activities for children and young people, sports and meetings."],
      title: "Photos of our activities", intro: "Trips, play, sports and time together.", all: "All", topics: "Photo topics", count: "photos. Select a photo to see it larger.", open: "Open photo", close: "Close photo", prev: "Previous photo", next: "Next photo",
      videos: "Moments on video", videosText: "Short glimpses of our activities. Press play to start a video.", openVideo: "Open the video", ctaTitle: "Shall we meet next time?", ctaText: "See what we do and come and join us.", ctaButton: "See activities",
    },
    cookies: {
      settings: "Cookie settings", title: "Cookies and ad measurement",
      text: "Vantaa yhdessä ry uses optional Google Ads measurement to find out whether ads help people find our activities. If you allow it, Google may process the page address, browser and device information, your IP address and clicks on phone links, and use measurement cookies. The measurement is not used to personalise ads.",
      text2: "Measurement is off by default. Your choice is saved in your browser for 6 months. You can withdraw or change it at any time under Cookie settings. The site also works without measurement.",
      google: "How Google uses data", contact: "Contact the association", reject: "Reject measurement", accept: "Allow measurement", close: "Close",
    },
  },

  so: {
    skip: "U gudub qoraalka", menu: "Menu", mainMenu: "Menu-ga weyn", home: "Bogga hore", logoAlt: "Vantaa yhdessä ry. U tag bogga hore", readPrivacy: "Akhri ogeysiiska xogta",
    nav: { "/toiminta": "Hawlaha", "/neuvonta": "Talo iyo hagid", "/jaseneksi": "Xubinnimo", "/palaute": "Ra’yigaaga", "/ajankohtaista": "Wararka", "/tietoa-meista": "Nagu saabsan", "/yhteystiedot": "La xiriir" },
    activityNav: ["Waxa aan qabanno", "Barnaamijka toddobaadka", "Wakhtiyada ciyaaraha", "Sawirro"],
    footer: { visit: "Noo imow", place: "Xarunta ururka, Myyräncolo, dabaqa labaad", open: "Waa furan tahay Arbaco–Axad 17:00–21:00", contact: "Nala soo xiriir", follow: "Nala soco", privacy: "Ogeysiiska xogta" },
    front: {
      meta: ["Vantaa yhdessä ry | Wadajir ayaan ku xoog badan nahay", "Hawlo bilaash ah, ciyaaro iyo talo luqado badan ah oo Vantaa ka socda. Baro ururka Vantaa yhdessä ry."],
      title: "Wadajir ayaan ku xoog badan nahay", intro: "Hawlo iyo talo bilaash ah oo loogu talagalay dadka Vantaa oo dhan.", sections: "Qaybaha bogga",
      cards: [["Hawlaha", "Naadiyo, ciyaaro iyo kulamo loogu talagalay carruurta, dhallinyarada iyo dadka waaweyn.", "Eeg hawlaha"], ["Talo iyo hagid", "Caawimaad ku saabsan nolol maalmeedka oo af Finnish, Ingiriis, Soomaali iyo Carabi ah.", "Codso talo"], ["Xubinnimo", "Nagala qayb qaado go’aaminta waxa aan wada qabanno.", "Xubin noqo"]],
      news: "Wararka", allNews: "Dhammaan wararka", ask: "Maxay kula tahay hawlaheenna?", askTime: "Jawaabtu waxay qaadanaysaa laba daqiiqo oo keliya.", askButton: "Ra’yigaaga dhiibo",
    },
    activities: {
      meta: ["Hawlaha | Vantaa yhdessä ry", "Naadiyo, ciyaaro iyo hawlo wadajir ah oo loogu talagalay dadka Vantaa ee da’ kasta leh. Dhammaan hawlaheennu waa bilaash."],
      title: "Hel habka adiga kugu habboon ee aad uga qayb qaadato.", intro: "Naadiyo, ciyaaro iyo hawlo wadajir ah oo loogu talagalay dadka Vantaa ee da’ kasta leh. Dhammaan hawlaheennu waa bilaash.",
      sections: [
        ["Xarunta ururka", "Xarunteennu waxay ku taallaa galbeedka Vantaa, dabaqa labaad ee guriga dhaqanka ee Myyräncolo. Waa goob kulan oo u furan dadka da’ kasta leh. Ujeeddadeedu waa in ay taageerto wanaagga iyo ka qaybgalka dadka ku hadla luqadaha kale. Halkan waxaad ku qaadan kartaa wakhtigaaga firaaqada, waxaad kula kulmi kartaa dad cusub, waxaadna ka qayb qaadan kartaa hawlo wadajir ah. Waxaan sidoo kale qabannaa munaasabado iyo tababarro. Waxaan rabnaa in aan xoojinno bulshada, dadkana isu keenno."],
        ["Shaqada dhallinyarada iyo naadiyada", "Shaqadeenna dhallinyarada iyo naadiyadu waxay ka hortagaan in dhallinyaradu bulshada ka go’aan iyo dhaqanka xun. Waxay xoojiyaan ka qaybgalka carruurta iyo dhallinyarada, waxayna siiyaan hawlo ammaan ah oo macno leh iyo fursado ay ku koraan iyagoo bulshada ka mid ah."],
        ["Hiwaayado ay fududdahay in la bilaabo", "Kharashka badan ee hiwaayaduhu wuxuu qoysas badan oo soo galooti ah u diidi karaa in ay carruurtooda hiwaayad u helaan. Ururkeennu wuxuu carruurta, dhallinyarada iyo dadka waaweyn siiyaa hiwaayado bilaash ah oo ay fududdahay in la bilaabo. Toddobaad kasta waxaan u qabannaa carruurta iyo dhallinyarada kooxo ciyaareed, dadka waaweynna naadiyo kubbadeed."],
      ],
      seeWeek: "Eeg barnaamijka toddobaadka", seeSports: "Eeg wakhtiyada ciyaaraha",
    },
    week: { meta: ["Barnaamijka toddobaadka 2027 | Vantaa yhdessä ry", "Naadiyada, xarunta kulanka iyo hawlaha kale ee toddobaadlaha ah."], title: "Barnaamijka toddobaadka", intro: "Naadiyada, xarunta kulanka iyo hawlaha kale ee toddobaadlaha ah. Isbeddellada waxaan ku sheegnaa Instagram iyo Facebook.", list: "Hawlaha maalin kasta" },
    sports: { meta: ["Wakhtiyada ciyaaraha 2027 | Vantaa yhdessä ry", "Ciyaaraha carruurta iyo dhallinyaradu waa u furan yihiin qof walba, waana bilaash."], title: "Wakhtiyada ciyaaraha", intro: "Ciyaaraha carruurta iyo dhallinyaradu waa u furan yihiin qof walba, waana bilaash. Kaalay oo ka qayb qaado!", young: "Carruurta iyo dhallinyarada", area: "Xaafadda", school: "Dugsiga", times: "Wakhtiyada", adults: "Dadka waaweyn", adultText: "Naadiga kubbadda ee ragga: Sabti iyo Axad, Myyrmäki, 20:00–22:00.", more: "Macluumaad dheeraad ah iyo isqorid:" },
    contact: { meta: ["La xiriir | Vantaa yhdessä ry", "Soo wac, noo soo qor ama noogu imow xarunta ururka."], title: "Kaalay oo nala hadal.", intro: "Soo wac, noo soo qor ama noogu imow xarunta ururka.", visit: "Xafiiskeenna booqo", visitText: "Jönsaksentie 6 A 11, 01600 Vantaa. Myyräncolo – Myyrinpuhos, Myyrmäki. Fadlan ballan horay u qabso.", call: "Na soo wac", write: "Noo soo qor", callButton: "Wac 046 587 0831", writeButton: "Iimayl soo dir" },
    about: {
      meta: ["Nagu saabsan | Vantaa yhdessä ry", "Baro himilada, hawsha iyo qiyamka ururka Vantaa yhdessä ry."],
      title: "Vantaa dhammaanteen ayaa leh.", vision: "Himilo", visionText: "Himiladeennu waa qoysas iyo dhallinyaro wanaagsan nolol ahaan, iyo Vantaa bulsho wadajir ah leh, halkaas oo qof kastaa dareemo in uu bulshada ka mid yahay, si siman na loola dhaqmo.",
      mission: "Hawsheenna", missionText: "Hawsheennu waa in aan horumarinno wadajirka bulshada iyo sinnaanta, si qof kastaa u helo fursad uu kaga qayb qaato, wax ku saameeyo, loona aqbalo sida uu yahay.",
      values: "Qiyamkeenna", value1: "Bulshada ayaa hoggaamisa", value1Text: "Hawlaha waxaan la qorshaynaa dadka deegaanka, dhallinyarada, qoysaska iyo cidda aan la shaqayno.", value2: "Sinnaan", value2Text: "Hawlaheennu waa bilaash, qof walbana waa u furan yihiin. Way fududdahay in la soo biiro.",
      who: "Yaan nahay", whoText: "Vantaa yhdessä ry waa urur la aasaasay bilowgii 2018. Kuma xirna xisbi siyaasadeed ama diin. Waxaan horumarinnaa wanaagga iyo ka qaybgalka dadka Vantaa, oo ah magaalo koraysa oo dhaqamo badan leh.",
      partners: "Cidda aan la shaqayno", city: "Magaalada Vantaa", join: "Meel ayaa kuu bannaan", note: "Sawirrada boggan waxaa lagu sameeyay AI.",
      alt: ["Sawir warqad ah: dad da’ kasta leh oo miis dheer wada cuntaynaya.", "Sawir warqad ah: dad albaab weyn oo furan wada galaya.", "Sawir warqad ah: dad wada tolaya bustaha weyn oo gobollo badan ka kooban.", "Sawir warqad ah: dad goobo u fadhiya, kursi oranji ah oo bannaanna uu jiro."],
    },
    news: { meta: ["Wararka | Vantaa yhdessä ry", "Wararkii ugu dambeeyay ee Vantaa yhdessä ry."], title: "Wararka", intro: "Wararkeennii ugu dambeeyay. Boosteerradu waa af Finnish.", poster: "Fur boosteerka", instagram: "Ka eeg Instagram" },
    member: {
      meta: ["Xubin noqo, 10 € sannadkii | Vantaa yhdessä ry", "Codso xubinnimada Vantaa yhdessä ry. Khidmaddu waa 10 € sannadkii. Guddiga ayaa ansixiya xubnaha cusub."],
      title: "Xubin noqo", intro: "Xubin ahaan waxaad ka qayb qaadanaysaa go’aaminta hawlaha ururka. Khidmadda xubinnimadu waa 10 € sannadkii.", form: "Codsiga xubinnimada", submit: "Dir codsiga xubinnimada", sent: "Waad ku mahadsan tahay codsigaaga! Guddiga ayaa eegi doona, waxaanan kuu soo diri doonnaa jawaab iyo tilmaamaha lacag bixinta.",
      perYear: "sannadkii", how: "Sida lagu biiro", steps: ["Buuxi codsiga boggan ku yaal.", "Guddiga ayaa codsiga eegaya.", "Waxaad helaysaa jawaab iyo tilmaamaha lacag bixinta. Ha bixin wax lacag ah intaas ka hor."], free: "Hawlaheenna bilaash ayaad uga qayb qaadan kartaa xataa haddii aadan xubin ahayn.",
      data: "Xogtaada", dataText: "Xogtaada waxaan u isticmaalnaa oo keliya maamulka xubinnimada. Sharciga ururrada ee Finland wuxuu dhigayaa in liiska xubnaha lagu qoro magaca oo buuxa iyo degmada uu xubinku deggan yahay.",
    },
    feedback: {
      meta: ["Ra’yigaaga dhiibo | Vantaa yhdessä ry", "Ra’yi ka dhiibo hawlaha Vantaa yhdessä ry."],
      title: "Ra’yigaaga dhiibo", intro: "Noo sheeg waxa fiican iyo waxa aan ka hagaajin karno. Waxay qaadanaysaa laba daqiiqo oo keliya.", submit: "Dir ra’yigaaga", sent: "Waad ku mahadsan tahay ra’yigaaga! Waxaan u isticmaalnaa horumarinta hawlaheenna.",
      use: "Maxaa loo isticmaalaa ra’yiga?", useText: "Ra’yiga waan ururinnaa, hawlahana waan ku horumarinnaa.", safety: "Arrintu ma ku saabsan tahay ammaanka ilmo ama qof dhallinyaro ah? Na soo wac", emergency: "Xaalad degdeg ah wac 112.",
    },
    gallery: {
      meta: ["Sawirro | Vantaa yhdessä ry", "Sawirrada hawlaha carruurta, dhallinyarada, ciyaaraha iyo kulamada."],
      title: "Sawirrada hawlaheenna", intro: "Safarro, ciyaar, jimicsi iyo kulamo wadajir ah.", all: "Dhammaan", topics: "Mawduucyada sawirrada", count: "sawir. Riix sawirka si aad u weynayso.", open: "Fur sawirka", close: "Xir sawirka", prev: "Sawirkii hore", next: "Sawirka xiga",
      videos: "Muuqaallo", videosText: "Muuqaallo gaagaaban oo hawlaheenna ah. Riix badhanka si aad u bilowdo.", openVideo: "Fur muuqaalka", ctaTitle: "Ma nala kulmaysaa marka xigta?", ctaText: "Eeg hawlaheenna oo nagu soo biir.", ctaButton: "Eeg hawlaha",
    },
    cookies: {
      settings: "Dejinta cookies-ka", title: "Cookies iyo cabbirka xayaysiiska",
      text: "Vantaa yhdessä ry wuxuu isticmaalaa cabbirka Google Ads oo ikhtiyaari ah si loo ogaado in xayaysiisku dadka ka caawiyo helidda hawlaha ururka. Haddii aad oggolaato, Google waxay isticmaali kartaa cinwaanka bogga, xogta browser-ka iyo qalabka, cinwaanka IP-ga, riixitaanka lambarka taleefanka iyo cookies-ka cabbirka. Cabbirka looma isticmaalo xayaysiis adiga kuu gaar ah.",
      text2: "Cabbirku wuu dansan yahay ilaa aad oggolaato. Doorashadaadu waxay browser-kaaga ku kaydsan tahay 6 bilood. Mar kasta waad ka noqon kartaa ama beddeli kartaa. Boggu wuu shaqeeyaa cabbir la’aantii.",
      google: "Sida Google u isticmaasho xogta", contact: "La xiriir ururka", reject: "Diid cabbirka", accept: "Oggolow cabbirka", close: "Xir",
    },
  },

  ar: {
    skip: "انتقل إلى المحتوى", menu: "القائمة", mainMenu: "القائمة الرئيسية", home: "الصفحة الرئيسية", logoAlt: "جمعية Vantaa yhdessä ry. إلى الصفحة الرئيسية", readPrivacy: "اقرأ بيان الخصوصية",
    nav: { "/toiminta": "الأنشطة", "/neuvonta": "الاستشارة والإرشاد", "/jaseneksi": "العضوية", "/palaute": "رأيك", "/ajankohtaista": "الأخبار", "/tietoa-meista": "من نحن", "/yhteystiedot": "اتصل بنا" },
    activityNav: ["ماذا نفعل", "البرنامج الأسبوعي", "أوقات الرياضة", "صور"],
    footer: { visit: "زورونا", place: "مركز الجمعية، Myyräncolo، الطابق الثاني", open: "مفتوح من الأربعاء إلى الأحد، من 17:00 إلى 21:00", contact: "تواصل معنا", follow: "تابعنا", privacy: "بيان الخصوصية" },
    front: {
      meta: ["Vantaa yhdessä ry | معًا نحن أقوى", "أنشطة ورياضة مجانية واستشارة بعدة لغات في مدينة فانتا. تعرّف على جمعية Vantaa yhdessä ry."],
      title: "معًا نحن أقوى", intro: "أنشطة واستشارة مجانية لجميع سكان فانتا.", sections: "أقسام الموقع",
      cards: [["الأنشطة", "نوادٍ ورياضة ولقاءات للأطفال والشباب والكبار.", "شاهد الأنشطة"], ["الاستشارة والإرشاد", "مساعدة في أمور الحياة اليومية بالفنلندية والإنجليزية والصومالية والعربية.", "اطلب استشارة"], ["العضوية", "شاركنا في اتخاذ القرار بشأن ما نفعله معًا.", "انضم إلينا"]],
      news: "الأخبار", allNews: "جميع الأخبار", ask: "ما رأيك في أنشطتنا؟", askTime: "لا تستغرق الإجابة سوى دقيقتين.", askButton: "أعطِ رأيك",
    },
    activities: {
      meta: ["الأنشطة | Vantaa yhdessä ry", "نوادٍ ورياضة وأنشطة مشتركة لسكان فانتا من جميع الأعمار. جميع أنشطتنا مجانية."],
      title: "اختر طريقتك في المشاركة.", intro: "نوادٍ ورياضة وأنشطة مشتركة لسكان فانتا من جميع الأعمار. جميع أنشطتنا مجانية.",
      sections: [
        ["مركز الجمعية", "يقع مركزنا في غرب فانتا، في الطابق الثاني من بيت الثقافة Myyräncolo. وهو مكان لقاء مفتوح للجميع من كل الأعمار، ويهدف إلى دعم رفاه السكان الناطقين بلغات أخرى ومشاركتهم. يمكنك هنا قضاء وقت فراغك والتعرف على أشخاص جدد والمشاركة في أنشطة مشتركة. كما ننظم فعاليات وورش عمل. نريد تقوية روح الجماعة والتقريب بين الناس وتعزيز العيش المشترك."],
        ["العمل الميداني مع الشباب والنوادي", "يساعد عملنا مع الشباب والنوادي على الوقاية من التهميش والسلوك المزعج، ويقوي مشاركة الأطفال والشباب، ويوفر أنشطة آمنة ومفيدة وفرصًا للنمو كجزء من المجتمع."],
        ["هوايات يسهل الانضمام إليها", "قد تمنع التكاليف المرتفعة للهوايات كثيرًا من الأسر المهاجرة من توفير هواية لأطفالها. تقدم جمعيتنا هوايات مجانية يسهل الانضمام إليها للأطفال والشباب والكبار. ننظم كل أسبوع مجموعات رياضية للأطفال والشباب ونوادي ألعاب الكرة للكبار."],
      ],
      seeWeek: "شاهد البرنامج الأسبوعي", seeSports: "شاهد أوقات الرياضة",
    },
    week: { meta: ["البرنامج الأسبوعي 2027 | Vantaa yhdessä ry", "النوادي ومركز اللقاء والأنشطة الأسبوعية الأخرى."], title: "البرنامج الأسبوعي", intro: "النوادي ومركز اللقاء والأنشطة الأسبوعية الأخرى. نعلن عن التغييرات على إنستغرام وفيسبوك.", list: "الأنشطة حسب اليوم" },
    sports: { meta: ["أوقات الرياضة 2027 | Vantaa yhdessä ry", "أوقات الرياضة للأطفال والشباب مفتوحة ومجانية."], title: "أوقات الرياضة", intro: "أوقات الرياضة للأطفال والشباب مفتوحة ومجانية. تعالوا وشاركوا!", young: "الأطفال والشباب", area: "المنطقة", school: "المدرسة", times: "الأوقات", adults: "الكبار", adultText: "نادي ألعاب الكرة للرجال: السبت والأحد في Myyrmäki، من 20:00 إلى 22:00.", more: "للمزيد من المعلومات والتسجيل:" },
    contact: { meta: ["اتصل بنا | Vantaa yhdessä ry", "اتصل بنا أو اكتب إلينا أو زرنا في مركز الجمعية."], title: "تعال وتحدث معنا.", intro: "اتصل بنا أو اكتب إلينا أو زرنا في مركز الجمعية.", visit: "زر مكتبنا", visitText: "\u2066Jönsaksentie 6 A 11, 01600 Vantaa\u2069. \u2066Myyräncolo – Myyrinpuhos, Myyrmäki\u2069. يرجى الاتفاق على موعد الزيارة مسبقًا.", call: "اتصل بنا", write: "اكتب إلينا", callButton: "اتصل \u2066046 587 0831\u2069", writeButton: "أرسل بريدًا إلكترونيًا" },
    about: {
      meta: ["من نحن | Vantaa yhdessä ry", "تعرّف على رؤية جمعية Vantaa yhdessä ry ورسالتها وقيمها."],
      title: "فانتا لنا جميعًا.", vision: "رؤيتنا", visionText: "رؤيتنا هي أسر وشباب ينعمون بحياة جيدة، ومدينة فانتا متماسكة يشعر فيها كل شخص بأنه جزء من المجتمع ويُعامل على قدم المساواة.",
      mission: "رسالتنا", missionText: "رسالتنا هي تعزيز روح الجماعة والمساواة، بحيث تتاح لكل شخص فرصة المشاركة والتأثير وأن يُقبل كما هو.",
      values: "قيمنا", value1: "المجتمع أولًا", value1Text: "نخطط أنشطتنا مع السكان والشباب والأسر والشركاء.", value2: "المساواة", value2Text: "أنشطتنا مجانية ومفتوحة للجميع. من السهل الانضمام إلينا.",
      who: "من نحن", whoText: "تأسست جمعية Vantaa yhdessä ry في بداية عام 2018، وهي غير مرتبطة بأي حزب سياسي أو دين. نعمل على تعزيز رفاه سكان فانتا ومشاركتهم في مدينة تنمو وتتنوع ثقافاتها.",
      partners: "شركاؤنا", city: "مدينة فانتا", join: "مكانك في انتظارك", note: "أُنشئت رسوم هذه الصفحة بالذكاء الاصطناعي.",
      alt: ["رسم ورقي: أشخاص من مختلف الأعمار يأكلون معًا حول طاولة طويلة في ساحة بين المباني.", "رسم ورقي: أشخاص يدخلون معًا من باب كبير مفتوح.", "رسم ورقي: مجموعة أشخاص يصنعون معًا غطاءً كبيرًا من قطع القماش.", "رسم ورقي: أشخاص يجلسون على كراسٍ في دائرة، وكرسي برتقالي واحد شاغر."],
    },
    news: { meta: ["الأخبار | Vantaa yhdessä ry", "آخر أخبار جمعية Vantaa yhdessä ry."], title: "الأخبار", intro: "آخر أخبارنا. الملصقات باللغة الفنلندية.", poster: "افتح الملصق", instagram: "شاهد على إنستغرام" },
    member: {
      meta: ["انضم إلينا، 10 € في السنة | Vantaa yhdessä ry", "قدّم طلب عضوية في جمعية Vantaa yhdessä ry. الرسوم 10 € في السنة. مجلس الإدارة يوافق على الأعضاء الجدد."],
      title: "انضم إلينا", intro: "كعضو تشارك في اتخاذ القرارات بشأن أنشطة الجمعية. رسوم العضوية 10 € في السنة.", form: "طلب العضوية", submit: "أرسل طلب العضوية", sent: "شكرًا لطلبك! سيدرسه مجلس الإدارة، ثم نرسل إليك الرد وتعليمات الدفع.",
      perYear: "في السنة", how: "كيف تنضم", steps: ["املأ الطلب في هذه الصفحة.", "يدرس مجلس الإدارة الطلب.", "تتلقى الرد وتعليمات الدفع. لا تدفع قبل ذلك."], free: "يمكنك المشاركة في أنشطتنا مجانًا حتى دون عضوية.",
      data: "معلوماتك", dataText: "نستخدم معلوماتك لإدارة العضوية فقط. يشترط قانون الجمعيات الفنلندي أن تتضمن قائمة الأعضاء الاسم الكامل لكل عضو وبلدية إقامته.",
    },
    feedback: {
      meta: ["أعطِ رأيك | Vantaa yhdessä ry", "أعطِ رأيك في أنشطة جمعية Vantaa yhdessä ry."],
      title: "أعطِ رأيك", intro: "أخبرنا بما هو جيد وبما يمكننا تحسينه. لا تستغرق الإجابة سوى دقيقتين.", submit: "أرسل رأيك", sent: "شكرًا لرأيك! نستخدمه لتطوير أنشطتنا.",
      use: "كيف نستخدم الآراء؟", useText: "نجمع الآراء ونطوّر أنشطتنا بناءً عليها.", safety: "هل يتعلق الأمر بسلامة طفل أو شاب؟ اتصل بنا", emergency: "في حالة الطوارئ اتصل بالرقم 112.",
    },
    gallery: {
      meta: ["صور | Vantaa yhdessä ry", "صور من أنشطة الأطفال والشباب والرياضة واللقاءات."],
      title: "صور من أنشطتنا", intro: "رحلات ولعب ورياضة ولقاءات.", all: "الكل", topics: "مواضيع الصور", count: "صورة. اضغط على الصورة لتكبيرها.", open: "افتح الصورة", close: "أغلق الصورة", prev: "الصورة السابقة", next: "الصورة التالية",
      videos: "لحظات بالفيديو", videosText: "لقطات قصيرة من أنشطتنا. اضغط على زر التشغيل لبدء الفيديو.", openVideo: "افتح الفيديو", ctaTitle: "هل نلتقي في المرة القادمة؟", ctaText: "تعرّف على أنشطتنا وانضم إلينا.", ctaButton: "شاهد الأنشطة",
    },
    cookies: {
      settings: "إعدادات ملفات الارتباط", title: "ملفات تعريف الارتباط وقياس الإعلانات",
      text: "تستخدم جمعية Vantaa yhdessä ry قياس Google Ads الاختياري لمعرفة ما إذا كانت الإعلانات تساعد الناس على العثور على أنشطة الجمعية. إذا وافقت، يمكن لشركة Google معالجة عنوان الصفحة ومعلومات المتصفح والجهاز وعنوان IP والنقر على رقم الهاتف، واستخدام ملفات ارتباط للقياس. لا يُستخدم القياس لتخصيص الإعلانات.",
      text2: "القياس متوقف ما لم توافق عليه. يُحفظ اختيارك في متصفحك لمدة 6 أشهر، ويمكنك سحبه أو تغييره في أي وقت. يعمل الموقع أيضًا دون القياس.",
      google: "كيف تستخدم Google البيانات", contact: "اتصل بالجمعية", reject: "ارفض القياس", accept: "اسمح بالقياس", close: "إغلاق",
    },
  },
};

// Virallinen tietosuojaseloste on suomeksi. Muilla kielillä näytetään tiivistelmä.
export const privacy = {
  en: { title: "Privacy notice", intro: "This is a short summary. The official privacy notice is in Finnish.", full: "Read the full notice in Finnish", items: [
    ["Who is responsible", "Vantaa yhdessä ry, business ID 2917615-7, Jönsaksentie 6 A, 01600 Vantaa. You can ask us about your data in your own language."],
    ["What we use your data for", "Advice: we handle your matter and keep the data for 12 months after your last visit. Membership: we keep the member list for the time of your membership and 2 years after it ends. Clubs, camps and trips: we keep the data for 12 months after the activity ends."],
    ["Forms on this website", "The website does not store your answers. They are sent to our email through a service called Resend, which keeps the messages in the United States for 30 days. The transfer is based on the EU standard contractual clauses and the EU–US Data Privacy Framework. If you do not want to use the form, call us or visit us. You can give feedback without your name."],
    ["Sharing", "We do not sell your data or give it out for marketing. We report only numbers of participants to our funders."],
    ["Your rights", "You can ask to see, correct or delete your data, and you can withdraw your consent at any time. You can also complain to the Finnish Data Protection Ombudsman (tietosuoja.fi)."],
  ] },
  so: { title: "Ogeysiiska xogta", intro: "Tani waa soo koobid gaaban. Ogeysiiska rasmiga ah waa af Finnish.", full: "Akhri ogeysiiska oo dhan (af Finnish)", items: [
    ["Yaa mas’uul ka ah", "Vantaa yhdessä ry, lambarka ururka 2917615-7, Jönsaksentie 6 A, 01600 Vantaa. Xogtaada waxaad noogu weydiin kartaa luqaddaada."],
    ["Maxaan xogta u isticmaalnaa", "Talada: arrintaada ayaan ku qabannaa, xogtana waxaan haynaa 12 bilood booqashadaadii ugu dambaysay kaddib. Xubinnimada: liiska xubnaha waxaan haynaa inta aad xubin tahay iyo 2 sano kaddib. Naadiyada, xeryaha iyo safarrada: xogta waxaan haynaa 12 bilood marka hawshu dhammaato kaddib."],
    ["Foomamka boggan", "Boggu ma kaydiyo jawaabahaaga. Waxaa iimaylkeenna loogu diraa adeegga Resend, kaas oo fariimaha ku haya Maraykanka muddo 30 maalmood ah. Gudbintu waxay ku salaysan tahay qodobbada heshiiska caadiga ah ee EU iyo heshiiska xogta ee u dhexeeya EU iyo Maraykanka. Haddii aadan rabin foomka, na soo wac ama noo imow. Ra’yigaaga waad dhiiban kartaa magac la’aan."],
    ["La wadaagista", "Xogtaada ma iibinno, xayaysiisna uma bixinno. Cidda na maalgelisa waxaan u sheegnaa oo keliya tirada ka qaybgalayaasha."],
    ["Xuquuqdaada", "Waxaad codsan kartaa in aad aragto, saxdo ama tirtirto xogtaada, oggolaanshahaagana mar kasta waad ka noqon kartaa. Waxaad sidoo kale cabasho u gudbin kartaa hay’adda ilaalinta xogta ee Finland (tietosuoja.fi)."],
  ] },
  ar: { title: "بيان الخصوصية", intro: "هذا ملخص قصير. البيان الرسمي باللغة الفنلندية.", full: "اقرأ البيان الكامل بالفنلندية", items: [
    ["من المسؤول", "جمعية Vantaa yhdessä ry، رقم التسجيل \u20662917615-7\u2069، \u2066Jönsaksentie 6 A, 01600 Vantaa\u2069. يمكنك أن تسألنا عن بياناتك بلغتك."],
    ["لماذا نستخدم بياناتك", "الاستشارة: نعالج موضوعك ونحتفظ بالبيانات 12 شهرًا بعد آخر زيارة. العضوية: نحتفظ بقائمة الأعضاء طوال مدة العضوية وسنتين بعد انتهائها. النوادي والمخيمات والرحلات: نحتفظ بالبيانات 12 شهرًا بعد انتهاء النشاط."],
    ["نماذج هذا الموقع", "لا يخزن الموقع إجاباتك. تُرسل إلى بريدنا الإلكتروني عبر خدمة Resend التي تحتفظ بالرسائل في الولايات المتحدة لمدة 30 يومًا. يستند النقل إلى البنود التعاقدية القياسية للاتحاد الأوروبي وإطار خصوصية البيانات بين الاتحاد الأوروبي والولايات المتحدة. إذا كنت لا تريد استخدام النموذج، فاتصل بنا أو زرنا. يمكنك إعطاء رأيك دون ذكر اسمك."],
    ["مشاركة البيانات", "لا نبيع بياناتك ولا نقدمها لأغراض التسويق. نبلغ الجهات المموِّلة بأعداد المشاركين فقط."],
    ["حقوقك", "يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها، ويمكنك سحب موافقتك في أي وقت. ويمكنك أيضًا تقديم شكوى إلى مفوض حماية البيانات الفنلندي (tietosuoja.fi)."],
  ] },
};
