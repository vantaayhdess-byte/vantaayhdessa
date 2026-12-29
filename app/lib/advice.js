// Neuvonnan tekstit neljällä palvelukielellä.
export const languages = ["fi", "en", "so", "ar"];

const topicValues = ["Lomakkeet ja hakemukset", "Viranomaisten palvelut", "Asuminen", "Työ ja koulutus", "Lapset, nuoret ja perhe", "Harrastukset ja vapaa-aika", "Kotoutuminen ja suomen kieli", "Jokin muu"];
const languageValues = ["suomi", "englanti", "somali", "arabia"];
const dayValues = ["maanantai", "tiistai", "keskiviikko", "torstai", "perjantai"];
const zip = (values, labels) => values.map((value, i) => ({ value, label: labels[i] }));

export const advice = {
  fi: {
    name: "Suomi", question: "Kaipaatko neuvontaa?", short: "Saat apua arjen asioihin omalla kielelläsi.", link: "Pyydä neuvontaa",
    title: "Kaipaatko neuvontaa?",
    intro: "Autamme arjen asioissa, kotoutumisessa ja palveluiden löytämisessä. Neuvonta on maksutonta ja kaikille avointa.",
    whenTitle: "Milloin", when: "Tiistaisin klo 10–14. Muina päivinä ajanvarauksella.",
    whereTitle: "Missä", where: "Toimintakeskus, Myyräncolo 2. krs, Jönsaksentie 6 A, Vantaa",
    langTitle: "Kielet", langs: "Suomi, englanti, somali ja arabia",
    callTitle: "Soita", formTitle: "Pyydä neuvontaa",
    formIntro: "Valitse sopivat vaihtoehdot. Otamme yhteyttä ja sovimme ajan.",
    topics: "Missä asiassa tarvitset apua?", topicsHint: "Voit valita useita.",
    topicLabels: topicValues,
    language: "Millä kielellä haluat neuvontaa?", languageLabels: ["Suomi", "Englanti", "Somali", "Arabia"],
    days: "Mitkä päivät sopivat sinulle?", dayLabels: ["Ma", "Ti", "Ke", "To", "Pe"],
    personName: "Nimi", nameHint: "Etunimi riittää.",
    contact: "Puhelinnumero tai sähköposti",
    message: "Kerro lyhyesti lisää (vapaaehtoinen)", messageHint: "Älä kirjoita henkilötunnusta, terveystietoja tai pankkitietoja. Voit kertoa niistä tapaamisessa.",
    consent: "Annan luvan käsitellä näitä tietoja neuvonnan järjestämistä varten.", privacy: "Lue tietosuojaseloste",
    submit: "Lähetä neuvontapyyntö",
    emergency: "Jos olet välittömässä vaarassa, soita 112.",
  },
  en: {
    name: "English", question: "Do you need advice?", short: "Get help with everyday matters in your own language.", link: "Ask for advice",
    title: "Do you need advice?",
    intro: "We help with everyday matters, settling in Finland and finding the right services. Advice is free and open to everyone.",
    whenTitle: "When", when: "Tuesdays 10:00–14:00. Other days by appointment.",
    whereTitle: "Where", where: "Community centre, Myyräncolo, 2nd floor, Jönsaksentie 6 A, Vantaa",
    langTitle: "Languages", langs: "Finnish, English, Somali and Arabic",
    callTitle: "Call", formTitle: "Ask for advice",
    formIntro: "Choose what fits you. We will contact you and agree on a time.",
    topics: "What do you need help with?", topicsHint: "You can choose more than one.",
    topicLabels: ["Forms and applications", "Public services and authorities", "Housing", "Work and education", "Children, youth and family", "Hobbies and free time", "Settling in and learning Finnish", "Something else"],
    language: "Which language would you like to use?", languageLabels: ["Finnish", "English", "Somali", "Arabic"],
    days: "Which days suit you?", dayLabels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    personName: "Name", nameHint: "Your first name is enough.",
    contact: "Phone number or email",
    message: "Tell us a little more (optional)", messageHint: "Do not write your personal identity code, health details or bank details. You can tell us about them when we meet.",
    consent: "I allow you to use this information to arrange advice for me.", privacy: "Read the privacy notice (in Finnish)",
    submit: "Send advice request",
    emergency: "If you are in immediate danger, call 112.",
  },
  so: {
    name: "Soomaali", question: "Ma u baahan tahay talo?", short: "Waxaad caawimaad ku helaysaa luqaddaada.", link: "Codso talo",
    title: "Ma u baahan tahay talo?",
    intro: "Waxaan kaa caawinnaa arrimaha nolol maalmeedka, la qabsiga Finland iyo helidda adeegyada. Taladu waa bilaash, qof walbana waa u furan tahay.",
    whenTitle: "Goorma", when: "Talaado kasta 10:00–14:00. Maalmaha kale ballan ayaa loo baahan yahay.",
    whereTitle: "Xagee", where: "Xarunta ururka, Myyräncolo, dabaqa labaad, Jönsaksentie 6 A, Vantaa",
    langTitle: "Luqadaha", langs: "Finnish, Ingiriis, Soomaali iyo Carabi",
    callTitle: "Soo wac", formTitle: "Codso talo",
    formIntro: "Dooro waxa kugu habboon. Waan kula soo xiriiri doonnaa si aan ballan u qabsanno.",
    topics: "Maxaad caawimaad uga baahan tahay?", topicsHint: "Waad dooran kartaa wax ka badan hal.",
    topicLabels: ["Foomamka iyo codsiyada", "Adeegyada dowladda", "Guriyeynta", "Shaqada iyo waxbarashada", "Carruurta, dhallinyarada iyo qoyska", "Hiwaayadaha iyo wakhtiga firaaqada", "La qabsiga iyo barashada af Finnish-ka", "Wax kale"],
    language: "Luqaddee ayaad talada ku rabtaa?", languageLabels: ["Finnish", "Ingiriis", "Soomaali", "Carabi"],
    days: "Maalmahee ayaa kugu habboon?", dayLabels: ["Isniin", "Talaado", "Arbaco", "Khamiis", "Jimce"],
    personName: "Magaca", nameHint: "Magaca koowaad ayaa ku filan.",
    contact: "Lambarka taleefanka ama iimaylka",
    message: "Wax yar nooga sheeg (ikhtiyaari)", messageHint: "Ha qorin lambarka aqoonsiga, xogta caafimaadka ama xogta bangiga. Waxaad noogu sheegi kartaa marka aan kulanno.",
    consent: "Waan oggolahay in xogtan loo isticmaalo si talo la iigu diyaariyo.", privacy: "Akhri ogeysiiska xogta (af Finnish)",
    submit: "Dir codsiga talada",
    emergency: "Haddii aad khatar degdeg ah ku jirto, wac 112.",
  },
  ar: {
    name: "العربية", question: "هل تحتاج إلى استشارة؟", short: "احصل على المساعدة في أمور الحياة اليومية بلغتك.", link: "اطلب استشارة",
    title: "هل تحتاج إلى استشارة؟",
    intro: "نساعدك في أمور الحياة اليومية والاندماج في فنلندا والوصول إلى الخدمات المناسبة. الاستشارة مجانية ومفتوحة للجميع.",
    whenTitle: "متى", when: "أيام الثلاثاء من 10:00 إلى 14:00. في الأيام الأخرى بموعد مسبق.",
    whereTitle: "أين", where: "مركز الجمعية، Myyräncolo، الطابق الثاني، Jönsaksentie 6 A, Vantaa",
    langTitle: "اللغات", langs: "الفنلندية والإنجليزية والصومالية والعربية",
    callTitle: "اتصل بنا", formTitle: "اطلب استشارة",
    formIntro: "اختر ما يناسبك. سنتواصل معك ونتفق على موعد.",
    topics: "في أي موضوع تحتاج إلى المساعدة؟", topicsHint: "يمكنك اختيار أكثر من خيار.",
    topicLabels: ["النماذج والطلبات", "خدمات الجهات الرسمية", "السكن", "العمل والتعليم", "الأطفال والشباب والأسرة", "الهوايات ووقت الفراغ", "الاندماج وتعلم اللغة الفنلندية", "موضوع آخر"],
    language: "بأي لغة تريد الاستشارة؟", languageLabels: ["الفنلندية", "الإنجليزية", "الصومالية", "العربية"],
    days: "ما هي الأيام المناسبة لك؟", dayLabels: ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"],
    personName: "الاسم", nameHint: "يكفي الاسم الأول.",
    contact: "رقم الهاتف أو البريد الإلكتروني",
    message: "أخبرنا بالمزيد باختصار (اختياري)", messageHint: "لا تكتب رقم الهوية الشخصية أو المعلومات الصحية أو البنكية. يمكنك إخبارنا بها عند اللقاء.",
    consent: "أوافق على استخدام هذه المعلومات لترتيب الاستشارة.", privacy: "اقرأ بيان الخصوصية (بالفنلندية)",
    submit: "أرسل طلب الاستشارة",
    emergency: "إذا كنت في خطر مباشر، فاتصل بالرقم 112.",
  },
};

export function adviceFields(lang) {
  const t = advice[lang];
  return [
    { name: "aiheet", report: "Aiheet", type: "checkbox", label: t.topics, hint: t.topicsHint, options: zip(topicValues, t.topicLabels), required: true },
    { name: "kieli", report: "Neuvontakieli", type: "radio", label: t.language, options: zip(languageValues, t.languageLabels), required: true, compact: true },
    { name: "paivat", report: "Sopivat päivät", type: "checkbox", label: t.days, options: zip(dayValues, t.dayLabels), compact: true },
    { name: "nimi", report: "Nimi", type: "text", label: t.personName, hint: t.nameHint, required: true, max: 80, autoComplete: "given-name" },
    { name: "yhteys", report: "Yhteystieto", type: "text", label: t.contact, required: true, max: 120 },
    { name: "viesti", report: "Lisätiedot", type: "textarea", label: t.message, hint: t.messageHint, max: 600 },
    { name: "suostumus", report: "Suostumus", type: "consent", label: t.consent, required: true },
  ];
}
