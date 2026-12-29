// Meistä-sivu. Visio ja missio ovat yhdistyksen vahvistetut tekstit; älä muuta niitä ilman hallituksen päätöstä.
import { href, texts } from "./lib/i18n";

const partners = ["Yhteinen pöytä", "Tusmo ry", "Moniheli ry", "FIMU ry", "Velmu ry", "Sahan-Seura ry", "Bass Camp Helsinki ry", "Myyrmäen Lobby"];
const Art = ({ name, alt, width, height, eager }) => (
  <img src={`/images/meista-${name}.webp`} srcSet={`/images/meista-${name}-800.webp 800w, /images/meista-${name}.webp ${width}w`} sizes={eager ? "(max-width: 820px) 100vw, 55vw" : "(max-width: 820px) 130px, 380px"} width={width} height={height} alt={alt} loading={eager ? "eager" : "lazy"} />
);

// Otsikoiden kuvakkeet: visio = silmä, missio = maalitaulu, arvot = sydän. Koristeita, joten ruudunlukija ohittaa ne.
const icons = {
  visio: <><path d="M4 24C9 14 16 9 24 9s15 5 20 15c-5 10-12 15-20 15S9 34 4 24Z" /><circle className="accent" cx="24" cy="24" r="6.5" /></>,
  missio: <><path d="M39 17.5A17.5 17.5 0 1 1 29.500 8" /><path d="M31.500 22.500A8 8 0 1 1 24.500 17.500" /><path className="accent" d="M23.500 25.500 40 9M34 6v8h8" /></>,
  arvot: <><path d="M24 41C13 33 5 26 5 17.500A9.500 9.500 0 0 1 24 14a9.500 9.500 0 0 1 19 3.500C43 26 35 33 24 41Z" /><path className="accent" d="M16 23.500l6 6 10-10.500" /></>,
};
const Title = ({ icon, children }) => <h2 className="about-title"><svg viewBox="0 0 48 48" aria-hidden="true">{icons[icon]}</svg>{children}</h2>;

export default function AboutPage({ lang = "fi" }) {
  const t = texts[lang].about, front = texts[lang].front;
  return (
    <div className="about">
      <section className="hero about-hero">
        <div className="hero-copy">
          <h1>{t.title}</h1>
          <Title icon="visio">{t.vision}</Title>
          <p>{t.visionText}</p>
        </div>
        <div className="hero-photo"><Art name="visio" eager width={2000} height={997} alt={t.alt[0]} /></div>
      </section>

      <div className="wrap about-core">
        <section>
          <Title icon="missio">{t.mission}</Title>
          <div>
            <div className="about-card">
              <Art name="missio" width={1448} height={1090} alt={t.alt[1]} />
              <div><p>{t.missionText}</p></div>
            </div>
          </div>
        </section>
        <section>
          <Title icon="arvot">{t.values}</Title>
          <div className="about-values">
            <div className="about-card">
              <Art name="yhteisolahtoisyys" width={1448} height={1090} alt={t.alt[2]} />
              <div><h3>{t.value1}</h3><p>{t.value1Text}</p></div>
            </div>
            <div className="about-card">
              <Art name="yhdenvertaisuus" width={1448} height={1090} alt={t.alt[3]} />
              <div><h3>{t.value2}</h3><p>{t.value2Text}</p></div>
            </div>
          </div>
        </section>
      </div>

      <section className="about-us">
        <div className="wrap about-us-grid">
          <div>
            <h2>{t.who}</h2>
            <p>{t.whoText}</p>
          </div>
          <div>
            <h2>{t.partners}</h2>
            <ul>{[t.city, ...partners].map((p) => <li key={p}><bdi>{p}</bdi></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="wrap about-join">
        <h2>{t.join}</h2>
        <div className="actions"><a className="button" href={href(lang, "/toiminta")}>{front.cards[0][2]}</a><a className="button secondary" href={href(lang, "/jaseneksi")}>{front.cards[2][2]}</a></div>
        <p className="about-note">{t.note}</p>
      </section>
    </div>
  );
}
