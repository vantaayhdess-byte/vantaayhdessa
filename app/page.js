import { Header, Footer } from "./components";
import Photo from "./Photo";
import photos from "./photos.json";
import HomeAnnouncements from "./HomeAnnouncements";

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
              <p>Vantaa yhdessä ry on kaikille avoin yhdistys. Toimintamme on maksutonta.</p>
            </div>
            <div className="hero-photo"><Photo photo={photo("garden")} sizes="(max-width: 900px) 100vw, 620px" eager /></div>
          </div>
        </section>

        <section className="advice-band" aria-labelledby="osiot">
          <div className="wrap">
            <h2 id="osiot">Mitä etsit?</h2>
            <div className="hands">
              <a className="hand hand-1" href="/toiminta"><strong>Toiminta</strong><span>Kerhot, liikunta ja kohtaamiskeskus lapsille, nuorille ja aikuisille.</span><b>Katso toiminta</b></a>
              <a className="hand hand-2" href="/neuvonta"><strong>Neuvonta</strong><span>Apua arjen asioihin omalla kielelläsi.</span><span className="tongues"><i lang="fi">Suomi</i><i lang="en">English</i><i lang="so">Soomaali</i><i lang="ar">العربية</i></span><b>Pyydä neuvontaa</b></a>
              <a className="hand hand-3" href="/jaseneksi"><strong>Jäsenyys</strong><span>Liity jäseneksi ja vaikuta yhdistyksen toimintaan.</span><b>Täytä jäsenhakemus</b></a>
              <a className="hand hand-4" href="/palaute"><strong>Palaute</strong><span>Kerro, mikä toimii ja mitä voisimme parantaa.</span><b>Anna palautetta</b></a>
            </div>
          </div>
        </section>

        <HomeAnnouncements />
      </main>
      <Footer />
    </>
  );
}
