const links = [
  ["/toiminta", "Toiminta"],
  ["/toimintakalenteri", "Kalenteri"],
  ["/neuvonta", "Neuvonta"],
  ["/#ajankohtaista", "Ajankohtaista"],
  ["/tietoa-meista", "Meistä"],
  ["/kuvagalleria", "Kuvat"],
  ["/jaseneksi", "Liity jäseneksi"],
  ["/yhteystiedot", "Yhteystiedot"],
];
const Links = () => links.map(([href, label]) => <a href={href} key={href}>{label}</a>);

// Virallinen logo aina kokonaisena, valkoisella pohjalla ja vähintään 180 px leveänä (brändiohje 1.0).
export function Logo({ className = "" }) {
  return (
    <a className={`logo-panel ${className}`} href="/">
      <img src="/images/vantaa-yhdessa-virallinen-logo.jpeg" width="1254" height="1254" alt="Vantaa yhdessä ry, yhteisöllisyyttä edistämässä. Etusivulle" />
    </a>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <a className="skip" href="#sisalto">Siirry sisältöön</a>
      <div className="wrap header-row">
        <Logo />
        <nav className="desktop-nav" aria-label="Päävalikko"><Links /></nav>
        <details className="mobile-menu">
          <summary>Valikko</summary>
          <nav aria-label="Mobiilivalikko"><a href="/">Etusivu</a><Links /><a href="/palaute">Anna palautetta</a></nav>
        </details>
      </div>
    </header>
  );
}

export function PageIntro({ title, children, lang, dir }) {
  return (
    <section className="page-intro" lang={lang} dir={dir}>
      <div className="wrap"><div className="intro-text"><h1>{title}</h1>{children}</div></div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <Logo className="footer-logo" />
        <div>
          <h2>Tule käymään</h2>
          <p>Toimintakeskus, Myyräncolo 2. krs<br />Jönsaksentie 6 A, 01600 Vantaa</p>
          <p>Kohtaamiskeskus ke–su klo 17–21<br />Neuvonta ti klo 10–14</p>
        </div>
        <div>
          <h2>Ota yhteyttä</h2>
          <p><a href="tel:+358465870831">046 587 0831</a><br /><a href="tel:+358468442177">046 844 2177</a><br /><a href="mailto:info@vantaayhdessary.fi">info@vantaayhdessary.fi</a></p>
        </div>
        <div>
          <h2>Osallistu</h2>
          <p><a href="/neuvonta">Pyydä neuvontaa</a><br /><a href="/jaseneksi">Liity jäseneksi</a><br /><a href="/palaute">Anna palautetta</a><br /><a href="https://www.instagram.com/vantaayhdessary/" target="_blank" rel="noreferrer">Instagram</a><br /><a href="https://www.facebook.com/Vantaayhdessa" target="_blank" rel="noreferrer">Facebook</a></p>
        </div>
      </div>
      <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Vantaa yhdessä ry, Y-tunnus 2917615-7</span><a href="/tietosuoja">Tietosuojaseloste</a></div>
    </footer>
  );
}
