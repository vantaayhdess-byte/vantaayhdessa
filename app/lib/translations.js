// Aikataulujen, julkaisujen, kuvien ja lomakkeiden käännökset. Avain on suomenkielinen teksti tai julkaisun tunnus.
// Jos käännös puuttuu, sivu näyttää suomenkielisen tekstin.
const order = ["en", "so", "ar"];
const pick = (row, lang) => row?.[order.indexOf(lang)];

const phrases = {
  "Maanantai": ["Monday", "Isniin", "الاثنين"], "Tiistai": ["Tuesday", "Talaado", "الثلاثاء"], "Keskiviikko": ["Wednesday", "Arbaco", "الأربعاء"], "Torstai": ["Thursday", "Khamiis", "الخميس"], "Perjantai–sunnuntai": ["Friday–Sunday", "Jimce–Axad", "من الجمعة إلى الأحد"],
  "Tyttöjen vapaa-ajan kerho, 13–17 v": ["Girls’ free-time club, ages 13–17", "Naadiga wakhtiga firaaqada ee gabdhaha, 13–17 jir", "نادي الأنشطة الترفيهية للفتيات، من 13 إلى 17 سنة"],
  "Kuukauden ensimmäinen maanantai": ["First Monday of the month", "Isniinta ugu horreysa bisha", "أول يوم اثنين من كل شهر"],
  "Neuvonta ja ohjaus": ["Advice and guidance", "Talo-bixin iyo hagid", "الاستشارة والإرشاد"],
  "Yhteinen pöytä, ruokajakelu": ["Yhteinen pöytä, food distribution", "Yhteinen pöytä, qaybinta cuntada", "Yhteinen pöytä، توزيع الطعام"],
  "Poikien kerho, 10–15 v": ["Boys’ club, ages 10–15", "Naadiga wiilasha, 10–15 jir", "نادي الأولاد، من 10 إلى 15 سنة"],
  "Nuorten aikuisten illat": ["Evenings for young adults", "Fiidyada dadka waaweyn ee da’da yar", "أمسيات الشباب البالغين"],
  "Kohtaamiskeskus auki": ["Meeting centre open", "Xarunta kulanka waa furan tahay", "مركز اللقاء مفتوح"],
  "Tyttöjen kerho, 10–13 v": ["Girls’ club, ages 10–13", "Naadiga gabdhaha, 10–13 jir", "نادي الفتيات، من 10 إلى 13 سنة"],
  "Liikuntavuorot viidessä koulussa": ["Sports sessions at five schools", "Wakhtiyada ciyaaraha ee shan dugsi", "أوقات رياضة في خمس مدارس"],
  "Katso ajat kouluittain": ["See the times for each school", "Eeg wakhtiyada dugsi kasta", "شاهد أوقات كل مدرسة"],
  "Toimintakeskus, Myyräncolo 2. krs": ["Community centre, Myyräncolo, 2nd floor", "Xarunta hawlaha, Myyräncolo, dabaqa labaad", "مركز الأنشطة، Myyräncolo، الطابق الثاني"],
  "Myyrmäen nuorisotalo": ["Myyrmäki youth centre (Myyrmäen nuorisotalo)", "Xarunta dhallinyarada ee Myyrmäki (Myyrmäen nuorisotalo)", "مركز شباب Myyrmäki (\u2066Myyrmäen nuorisotalo\u2069)"],
  "Myyrmäen asukastila": ["Myyrmäki residents’ space (Myyrmäen asukastila)", "Goobta dadka deegaanka ee Myyrmäki (Myyrmäen asukastila)", "مقر سكان Myyrmäki (\u2066Myyrmäen asukastila\u2069)"],
  // Kuvien aiheet ja otsikot
  "Lapset ja perheet": ["Children and families", "Carruurta iyo qoysaska", "الأطفال والأسر"], "Liikunta": ["Sports", "Ciyaaraha", "الرياضة"], "Kohtaamiset": ["Meetings", "Kulamo", "لقاءات"], "Nuorisotyö": ["Youth work", "Shaqada dhallinyarada", "العمل مع الشباب"],
  "Yhteisellä retkellä": ["On a trip together", "Safar wadajir ah", "في رحلة معًا"], "Yhdessä vapaa-ajalla": ["Free time together", "Wakhtiga firaaqada oo aan wada qaadanno", "وقت الفراغ معًا"], "Liikkumisen iloa": ["The joy of moving", "Farxadda jimicsiga", "متعة الحركة"], "Kohtaamisia arjessa": ["Everyday meetings", "Kulamo nolol maalmeedka ah", "لقاءات يومية"], "Läsnä nuorten arjessa": ["There for young people", "La joogista dhallinyarada nolol maalmeedkooda", "إلى جانب الشباب في حياتهم اليومية"], "Yhteinen kesäpäivä": ["A summer day together", "Maalin xagaa oo wadajir ah", "يوم صيفي معًا"], "Hetki yhdessä": ["A moment together", "Wakhti kooban oo aan wada qaadanno", "لحظة معًا"], "Yhteistä tekemistä": ["Doing things together", "Hawl wadajir ah", "أنشطة مشتركة"], "Yhteisen pöydän äärellä": ["Around a shared table", "Agagaarka miiska aan wadaagno", "حول مائدة واحدة"], "Leikkiä ja liikuntaa": ["Play and sports", "Ciyaar iyo jimicsi", "لعب ورياضة"], "Mukana kaupungilla": ["Out in the city", "Magaalada dhexdeeda", "في المدينة"], "Tilaa jokaiselle": ["Room for everyone", "Qof walba meel ayuu leeyahay", "مكان للجميع"], "Yhteinen kokoontuminen": ["A gathering", "Kulan wadajir ah", "تجمّع مشترك"], "Yhdessä iltakävelyllä": ["An evening walk together", "Socod fiidkii oo wadajir ah", "نزهة مسائية معًا"], "Harrastamisen iloa": ["The joy of hobbies", "Farxadda hiwaayadda", "متعة الهوايات"], "Yhteinen hetki nuotiolla": ["Around the campfire", "Wakhti aan wada qaadanno agta dabka", "لحظة مشتركة حول نار المخيم"], "Perheiden yhteinen päivä": ["A family day", "Maalin ay qoysasku wada qaataan", "يوم مشترك للأسر"], "Jalkapallo-ottelua katsomassa": ["Watching football together", "Daawashada ciyaar kubbadda cagta ah", "مشاهدة مباراة كرة قدم"], "Arkistoitu esite nuorten toiminnasta": ["Old flyer for youth activities (archive)", "Warqad wargelin ah oo kaydsan oo ku saabsan hawlaha dhallinyarada", "نشرة مؤرشفة عن أنشطة الشباب"], "Pelikentän laidalla": ["By the football pitch", "Garoonka agtiisa", "على جانب الملعب"], "Kohtaamisia katoksen alla": ["Meeting under the canopy", "Kulamo hoosta gabaadka", "لقاءات تحت المظلة"], "Meidän yhteisömme": ["Our community", "Bulshadeenna", "مجتمعنا"], "Nuorisotyö lähellä arkea": ["Youth work close to everyday life", "Shaqada dhallinyarada ee u dhow nolol maalmeedkooda", "العمل مع الشباب عن قرب في حياتهم اليومية"],
  "Kesäisiä kohtaamisia": ["Summer meetings", "Kulamo xagaa", "لقاءات صيفية"], "Lyhyt video yhteisestä hetkestä tapahtumakatoksen alla.": ["A short video of a moment together under the event canopy.", "Muuqaal gaaban oo ku saabsan wakhti aan wada qaadannay hoosta gabaadka munaasabadda.", "فيديو قصير للحظة مشتركة تحت مظلة الفعالية."], "Palloilua liikuntasalissa": ["Ball games in the sports hall", "Ciyaaraha kubbadda ee hoolka jimicsiga", "ألعاب كرة في الصالة الرياضية"], "Yhteistä palloilua ja liikuntaa sisätilassa.": ["Ball games and sports together indoors.", "Ciyaaraha kubbadda iyo jimicsiga gudaha oo wadajir ah.", "ألعاب كرة ورياضة مشتركة في مكان مغلق."],
};
const days = { ma: ["Mon", "Isn", "الاثنين"], ti: ["Tue", "Tal", "الثلاثاء"], ke: ["Wed", "Arb", "الأربعاء"], to: ["Thu", "Kha", "الخميس"], pe: ["Fri", "Jim", "الجمعة"], la: ["Sat", "Sab", "السبت"], su: ["Sun", "Axa", "الأحد"] };

