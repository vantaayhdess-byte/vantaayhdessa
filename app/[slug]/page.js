import { notFound } from "next/navigation";
import { Header, Footer, PageIntro } from "../components";
import Week from "../Week";
import { sports } from "../schedule";
const pages = {
  "tietoa-meista": {
    title: "Vantaa kuuluu meille kaikille.",
    intro:
      "Hyvinvoivat perheet ja yhteisöllinen Vantaa — sitä varten olemme olemassa.",
    sections: [
      [
        "Tietoa meistä",
        "Vantaa yhdessä ry on vuoden 2018 alussa perustettu poliittisesti ja uskonnollisesti sitoutumaton yhdistys. Vantaan kaupunki on Suomen monikulttuurisin kunta ja haluamme järjestönä omalta osaltamme edistää kasvavan ja monikulttuuristuvan kaupungin kuntalaisten hyvinvointia ja osallisuutta. ",
      ],
      [        "Missio",
        "Missiomme on edistää yhteisöllisyyttä ja yhdenvertaisuutta, jossa jokaisella on mahdollisuus osallistua, vaikuttaa ja tulla hyväksytyksi omana itsenään.",
      ],
      [        "Arvot",
        "Yhteisölähtöisyys ja yhdenvertaisuus ohjaavat kaikkea toimintaamme.",
      ],
      [
        "Visio",
        "Visiomme on hyvinvoivat perheet ja nuoret sekä yhteisöllinen Vantaa, jossa jokainen tuntee kuuluvansa yhteisöön ja tulee kohdatuksi yhdenvertaisesti.",
      ],
    ],
  },
  toiminta: {
    title: "Löydä oma tapasi osallistua.",
    intro:
      "Kohtaamisia, liikuntaa ja tukea arkeen. Toimintamme on tarkoitettu eri-ikäisille vantaalaisille.",
    sections: [
      [
        "Toimintakeskus",
        "Toimintakeskus sijaitsee Länsi-Vantaalla Myyräncolon kulttuuritalon toisessa kerroksessa. Se on kaikenikäisille avoin kohtaamispaikka, jonka tavoitteena on edistää vieraskielisten kuntalaisten hyvinvointia ja osallisuutta. Toimintakeskus tarjoaa monipuolista ja helposti lähestyttävää toimintaa. Se on paikka, jossa voi viettää vapaa-aikaa, tavata uusia ihmisiä ja osallistua yhteiseen tekemiseen. Keskuksessa järjestetään tapahtumia ja työpajoja. Lisäksi tarjolla on monikielistä ohjausta ja neuvontaa maahanmuuttajille. Toiminnan tavoitteena on vahvistaa yhteisöllisyyttä, lisätä ihmisten välistä vuorovaikutusta ja edistää hyvää yhteiseloa.",
      ],
      [
        "Jalkautuva nuorisotyö ja kerhotoiminta",
        "Nuorisotyöllä ja kerhotoiminnalla ehkäistään syrjäytymistä ja häiriökäyttäytymistä, vahvistetaan lasten ja nuorten osallisuutta ja tarjotaan turvallista, mielekästä tekemistä sekä mahdollisuuksia kasvaa osana yhteisöä.",
      ],
      [
        "Matalan kynnyksen harrastustoiminta",
        "Harrastusten korkeat kustannukset voivat estää monia maahanmuuttajaperheitä tarjoamasta lapsilleen mahdollisuutta harrastaa. Yhdistyksemme tarjoaa maksutonta ja matalan kynnyksen harrastustoimintaa lapsille, nuorille ja aikuisille. Järjestämme viikoittain lasten ja nuorten liikuntaryhmiä sekä aikuisten palloilukerhoja.",
      ],
    ],
  },
  toimintakalenteri: {
    title: "Yhteistä tekemistä viikkoon.",
    intro:
      "Toimintakalenteristamme löydät ajantasaiset tiedot toiminnastamme ja aikatauluistamme. Facebook- ja Instagram-sivuillamme jaamme uutisia, tiedotteita sekä kuvia ja videoita yhteisestä tekemisestämme.",
    sections: [
      ["Aikuisten liikuntaryhmät", "Miesten palloilukerho lauantaisin ja sunnuntaisin Myyrmäessä klo 20–22. Lisätiedot ja ilmoittautuminen: 046 844 2177."],
      ["Yhteistyökumppanit", "Vantaan kaupunki, Yhteinen pöytä, Tusmo ry, Moniheli ry, FIMU ry, Velmu ry, Sahan-Seura ry, Bass Camp Helsinki ry ja Myyrmäen Lobby."],
    ],
  },
  yhteystiedot: {
    title: "Tervetuloa juttelemaan.",
    intro:
      "Haluatko mukaan toimintaan, tarvitsetko neuvontaa tai onko sinulla yhteistyöidea? Ota meihin yhteyttä.",
    sections: [
      [
        "Vieraile toimistollamme",
        "Jönsaksentie 6 A 11, 01600 Vantaa. Myyräncolo – Myyrinpuhos, Myyrmäki. Sovi vierailusta etukäteen.",
      ],
      ["Soita meille", "046 587 0831\n046 844 2177"],
      ["Kirjoita meille", "info@vantaayhdessary.fi"],
    ],
  },
};
export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}
const labels = { "tietoa-meista": "Tietoa meistä", toiminta: "Toiminta", toimintakalenteri: "Toimintakalenteri 2027", yhteystiedot: "Yhteystiedot" };
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = pages[slug];
  return p ? { title: `${labels[slug]} | Vantaa yhdessä ry`, description: p.intro, alternates: { canonical: `/${slug}` } } : {};
}
export default async function Page({ params }) {
  const { slug } = await params;
  const p = pages[slug];
  if (!p) notFound();
  return (
    <>
      <Header />
      <main id="sisalto">
        <PageIntro title={p.title}><p>{p.intro}</p></PageIntro>
        {slug === "toimintakalenteri" && (
          <div className="wrap section">
            <h2>Viikko-ohjelma</h2>
            <Week />
            <h2 className="spaced" id="liikunta">Lasten ja nuorten liikunta</h2>
            <p>Vuorot ovat maksuttomia ja avoimia lapsille ja nuorille.</p>
            <table className="sports">
              <thead><tr><th scope="col">Alue</th><th scope="col">Koulu</th><th scope="col">Ajat</th></tr></thead>
              <tbody>{sports.map((s) => <tr key={s.school}><th scope="row">{s.area}</th><td>{s.school}</td><td>{s.times.map((t) => <span key={t}>{t}</span>)}</td></tr>)}</tbody>
            </table>
          </div>
        )}
        <div className="wrap section prose">
          {p.sections.map(([title, text]) => (
            <section key={title}><h2>{title}</h2><p>{text}</p></section>
          ))}
          <div className="actions">
            <a className="button" href="/neuvonta">Pyydä neuvontaa</a>
            <a className="button secondary" href="tel:+358465870831">Soita 046 587 0831</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
