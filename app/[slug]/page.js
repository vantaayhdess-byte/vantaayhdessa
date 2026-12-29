import { notFound } from "next/navigation";
import { Header, Footer, PageIntro, ActivityNav } from "../components";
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
      ["Yhteistyökumppanit", "Vantaan kaupunki, Yhteinen pöytä, Tusmo ry, Moniheli ry, FIMU ry, Velmu ry, Sahan-Seura ry, Bass Camp Helsinki ry ja Myyrmäen Lobby."],
    ],
  },
  toiminta: {
    title: "Löydä oma tapasi osallistua.",
    intro:
      "Kerhoja, liikuntaa ja yhteistä tekemistä eri-ikäisille vantaalaisille. Kaikki toimintamme on maksutonta.",
    sections: [
      [
        "Toimintakeskus",
        "Toimintakeskus sijaitsee Länsi-Vantaalla Myyräncolon kulttuuritalon toisessa kerroksessa. Se on kaikenikäisille avoin kohtaamispaikka, jonka tavoitteena on edistää vieraskielisten kuntalaisten hyvinvointia ja osallisuutta. Toimintakeskus tarjoaa monipuolista ja helposti lähestyttävää toimintaa. Se on paikka, jossa voi viettää vapaa-aikaa, tavata uusia ihmisiä ja osallistua yhteiseen tekemiseen. Keskuksessa järjestetään tapahtumia ja työpajoja. Toiminnan tavoitteena on vahvistaa yhteisöllisyyttä, lisätä ihmisten välistä vuorovaikutusta ja edistää hyvää yhteiseloa.",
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
    title: "Viikko-ohjelma",
    intro: "Kerhot, kohtaamiskeskus ja muu viikoittainen toiminta. Muutoksista kerromme Instagramissa ja Facebookissa.",
    sections: [],
  },
  liikuntavuorot: {
    title: "Liikuntavuorot",
    intro: "Lasten ja nuorten vuorot ovat avoimia ja maksuttomia. Tule mukaan!",
    sections: [],
  },
  yhteystiedot: {
    title: "Tervetuloa juttelemaan.",
    intro:
      "Soita, kirjoita tai tule käymään toimintakeskuksessa.",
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
const activity = ["toiminta", "toimintakalenteri", "liikuntavuorot"];
const labels = { "tietoa-meista": "Tietoa meistä", toiminta: "Toiminta", toimintakalenteri: "Viikko-ohjelma 2027", liikuntavuorot: "Liikuntavuorot 2027", yhteystiedot: "Yhteystiedot" };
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
        <PageIntro title={p.title}><p>{p.intro}</p>{activity.includes(slug) && <ActivityNav current={`/${slug}`} />}</PageIntro>
        {slug === "toimintakalenteri" && <div className="wrap section"><h2 className="sr-only">Viikon tapahtumat päivittäin</h2><Week /></div>}
        {slug === "liikuntavuorot" && (
          <div className="wrap section">
            <h2>Lapset ja nuoret</h2>
            <table className="sports">
              <thead><tr><th scope="col">Alue</th><th scope="col">Koulu</th><th scope="col">Ajat</th></tr></thead>
              <tbody>{sports.map((s) => <tr key={s.school}><th scope="row">{s.area}</th><td>{s.school}</td><td>{s.times.map((t) => <span key={t}>{t}</span>)}</td></tr>)}</tbody>
            </table>
            <h2 className="spaced">Aikuiset</h2>
            <p>Miesten palloilukerho lauantaisin ja sunnuntaisin Myyrmäessä klo 20–22.<br />Lisätiedot ja ilmoittautuminen: <a href="tel:+358468442177">046 844 2177</a></p>
          </div>
        )}
        {p.sections.length > 0 && (
          <div className="wrap section prose">
            {p.sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
            {slug === "toiminta" && <div className="actions"><a className="button" href="/toimintakalenteri">Katso viikko-ohjelma</a><a className="button secondary" href="/liikuntavuorot">Katso liikuntavuorot</a></div>}
            {slug === "yhteystiedot" && <div className="actions"><a className="button" href="tel:+358465870831">Soita 046 587 0831</a><a className="button secondary" href="mailto:info@vantaayhdessary.fi">Lähetä sähköpostia</a></div>}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
