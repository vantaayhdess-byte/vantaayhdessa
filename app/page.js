import { Header, Footer } from "./components";
import Photo from "./Photo";
import photos from "./photos.json";
import HomeAnnouncements from "./HomeAnnouncements";
import { advice, languages } from "./lib/advice";
import Week from "./Week";

const photo = (id) => photos.find((p) => p.id === id);
const organization = {
  "@context": "https://schema.org", "@type": "NGO", name: "Vantaa yhdessä ry", url: "https://www.vantaayhdessary.fi", foundingDate: "2018", taxID: "2917615-7",
  logo: "https://www.vantaayhdessary.fi/images/vantaa-yhdessa-virallinen-logo.jpeg", email: "info@vantaayhdessary.fi", telephone: "+358465870831",
  address: { "@type": "PostalAddress", streetAddress: "Jönsaksentie 6 A", postalCode: "01600", addressLocality: "Vantaa", addressCountry: "FI" },
  knowsLanguage: ["fi", "en", "so", "ar"], sameAs: ["https://www.instagram.com/vantaayhdessary/", "https://www.facebook.com/Vantaayhdessa"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="sisalto">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1>Yhdessä olemme enemmän.</h1>
              <p>Maksutonta toimintaa, liikuntaa ja neuvontaa kaikille vantaalaisille. Tule mukaan sellaisena kuin olet.</p>
              <div className="actions">
                <a className="button light" href="/toimintakalenteri">Katso viikon ohjelma</a>
                <a className="button outline" href="/neuvonta">Pyydä neuvontaa</a>
              </div>
            </div>
            <div className="hero-photo"><Photo photo={photo("garden")} sizes="(max-width: 900px) 100vw, 620px" eager /></div>
          </div>
        </section>

        <section className="advice-band" aria-labelledby="neuvonta-otsikko">
          <div className="wrap">
            <h2 id="neuvonta-otsikko" className="sr-only">Neuvontaa neljällä kielellä</h2>
            <div className="hands">
              {languages.map((lang) => {
                const t = advice[lang];
                return (
                  <a className={`hand hand-${lang}`} href={lang === "fi" ? "/neuvonta" : `/neuvonta/${lang}`} lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} key={lang}>
                    <strong>{t.question}</strong><span>{t.short}</span><b>{t.link}</b>
                  </a>
                );
              })}
              <p className="hands-centre"><strong>ti 10–14</strong>muina päivinä ajanvarauksella</p>
            </div>
          </div>
        </section>

        <section className="section wrap" aria-labelledby="viikko-otsikko">
          <div className="section-head"><h2 id="viikko-otsikko">Viikko-ohjelma</h2><p>Kaikki toimintamme on maksutonta ja kaikille avointa.</p></div>
          <Week />
          <p className="after"><a className="text-link" href="/toimintakalenteri">Koko kalenteri ja liikuntavuorot</a></p>
        </section>

        <HomeAnnouncements />

        <section className="section wrap about">
          <div className="about-photo"><Photo photo={photo("meeting-02")} sizes="(max-width: 900px) 92vw, 560px" /></div>
          <div>
            <h2>Monia taustoja, yksi yhteinen Vantaa</h2>
            <p>Vuonna 2018 perustettu Vantaa yhdessä ry edistää maahanmuuttajien osallisuutta ja hyvinvointia sekä kulttuurien välistä yhteistyötä. Tuemme erityisesti lapsiperheitä ja nuoria.</p>
            <p>Yhteisölähtöisyys ja yhdenvertaisuus ohjaavat kaikkea toimintaamme.</p>
            <a className="text-link" href="/tietoa-meista">Tutustu yhdistykseen</a>
          </div>
        </section>

        <section className="join">
          <div className="wrap join-grid">
            <div className="join-member"><h2>Liity jäseneksi</h2><p>Jäsenenä voit vaikuttaa siihen, mitä teemme. Jäsenmaksu on 10 € vuodessa.</p><a className="button light" href="/jaseneksi">Täytä jäsenhakemus</a></div>
            <div className="join-feedback"><h2>Mitä mieltä olet?</h2><p>Kerro, mikä toimii ja mitä voisimme tehdä paremmin. Vastaaminen vie pari minuuttia.</p><a className="button" href="/palaute">Anna palautetta</a></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
