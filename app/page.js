import { Header, Footer } from "./components";
import Photo from "./Photo";
import photos from "./photos.json";
import HomeAnnouncements from "./HomeAnnouncements";

const photo = (id) => photos.find((p) => p.id === id);
const sections = [
  { href: "/toiminta", image: "/images/osio-toiminta.webp", title: "Toiminta", text: "Kerhoja, liikuntaa ja kohtaamisia lapsille, nuorille ja aikuisille.", action: "Katso toiminta" },
  { href: "/neuvonta", image: "/images/osio-neuvonta.webp", title: "Neuvonta ja ohjaus", text: "Apua arjen asioihin suomeksi, englanniksi, somaliksi ja arabiaksi.", action: "Pyydä neuvontaa" },
  { href: "/jaseneksi", image: "/images/osio-jasenyys.webp", title: "Jäsenyys", text: "Tule mukaan päättämään, mitä teemme yhdessä.", action: "Liity jäseneksi" },
];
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
          <div className="hero-copy">
            <h1>Yhdessä olemme enemmän</h1>
            <p>Maksutonta toimintaa ja neuvontaa kaikille vantaalaisille.</p>
          </div>
          <div className="hero-photo"><Photo photo={photo("garden")} sizes="(max-width: 800px) 100vw, 55vw" eager /></div>
        </section>

        <section className="wrap sections" aria-label="Sivuston osiot">
          {sections.map(({ href, image, title, text, action }) => (
            <article className="section-card" key={href}>
              <img src={image} alt="" width="800" height="533" decoding="async" />
              <h2>{title}</h2>
              <p>{text}</p>
              <a className="button" href={href}>{action}</a>
            </article>
          ))}
        </section>

        <HomeAnnouncements />

        <section className="wrap feedback-line">
          <p><strong>Mitä mieltä olet toiminnastamme?</strong> Vastaaminen vie pari minuuttia.</p>
          <a className="button secondary" href="/palaute">Anna palautetta</a>
        </section>
      </main>
      <Footer />
    </>
  );
}
