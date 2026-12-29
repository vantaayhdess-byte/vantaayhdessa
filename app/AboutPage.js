// Meistä-sivu. Visio ja missio ovat yhdistyksen vahvistetut tekstit; älä muuta niitä ilman hallituksen päätöstä.
import { PageIntro } from "./components";
import { href, texts } from "./lib/i18n";

// Otsikoiden kuvakkeet: visio = silmä, missio = maalitaulu, arvot = sydän. Koristeita, joten ruudunlukija ohittaa ne.
const icons = {
  visio: <><path d="M4 24C9 14 16 9 24 9s15 5 20 15c-5 10-12 15-20 15S9 34 4 24Z" /><circle className="accent" cx="24" cy="24" r="6.5" /></>,
  missio: <><path d="M39 17.5A17.5 17.5 0 1 1 29.500 8" /><path d="M31.500 22.500A8 8 0 1 1 24.500 17.500" /><path className="accent" d="M23.500 25.500 40 9M34 6v8h8" /></>,
  arvot: <><path d="M24 41C13 33 5 26 5 17.500A9.500 9.500 0 0 1 24 14a9.500 9.500 0 0 1 19 3.500C43 26 35 33 24 41Z" /><path className="accent" d="M16 23.500l6 6 10-10.500" /></>,
};
const Title = ({ icon, children }) => <h2 className="about-title"><svg viewBox="0 0 48 48" aria-hidden="true">{icons[icon]}</svg>{children}</h2>;

const Card = ({ image, alt, icon, title, children }) => (
  <section className="about-card">
    <img src={`/images/meista-${image}.webp`} width="1200" height="800" alt={alt} decoding="async" />
    <Title icon={icon}>{title}</Title>
    <div>{children}</div>
  </section>
);

export default function AboutPage({ lang = "fi" }) {
  const t = texts[lang].about, front = texts[lang].front;
  return (
    <>
      <PageIntro title={t.title}><p>{t.whoText}</p></PageIntro>
      <div className="about">
        <div className="wrap about-core">
          <Card image="visio-kortti" alt={t.alt[0]} icon="visio" title={t.vision}><p>{t.visionText}</p></Card>
          <Card image="missio-kortti" alt={t.alt[1]} icon="missio" title={t.mission}><p>{t.missionText}</p></Card>
          <Card image="arvot" alt={t.alt[2]} icon="arvot" title={t.values}>
            <h3>{t.value1}</h3><p>{t.value1Text}</p>
            <h3>{t.value2}</h3><p>{t.value2Text}</p>
          </Card>
        </div>
        <section className="about-join">
          <div className="wrap">
            <img src="/images/meista-yhdenvertaisuus-800.webp" width="800" height="602" alt={t.alt[3]} loading="lazy" decoding="async" />
            <div>
              <h2>{t.join}</h2>
              <div className="actions"><a className="button" href={href(lang, "/toiminta")}>{front.cards[0][2]}</a><a className="button secondary" href={href(lang, "/jaseneksi")}>{front.cards[2][2]}</a></div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
