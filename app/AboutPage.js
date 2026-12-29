// Meistä-sivu. Visio ja missio ovat yhdistyksen vahvistetut tekstit; älä muuta niitä ilman hallituksen päätöstä.
const partners = ["Vantaan kaupunki", "Yhteinen pöytä", "Tusmo ry", "Moniheli ry", "FIMU ry", "Velmu ry", "Sahan-Seura ry", "Bass Camp Helsinki ry", "Myyrmäen Lobby"];
const Art = ({ name, alt, width, height, eager }) => (
  <img src={`/images/meista-${name}.webp`} srcSet={`/images/meista-${name}-800.webp 800w, /images/meista-${name}.webp ${width}w`} sizes={eager ? "100vw" : "(max-width: 820px) 100vw, 600px"} width={width} height={height} alt={alt} loading={eager ? "eager" : "lazy"} />
);

export default function AboutPage({ title }) {
  return (
    <div className="about">
      <section className="about-hero">
        <Art name="visio" eager width={2000} height={997} alt="Paperikuvitus: eri-ikäiset ihmiset syövät yhdessä pitkän pöydän ääressä kerrostalopihalla." />
        <div className="wrap"><div className="about-title"><h1>{title}</h1></div></div>
      </section>

      <section className="wrap about-vision">
        <h2>Visio</h2>
        <p>Visiomme on <strong>hyvinvoivat perheet ja nuoret sekä yhteisöllinen Vantaa</strong>, jossa jokainen tuntee kuuluvansa yhteisöön ja tulee kohdatuksi yhdenvertaisesti.</p>
      </section>

      <section className="about-mission">
        <Art name="missio" width={1448} height={1090} alt="Paperikuvitus: ihmiset kulkevat yhdessä sisään suuresta avoimesta ovesta." />
        <div>
          <h2>Missio</h2>
          <p>Missiomme on edistää yhteisöllisyyttä ja yhdenvertaisuutta, jossa jokaisella on mahdollisuus osallistua, vaikuttaa ja tulla hyväksytyksi omana itsenään.</p>
        </div>
      </section>

      <section className="wrap section">
        <h2>Arvot</h2>
        <div className="about-values">
          <div>
            <Art name="yhteisolahtoisyys" width={1448} height={1090} alt="Paperikuvitus: joukko ihmisiä tekee yhdessä suurta tilkkupeittoa." />
            <h3>Yhteisölähtöisyys</h3>
            <p>Suunnittelemme toimintaa yhdessä asukkaiden, nuorten, perheiden ja kumppanien kanssa.</p>
          </div>
          <div>
            <Art name="yhdenvertaisuus" width={1448} height={1090} alt="Paperikuvitus: ihmisiä istuu tuoleilla ympyrässä, ja yksi oranssi tuoli on vapaana." />
            <h3>Yhdenvertaisuus</h3>
            <p>Toimintamme on maksutonta ja kaikille avointa. Mukaan on helppo tulla.</p>
          </div>
        </div>
      </section>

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
