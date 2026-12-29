// Meistä-sivu. Visio ja missio ovat yhdistyksen vahvistetut tekstit; älä muuta niitä ilman hallituksen päätöstä.
const partners = ["Vantaan kaupunki", "Yhteinen pöytä", "Tusmo ry", "Moniheli ry", "FIMU ry", "Velmu ry", "Sahan-Seura ry", "Bass Camp Helsinki ry", "Myyrmäen Lobby"];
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

export default function AboutPage({ title }) {
  return (
    <div className="about">
      <section className="hero about-hero">
        <div className="hero-copy">
          <h1>{title}</h1>
          <Title icon="visio">Visio</Title>
          <p>Visiomme on hyvinvoivat perheet ja nuoret sekä yhteisöllinen Vantaa, jossa jokainen tuntee kuuluvansa yhteisöön ja tulee kohdatuksi yhdenvertaisesti.</p>
        </div>
        <div className="hero-photo"><Art name="visio" eager width={2000} height={997} alt="Paperikuvitus: eri-ikäiset ihmiset syövät yhdessä pitkän pöydän ääressä kerrostalopihalla." /></div>
      </section>

      <div className="wrap about-core">
        <section>
          <Title icon="missio">Missio</Title>
          <div>
            <div className="about-card">
              <Art name="missio" width={1448} height={1090} alt="Paperikuvitus: ihmiset kulkevat yhdessä sisään suuresta avoimesta ovesta." />
              <div><p>Missiomme on edistää yhteisöllisyyttä ja yhdenvertaisuutta, jossa jokaisella on mahdollisuus osallistua, vaikuttaa ja tulla hyväksytyksi omana itsenään.</p></div>
            </div>
          </div>
        </section>
        <section>
          <Title icon="arvot">Arvot</Title>
          <div className="about-values">
            <div className="about-card">
              <Art name="yhteisolahtoisyys" width={1448} height={1090} alt="Paperikuvitus: joukko ihmisiä tekee yhdessä suurta tilkkupeittoa." />
              <div><h3>Yhteisölähtöisyys</h3><p>Suunnittelemme toimintaa yhdessä asukkaiden, nuorten, perheiden ja kumppanien kanssa.</p></div>
            </div>
            <div className="about-card">
              <Art name="yhdenvertaisuus" width={1448} height={1090} alt="Paperikuvitus: ihmisiä istuu tuoleilla ympyrässä, ja yksi oranssi tuoli on vapaana." />
              <div><h3>Yhdenvertaisuus</h3><p>Toimintamme on maksutonta ja kaikille avointa. Mukaan on helppo tulla.</p></div>
            </div>
          </div>
        </section>
      </div>

      <section className="about-us">
        <div className="wrap about-us-grid">
          <div>
            <h2>Keitä olemme</h2>
            <p>Vantaa yhdessä ry on vuoden 2018 alussa perustettu poliittisesti ja uskonnollisesti sitoutumaton yhdistys. Edistämme kasvavan ja monikulttuuristuvan Vantaan asukkaiden hyvinvointia ja osallisuutta.</p>
          </div>
          <div>
            <h2>Yhteistyökumppanit</h2>
            <ul>{partners.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="wrap about-join">
        <h2>Sinun paikkasi on vapaana</h2>
        <div className="actions"><a className="button" href="/toiminta">Katso toiminta</a><a className="button secondary" href="/jaseneksi">Liity jäseneksi</a></div>
        <p className="about-note">Sivun kuvitukset on tehty tekoälyllä.</p>
      </section>
    </div>
  );
}