// Pitää numerovälin oikeassa järjestyksessä arabiankielisen tekstin sisällä.
const isolate = (lang, s) => (lang === "ar" && s ? `\u2066${s}\u2069` : s);
const clock = (lang, s) => (lang === "fi" ? s : s.replace(/(\d+)(?:\.(\d\d))?/g, (_, h, m) => `${h}:${m || "00"}`));
export const time = (lang, s) => isolate(lang, clock(lang, s));
export const tr = (lang, s) => (lang === "fi" ? s : pick(phrases[s.replace(/\u00a0/g, " ")], lang) || s);
// "pe–su 20–22" → "Fri–Sun 20:00–22:00"
export function slot(lang, s) {
  if (lang === "fi") return s;
  const [day, hours] = s.split(" ");
  return `${day.split("–").map((d) => pick(days[d], lang) || d).join(lang === "ar" ? " إلى " : "–")} ${time(lang, hours)}`;
}

const posts = {
  "18130323493930057": [["Happy New Year 2027!","Thank you to everyone who joined us. Our activities remain free and open to all. Welcome!\n\ninfo@vantaayhdessary.fi, 046 844 2177","Blue and orange fireworks above a snowy city. Text: Happy New Year 2027. Vantaa yhdessä ry logo at the bottom."],["Sannad wanaagsan 2027!","Waad ku mahadsan tihiin ka qaybgalkiinna. Hawlaheennu waa bilaash, waana u furan yihiin qof kasta. Soo dhawoow!\n\ninfo@vantaayhdessary.fi, 046 844 2177","Rash buluug iyo oranji ah oo ka sarreeya magaalo baraf leh. Qoraal: Sannad wanaagsan 2027. Astaanta Vantaa yhdessä ry ayaa ku taal xagga hoose."],["سنة جديدة سعيدة 2027!","شكرًا لكل من شاركنا. أنشطتنا مجانية ومفتوحة للجميع. أهلًا وسهلًا بكم!\n\ninfo@vantaayhdessary.fi, 046 844 2177","ألعاب نارية زرقاء وبرتقالية فوق مدينة مغطاة بالثلج. النص: سنة جديدة سعيدة 2027. شعار Vantaa yhdessä ry في الأسفل."]],
  "17924125425537071": [
    ["From the court to the same table: Pähkinärinne futsal group celebrated the New Year.","The Pähkinärinne futsal group of Vantaa yhdessä ry ended 2026 around a shared table. On New Year's Eve, the players gathered to eat, catch up and welcome 2027.\n\nA team is more than a game\nAt futsal sessions, we exercise and play together. Just as important is what grows around the game: familiar faces, new friends and a group where you can belong.\n\nThank you to everyone who has taken part on the court, helped with the arrangements or cheered us on.\n\nJoin us in 2027\nThe association's activities are free of charge. Ask about a suitable group and the latest session times: info@vantaayhdessary.fi or 046 844 2177.\n\nHappy New Year 2027!","Men from the Pähkinärinne futsal group sitting around shared tables in a café."],
    ["Garoonka ilaa miiska aan wada fadhinno: Kooxda futsal-ka ee Pähkinärinne waxay u dabbaaldegtay sannadka cusub.","Kooxda futsal-ka ee Pähkinärinne ee Vantaa yhdessä ry waxay sannadkii 2026 ku soo gabagabaysay miis ay wada fadhiyeen. Habeenkii sannadka cusub ka horreeyay, ciyaartoydu waxay isugu yimaadeen inay wada cunaan, iska waraystaan xaaladahooda oo ay soo dhoweeyaan sannadka 2027.\n\nKooxdu waa wax ka badan ciyaar\nWaqtiyada futsal-ka waxaan wada samaynaa jimicsi oo wada ciyaarnaa. Waxa si la mid ah muhiim u ah waxa ciyaarta ka dhasha: wejiyo la yaqaan, saaxiibbo cusub iyo koox aad ka mid noqon karto.\n\nWaad ku mahadsan tihiin dhammaan intii ka qayb qaadatay ciyaarta garoonka, qabanqaabada ama dhiirrigelinta.\n\nNagu soo biir sannadka 2027\nHawlaha ururku waa bilaash. Weydii kooxda kugu habboon iyo jadwalka ciyaaraha ee hadda jira: info@vantaayhdessary.fi ama 046 844 2177.\n\nSannad cusub oo wanaagsan 2027!","Ragga kooxda futsal-ka ee Pähkinärinne oo kafateeri ku wada fadhiya miisas."],
    ["من الملعب إلى مائدة واحدة: مجموعة كرة الصالات في Pähkinärinne تحتفل بالعام الجديد.","اختتمت مجموعة كرة الصالات في Pähkinärinne التابعة لجمعية Vantaa yhdessä ry عام 2026 حول مائدة مشتركة. وفي ليلة رأس السنة، اجتمع اللاعبون لتناول الطعام وتبادل الأخبار والترحيب بعام 2027.\n\nالفريق أكثر من مجرد لعبة\nفي حصص كرة الصالات نمارس النشاط البدني ونلعب معًا. ولا يقل أهمية عن ذلك ما ينشأ حول اللعبة: وجوه مألوفة وأصدقاء جدد ومجموعة يمكنك الانتماء إليها.\n\nشكرًا لكل من شارك في الملعب أو ساهم في التنظيم أو قدم التشجيع.\n\nانضموا إلينا في عام 2027\nأنشطة الجمعية مجانية. استفسروا عن المجموعة المناسبة ومواعيد الحصص الحالية عبر info@vantaayhdessary.fi أو 046 844 2177.\n\nعام جديد سعيد 2027!","رجال من مجموعة كرة الصالات في Pähkinärinne يجلسون حول طاولات مشتركة في مقهى."],
  ],
  "18264956959308807": [
    ["Hey young person – enjoy New Year safely!","You don't need alcohol or drugs to have fun. Be yourself, enjoy your friends' company and make smart choices.\n\n💙 Look after yourself and your friends.\n🧡 Respect other people's boundaries.\n💙 Don't let peer pressure guide your decisions.\n🧡 Make sure you get home safely.\n\nIf a friend needs help, don't leave them alone. In an emergency, call 112.\n\nThe best celebration is one where everyone gets home safely.\n\nHave a happy, joyful and safe New Year 2027!"],
    ["Dhallinyarooy – si ammaan ah ugu raaxayso sannadka cusub!","Uma baahnid khamri ama maandooriye si aad u baashaalto. Ahow qofka aad tahay, ku raaxayso la joogista saaxiibbadaa, oo samee doorashooyin wanaagsan.\n\n💙 Daryeel naftaada iyo saaxiibbadaa.\n🧡 Ixtiraam xuduudaha dadka kale.\n💙 Ha u oggolaan cadaadiska asxaabta inuu go'aannadaada hago.\n🧡 Hubi inaad guriga si nabad ah ugu laabato.\n\nHaddii saaxiibkaa u baahan yahay caawimo, keligii ha ka tegin. Xaalad degdeg ah, wac 112.\n\nDabaaldegga ugu fiican waa mid qof walba gurigiisa si nabad ah ugu laabto.\n\nSannad cusub oo 2027 ah oo farxad iyo nabad leh!"],
    ["يا شباب – استمتعوا بالعام الجديد بأمان!","لا تحتاجون إلى الكحول أو المخدرات للاستمتاع. كونوا على طبيعتكم، واستمتعوا بصحبة أصدقائكم، واتخذوا قرارات حكيمة.\n\n💙 اعتنوا بأنفسكم وبأصدقائكم.\n🧡 احترموا حدود الآخرين.\n💙 لا تدعوا ضغط الأقران يتحكم في قراراتكم.\n🧡 احرصوا على العودة إلى المنزل بأمان.\n\nإذا احتاج صديق إلى المساعدة، فلا تتركوه وحده. في حالات الطوارئ اتصلوا بالرقم 112.\n\nأفضل احتفال هو الذي يعود منه الجميع إلى منازلهم بأمان.\n\nنتمنى لكم عامًا جديدًا 2027 سعيدًا ومليئًا بالفرح والأمان!"],
  ],
  "18133576711998485": [
    ["Celebrate safely – Happy New Year 2027!", "Fireworks may only be used by people aged 18 or over. Permitted hours without separate notification: 31 Dec 18:00 – 1 Jan 02:00. Choose an open, permitted area. Never aim fireworks at people, animals, vehicles or buildings. Wear safety goggles and keep a safe distance. Parents, discuss safety with your children. In an emergency, call 112."],
    ["Si nabad ah u dabaaldeg – sannad cusub oo wanaagsan 2027!", "Rashka waxaa isticmaali kara oo keliya dadka 18 jirka ah iyo wixii ka weyn. Waqtiga la oggol yahay iyada oo aan ogeysiis gaar ah loo baahnayn: 31.12. 18:00 – 1.1. 02:00. Dooro meel bannaan oo la oggol yahay. Weligaa rashka ha u jeedin dadka, xayawaanka, baabuurta ama dhismayaasha. Xiro muraayadaha badbaadada oo ka fogow rashka. Waalidow, carruurtiinna kala hadla badbaadada. Xaalad degdeg ah, wac 112."],
    ["احتفلوا بأمان – سنة جديدة سعيدة 2027!", "الألعاب النارية لمن بلغوا 18 عامًا فقط. الوقت المسموح دون إشعار خاص: 31 ديسمبر 18:00 – 1 يناير 02:00. اختاروا مكانًا مفتوحًا ومسموحًا به. لا توجهوا الألعاب النارية نحو الأشخاص أو الحيوانات أو السيارات أو المباني. ارتدوا نظارات واقية وحافظوا على مسافة آمنة. على الآباء التحدث مع أبنائهم عن السلامة. في حالة الطوارئ اتصلوا بالرقم 112."],
  ],
  "17918836740481244": [
    ["The meeting centre is open at Christmas too", "Meeting centre Wed–Sun 17:00–21:00. On Tuesdays advice 10:00–14:00 and Yhteinen pöytä food distribution 11:00–14:00. Community centre, Myyräncolo, 2nd floor. Free and open to everyone."],
    ["Xarunta kulanka waa furan tahay xitaa Kirismaska", "Xarunta kulanku waxay furan tahay Arbaco–Axad 17:00–21:00. Talaadada: talo-bixin 10:00–14:00 iyo qaybinta cuntada ee Yhteinen pöytä 11:00–14:00. Ku soo dhawoow xarunta hawlaha, Myyräncolo, dabaqa labaad. Hawlaheennu waa bilaash, qof walbana waa u furan yihiin."],
    ["مركز اللقاء مفتوح في عيد الميلاد أيضًا", "مركز اللقاء مفتوح من الأربعاء إلى الأحد من 17:00 إلى 21:00. يوم الثلاثاء: الاستشارة من 10:00 إلى 14:00 وتوزيع الطعام (Yhteinen pöytä) من 11:00 إلى 14:00. أهلًا بكم في مركز الأنشطة، Myyräncolo، الطابق الثاني. الأنشطة مجانية ومفتوحة للجميع."],
  ],
  "17879058114639377": [
    ["Thank you for our year 2026 together!", "Warm thanks to children, young people, families, volunteers and partners. We wish you a peaceful end of the year and a happy new year!"],
    ["Waad ku mahadsan tihiin sannadka 2026 ee aan wada qaadannay!", "Waxaan si diirran ugu mahadcelinaynaa carruurta, dhallinyarada, qoysaska, mutadawiciinta iyo cidda aan la shaqayno sannadkii ina dhaafay. Waxaan idiin rajaynaynaa dhammaadka sannadka oo nabdoon iyo sannad cusub oo wanaagsan!"],
    ["شكرًا لكم على عام 2026 الذي قضيناه معًا!", "شكرًا من القلب للأطفال والشباب والأسر والمتطوعين والشركاء على العام المنصرم. نتمنى لكم نهاية عام هادئة وسنة جديدة سعيدة!"],
  ],
  "17974415301197441": [
    ["Weekly programme 2027: come and join!", "Girls’ club, ages 13–17: first Monday of the month 17:00–20:00. Boys’ club, ages 10–15: Tue 17:00–20:00. Advice Tue 10:00–14:00 and food distribution 11:00–14:00. Meeting centre Wed–Sun 17:00–21:00. Evenings for young adults Wed 17:00–19:00. Girls’ club, ages 10–13: Thu 17:00–19:00."],
    ["Barnaamijka toddobaadka 2027: kaalay oo ka qayb qaado!", "Naadiga gabdhaha 13–17 jir: Isniinta ugu horreysa bisha 17:00–20:00. Naadiga gabdhaha 10–13 jir: Khamiis 17:00–19:00. Naadiga wiilasha 10–15 jir: Talaado 17:00–20:00. Fiidyada dadka waaweyn ee da’da yar: Arbaco 17:00–19:00. Talo-bixin: Talaado 10:00–14:00, qaybinta cuntada 11:00–14:00. Xarunta kulanka: Arbaco–Axad 17:00–21:00."],
    ["البرنامج الأسبوعي 2027: تعالوا وشاركوا!", "نادي الفتيات (من 13 إلى 17 سنة): أول اثنين من الشهر من 17:00 إلى 20:00. نادي الأولاد (من 10 إلى 15 سنة): الثلاثاء من 17:00 إلى 20:00. الاستشارة: الثلاثاء من 10:00 إلى 14:00، وتوزيع الطعام من 11:00 إلى 14:00. مركز اللقاء: من الأربعاء إلى الأحد من 17:00 إلى 21:00. أمسيات الشباب البالغين: الأربعاء من 17:00 إلى 19:00. نادي الفتيات (من 10 إلى 13 سنة): الخميس من 17:00 إلى 19:00."],
  ],
  "18000419381844110": [
    ["Activities during the Christmas holidays", "A film trip, Hoplop, SuperPark, a FIFA tournament, and time together with food. Places are limited. Please ask the association about taking part and the permission form."],
    ["Hawlaha fasaxa Kirismaska", "Fasaxa Kirismaska waxaa la qaban doonaa safar shineemo, booqashooyin Hoplop iyo SuperPark, tartan FIFA, iyo wakhti wadajir ah oo cunto leh. Meeluhu way xaddidan yihiin. Ururka weydii meelaha bannaan iyo warqadda oggolaanshaha waalidka ama mas’uulka."],
    ["أنشطة عطلة عيد الميلاد", "خلال عطلة عيد الميلاد، سننظم رحلة إلى السينما وزيارات إلى Hoplop وSuperPark وبطولة FIFA، ووقتًا نقضيه معًا مع الطعام. الأماكن محدودة. يرجى سؤال الجمعية عن الأماكن الشاغرة واستمارة موافقة ولي الأمر."],
  ],
  "18117355796223379": [
    ["Sports sessions 2027", "Free sports for children and young people: Pähkinärinne Fri–Sun 20:00–22:00; Länsimäki Wed 20:30–22:00, Sat 15:00–18:00, Sun 18:00–19:00; Lehtikuusi Fri 21:00–22:00, Sat 18:00–19:00, Sun 19:00–21:00; Kilteri Fri 19:30–21:30, Sun 18:00–20:00; Rajakylä Fri 17:00–18:00."],
    ["Wakhtiyada ciyaaraha 2027", "Carruurta iyo dhallinyaradu waxay leeyihiin wakhtiyo ciyaareed oo bilaash ah shan dugsi: Pähkinärinne, Länsimäki, Lehtikuusi, Kilteri iyo Rajakylä. Wakhtiyada saxda ah waxaad ka heli kartaa bogga Wakhtiyada ciyaaraha."],
    ["أوقات الرياضة 2027", "أوقات رياضة مجانية للأطفال والشباب في خمس مدارس: Pähkinärinne وLänsimäki وLehtikuusi وKilteri وRajakylä. تجد الأوقات الدقيقة في صفحة أوقات الرياضة."],
  ],
};
export function post(lang, p) {
  const t = pick(posts[p.id], lang);
  return t ? { ...p, title: t[0], summary: t[1], alt: t[2] || p.alt } : { ...p, untranslated: lang !== "fi" };
}

