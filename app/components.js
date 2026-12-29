import { dirOf, href, languages, names, texts } from "./lib/i18n";

// Päävalikko: yksi linkki per osio. Osion omat alasivut ovat ActivityNav-valikossa.
const links = ["/toiminta", "/neuvonta", "/jaseneksi", "/palaute", "/ajankohtaista", "/tietoa-meista", "/yhteystiedot"];
const Links = ({ lang }) => links.map((path) => <a href={href(lang, path)} key={path}>{texts[lang].nav[path]}</a>);

const activityPages = ["/toiminta", "/toimintakalenteri", "/liikuntavuorot", "/kuvagalleria"];
export function ActivityNav({ lang = "fi", current }) {
  return (
    <nav className="lang-switch" aria-label={texts[lang].nav["/toiminta"]}>
      {activityPages.map((path, i) => <a href={href(lang, path)} key={path} aria-current={path === current ? "page" : undefined}>{texts[lang].activityNav[i]}</a>)}
    </nav>
  );
}

// Kielivalikko joka sivun ylälaidassa. Linkki vie saman sivun toiseen kieliversioon.
function LanguageMenu({ lang, path }) {
  return (
    <nav className="languages" aria-label="Kieli, Language, Luqad, اللغة" dir="ltr">
      <div className="wrap">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 2.600 4 5.600 4 9s-1 6.400-4 9c-3-2.600-4-5.600-4-9s1-6.400 4-9Z" /></svg>
        {languages.map((l) => <a href={href(l, path)} lang={l} hrefLang={l} dir={dirOf(l)} key={l} aria-current={l === lang ? "true" : undefined}>{names[l]}</a>)}
      </div>
    </nav>
  );
}

// Virallinen logo aina kokonaisena ja valkoisella pohjalla. Koko on yhdistyksen toiveesta pienempi kuin brändiohjeen suositus (180 px).
export function Logo({ lang = "fi", className = "" }) {
  return (
    <a className={`logo ${className}`} href={href(lang, "/")}>
      <img src="/images/vantaa-yhdessa-virallinen-logo.jpeg" width="1254" height="1254" alt={texts[lang].logoAlt} />
    </a>
  );
}

export function Header({ lang = "fi", path = "/" }) {
  const t = texts[lang];
  return (
    <header className="site-header">
      <a className="skip" href="#sisalto">{t.skip}</a>
      <LanguageMenu lang={lang} path={path} />
      <div className="wrap header-row">
        <Logo lang={lang} />
        <nav className="desktop-nav" aria-label={t.mainMenu}><Links lang={lang} /></nav>
        <details className="mobile-menu">
          <summary>{t.menu}</summary>
          <nav aria-label={t.mainMenu}><a href={href(lang, "/")}>{t.home}</a><Links lang={lang} /></nav>
        </details>
      </div>
    </header>
  );
}

export function PageIntro({ title, children }) {
  return (
    <section className="page-intro">
      <div className="wrap"><div className="intro-text"><h1>{title}</h1>{children}</div></div>
    </section>
  );
}

export function Footer({ lang = "fi" }) {
  const t = texts[lang].footer;
  return (
    <footer>
      <div className="wrap footer-grid">
        <Logo lang={lang} className="footer-logo" />
        <div>
          <h2>{t.visit}</h2>
          <p>{t.place}<br /><bdi>Jönsaksentie 6 A, 01600 Vantaa</bdi><br />{t.open}</p>
        </div>
        <div>
          <h2>{t.contact}</h2>
          <p><a href="tel:+358465870831">046 587 0831</a><br /><a href="tel:+358468442177">046 844 2177</a><br /><a href="mailto:info@vantaayhdessary.fi">info@vantaayhdessary.fi</a></p>
        </div>
        <div>
          <h2>{t.follow}</h2>
          <p><a href="https://www.instagram.com/vantaayhdessary/" target="_blank" rel="noreferrer">Instagram</a><br /><a href="https://www.facebook.com/Vantaayhdessa" target="_blank" rel="noreferrer">Facebook</a></p>
        </div>
      </div>
      <div className="wrap footer-bottom"><bdi>© {new Date().getFullYear()} Vantaa yhdessä ry, Y-tunnus 2917615-7</bdi><a href={href(lang, "/tietosuoja")}>{t.privacy}</a></div>
    </footer>
  );
}
