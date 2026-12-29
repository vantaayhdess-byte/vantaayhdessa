import { Header, Footer, PageIntro } from "../components";
import ContactForm from "../ContactForm";
import { advice, adviceFields, languages } from "../lib/advice";

const sent = {
  fi: "Kiitos! Otamme sinuun yhteyttä ja sovimme ajan.",
  en: "Thank you! We will contact you and agree on a time.",
  so: "Mahadsanid! Waan kula soo xiriiri doonnaa si aan ballan u qabsanno.",
  ar: "شكرًا لك! سنتواصل معك ونتفق على موعد.",
};
export const path = (lang) => (lang === "fi" ? "/neuvonta" : `/neuvonta/${lang}`);
export const adviceMetadata = (lang) => ({
  title: `${advice[lang].title} | Vantaa yhdessä ry`,
  description: `${advice[lang].intro} ${advice[lang].when}`,
  alternates: { canonical: path(lang), languages: Object.fromEntries(languages.map((l) => [l, path(l)])) },
});

export default function AdvicePage({ lang }) {
  const t = advice[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  return (
    <>
      <Header />
      <main id="sisalto">
        <PageIntro title={t.title} lang={lang} dir={dir}>
          <p>{t.intro}</p>
          <nav className="lang-switch" aria-label="Kieli / Language" dir="ltr">
            {languages.map((l) => <a href={path(l)} lang={l} key={l} aria-current={l === lang ? "page" : undefined}>{advice[l].name}</a>)}
          </nav>
        </PageIntro>
        <div className="wrap section form-layout" lang={lang} dir={dir}>
          <div>
            <h2>{t.formTitle}</h2><p>{t.formIntro}</p>
            <ContactForm form="neuvonta" subject="Kotisivu: neuvontapyyntö" fields={adviceFields(lang)} submit={t.submit} sentText={sent[lang]} lang={lang} />
            <p className="after"><a href="/tietosuoja">{t.privacy}</a></p>
          </div>
          <aside>
            <dl className="facts">
              <div><dt>{t.whenTitle}</dt><dd>{t.when}</dd></div>
              <div><dt>{t.whereTitle}</dt><dd>{t.where}</dd></div>
              <div><dt>{t.langTitle}</dt><dd>{t.langs}</dd></div>
              <div><dt>{t.callTitle}</dt><dd dir="ltr"><a href="tel:+358465870831">046 587 0831</a><br /><a href="tel:+358468442177">046 844 2177</a></dd></div>
            </dl>
            <p className="emergency">{t.emergency}</p>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