// Lomakkeet: [otsikko, ohje, vaihtoehdot, vaihtoehtojen selitteet]. Vastaukset lähtevät yhdistykselle suomeksi.
const yesNo = { en: ["Yes", "No"], so: ["Haa", "Maya"], ar: ["نعم", "لا"] };
const fields = {
  en: {
    toiminta: ["Which activities is your feedback about?", "You can choose more than one.", ["Meeting centre", "Advice", "Sports for children and young people", "Sports for adults", "Girls’ clubs", "Boys’ club", "Evenings for young adults", "Camps, trips and events", "Food distribution", "Website and communication"]],
    arvio: ["How was your experience?", , ["Very good", "Good", "Neither good nor bad", "Bad", "Very bad"]],
    tervetullut: ["Did you feel welcome?", , ["Yes", "Partly", "No"]],
    loysi: ["How did you find our activities?", , ["Friend or family", "School", "Youth centre", "Instagram", "Facebook", "Website", "Google", "Poster or leaflet"]],
    viesti: ["What was good and what could we do better?", "Do not write anyone’s name or other personal information."],
    vastaus: ["Would you like an answer? Write your email or phone number (optional)", "Leave this empty if you want to stay anonymous."],
    laji: ["What kind of member would you like to be?", , ["Full member", "Supporting member"], ["A person. You have one vote at the association’s meetings.", "A person or an organisation. You can attend and speak at meetings, but you cannot vote."]],
    etunimet: ["First names"], sukunimi: ["Last name"], kotikunta: ["Municipality where you live"], puhelin: ["Phone"], sahkoposti: ["Email", "We send meeting invitations by email."],
    tiedotekieli: ["Which language would you like for our messages? (optional)", , ["Finnish", "English", "Somali", "Arabic"]],
    yhteiso: ["Name and business ID of the organisation", "Fill this in only if an organisation applies as a supporting member. Then write the contact person’s name in the name fields."],
    ika: ["Are you 18 or older?", , yesNo.en], huoltaja: ["Name and phone number of your parent or guardian", "We ask your guardian for consent before we accept the membership."],
    tarkoitus: ["I accept the purpose of the association: supporting the integration of immigrants, preserving their own culture and language, and cooperation between cultures (rules, section 2)."],
    maksu: ["I understand that the membership fee is €10 a year and that I will get payment instructions when the board has approved my application."],
  },
  so: {
    toiminta: ["Hawshee ayaad ra’yi ka dhiibanaysaa?", "Waad dooran kartaa wax ka badan hal doorasho.", ["Xarunta kulanka", "Talo-bixinta", "Ciyaaraha carruurta iyo dhallinyarada", "Ciyaaraha dadka waaweyn", "Naadiyada gabdhaha", "Naadiga wiilasha", "Fiidyada dadka waaweyn ee da’da yar", "Xeryaha, safarrada iyo munaasabadaha", "Qaybinta cuntada", "Bogga internetka iyo wargelinta"]],
    arvio: ["Sidee bay ahayd waayo-aragnimadaadu?", , ["Aad u fiican", "Fiican", "Dhexdhexaad", "Xun", "Aad u xun"]],
    tervetullut: ["Ma dareentay in lagu soo dhaweeyay?", , ["Haa", "Qayb ahaan", "Maya"]],
    loysi: ["Xaggee ayaad hawlaheenna ka heshay?", , ["Saaxiib ama qoys", "Dugsiga", "Xarunta dhallinyarada", "Instagram", "Facebook", "Bogga internetka", "Google", "Boosteer ama warqad wargelin ah"]],
    viesti: ["Maxaa fiicnaa, maxaase aan hagaajin karnaa?", "Ha qorin magaca qof ama xog kale oo shakhsi ah."],
    vastaus: ["Ma rabtaa jawaab? Qor iimaylkaaga ama lambarka taleefankaaga (ikhtiyaari)", "Bannaan uga tag haddii aadan rabin in magacaaga la ogaado."],
    laji: ["Xubin noocee ah ayaad rabtaa in aad noqoto?", , ["Xubin rasmi ah", "Xubin taageere ah"], ["Qof. Waxaad shirarka ururka ku leedahay hal cod.", "Qof ama urur. Shirarka waad ka qayb geli kartaa waadna ka hadli kartaa, laakiin ma codayn kartid."]],
    etunimet: ["Magacyada hore"], sukunimi: ["Magaca dambe"], kotikunta: ["Degmada aad deggan tahay"], puhelin: ["Taleefan"], sahkoposti: ["Iimayl", "Casuumaadda shirarka waxaan ku soo dirnaa iimayl."],
    tiedotekieli: ["Luqaddee ayaad rabtaa in aan ogeysiisyada kuugu soo dirno? (ikhtiyaari)", , ["Af-Finnish", "Af-Ingiriisi", "Af-Soomaali", "Af-Carabi"]],
    yhteiso: ["Magaca hay’adda iyo lambarka aqoonsiga ganacsiga (Y-tunnus)", "Buuxi oo keliya haddii hay’ad codsanayso xubinnimada taageerada. Markaas meelaha magaca loogu talagalay ku qor magaca qofka lala xiriirayo."],
    ika: ["Ma buuxisay 18 sano?", , yesNo.so], huoltaja: ["Magaca iyo lambarka taleefanka waalidka ama mas’uulka", "Waalidka ama mas’uulka ayaan oggolaansho weydiinnaa ka hor inta aan xubinnimada la aqbalin."],
    tarkoitus: ["Waan aqbalayaa ujeeddada ururka: horumarinta la qabsiga bulshada ee soo galootiga, ilaalinta dhaqankooda iyo luqaddooda, iyo wada shaqaynta dhaqamada kala duwan (xeerarka ururka, qodobka 2)."],
    maksu: ["Waan fahamsanahay in khidmadda xubinnimadu tahay 10 € sannadkii, tilmaamaha lacag bixintana aan helayo marka guddiga maamulku codsigayga ansixiyo."],
  },
  ar: {
    toiminta: ["عن أي نشاط تريد إعطاء رأيك؟", "يمكنك اختيار أكثر من خيار.", ["مركز اللقاء", "الاستشارة", "رياضة الأطفال والشباب", "رياضة الكبار", "نوادي الفتيات", "نادي الأولاد", "أمسيات الشباب البالغين", "المخيمات والرحلات والفعاليات", "توزيع الطعام", "الموقع والتواصل"]],
    arvio: ["كيف كانت تجربتك؟", , ["جيدة جدًا", "جيدة", "لا جيدة ولا سيئة", "سيئة", "سيئة جدًا"]],
    tervetullut: ["هل شعرت بالترحيب؟", , ["نعم", "إلى حد ما", "لا"]],
    loysi: ["من أين عرفت بأنشطتنا؟", , ["الأصدقاء أو الأسرة", "المدرسة", "مركز الشباب", "إنستغرام", "فيسبوك", "الموقع", "Google", "ملصق أو نشرة"]],
    viesti: ["ما الذي كان جيدًا وما الذي يمكننا تحسينه؟", "لا تكتب اسم أي شخص أو معلومات شخصية أخرى."],
    vastaus: ["هل تريد ردًا؟ اكتب بريدك الإلكتروني أو رقم هاتفك (اختياري)", "اتركه فارغًا إذا أردت عدم ذكر هويتك."],
    laji: ["أي نوع من العضوية تريد؟", , ["عضوية عادية", "عضوية داعمة"], ["شخص. لديك صوت واحد في اجتماعات الجمعية.", "شخص أو مؤسسة. يمكنك حضور الاجتماعات والتحدث فيها، لكن لا يمكنك التصويت."]],
    etunimet: ["الأسماء الأولى"], sukunimi: ["اسم العائلة"], kotikunta: ["البلدية التي تسكن فيها"], puhelin: ["الهاتف"], sahkoposti: ["البريد الإلكتروني", "نرسل دعوات الاجتماعات بالبريد الإلكتروني."],
    tiedotekieli: ["بأي لغة تود تلقي رسائلنا الإخبارية؟ (اختياري)", , ["الفنلندية", "الإنجليزية", "الصومالية", "العربية"]],
    yhteiso: ["اسم المؤسسة ورقم التعريف التجاري (Y-tunnus)", "املأ هذا فقط إذا كانت مؤسسة تطلب عضوية داعمة، واكتب عندئذ اسم شخص الاتصال في خانات الاسم."],
    ika: ["هل بلغت 18 سنة؟", , yesNo.ar], huoltaja: ["اسم ولي الأمر ورقم هاتفه", "نطلب موافقة ولي الأمر قبل قبول العضوية."],
    tarkoitus: ["أقبل هدف الجمعية: دعم اندماج المهاجرين والحفاظ على ثقافتهم ولغتهم والتعاون بين الثقافات (النظام الأساسي، المادة 2)."],
    maksu: ["أفهم أن رسوم العضوية 10 € في السنة، وأنني سأتلقى تعليمات الدفع بعد موافقة مجلس الإدارة على طلبي."],
  },
};
export const translateFields = (lang, list) => (lang === "fi" ? list : list.map((f) => {
  const [label, hint, options, details] = fields[lang][f.name];
  return { ...f, label, hint, ...(f.options && { options: f.options.map((o, i) => ({ ...o, label: options[i], ...(o.detail && { detail: details[i] }) })) }) };
}));
