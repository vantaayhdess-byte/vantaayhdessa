// Kaikkien sivujen rakenne. Sama näkymä toimii jokaisella kielellä: suomi osoitteessa /sivu, muut osoitteissa /en/sivu, /so/sivu ja /ar/sivu.
import { Header, Footer, PageIntro, ActivityNav } from "./components";
import Photo from "./Photo";
import photos from "./photos.json";
import videos from "./videos.json";
import Gallery from "./Gallery";
import Week from "./Week";
import AboutPage from "./AboutPage";
import ContactForm from "./ContactForm";
import HomeAnnouncements from "./HomeAnnouncements";
import { sports } from "./schedule";
import { publications } from "./publications";
import { advice, adviceFields } from "./lib/advice";
import { feedbackFields, membershipFields } from "./lib/forms";
import { dirOf, href, pageMeta, privacy, texts } from "./lib/i18n";
import { post, slot, tr, translateFields } from "./lib/translations";

export function Frame({ lang, path, children }) {
  return (
    <div lang={lang} dir={dirOf(lang)}>
      <Header lang={lang} path={path} />
      <main id="sisalto">{children}</main>
      <Footer lang={lang} />
    </div>
  );
}
const Privacy = ({ lang }) => <a href={href(lang, "/tietosuoja")}>{texts[lang].readPrivacy}</a>;
const Phone = () => <a href="tel:+358468442177">046 844 2177</a>;

const organization = {
  "@context": "https://schema.org", "@type": "NGO", name: "Vantaa yhdessä ry", url: "https://www.vantaayhdessary.fi", foundingDate: "2018", taxID: "2917615-7",
  logo: "https://www.vantaayhdessary.fi/images/vantaa-yhdessa-virallinen-logo.jpeg", email: "info@vantaayhdessary.fi", telephone: "+358468442177",
  address: { "@type": "PostalAddress", streetAddress: "Jönsaksentie 6 A", postalCode: "01600", addressLocality: "Vantaa", addressCountry: "FI" },
  knowsLanguage: ["fi", "en", "so", "ar"], sameAs: ["https://www.instagram.com/vantaayhdessary/", "https://www.facebook.com/Vantaayhdessa"],
};
const cardPages = [["/toiminta", "/images/osio-toiminta.webp"], ["/neuvonta", "/images/osio-neuvonta.webp"], ["/jaseneksi", "/images/osio-jasenyys.webp"]];

function Front({ lang }) {
  const t = texts[lang].front;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <section className="hero">
        <div className="hero-copy"><h1>{t.title}</h1><p>{t.intro}</p></div>
        <div className="hero-photo"><Photo photo={translatePhoto(lang, photos.find((p) => p.id === "garden"))} sizes="(max-width: 800px) 100vw, 55vw" eager /></div>
      </section>
      <section className="wrap sections" aria-label={t.sections}>
        {cardPages.map(([path, image], i) => (
          <article className="section-card" key={path}>
            <img src={image} alt="" width="800" height="533" decoding="async" />
            <h2>{t.cards[i][0]}</h2>
            <p>{t.cards[i][1]}</p>
            <a className="button" href={href(lang, path)}>{t.cards[i][2]}</a>
          </article>
        ))}
      </section>
      <HomeAnnouncements lang={lang} />
      <section className="wrap feedback-line">
        <p><strong>{t.ask}</strong> {t.askTime}</p>
        <a className="button secondary" href={href(lang, "/palaute")}>{t.askButton}</a>
      </section>
    </>
  );
}

const activityImages = ["keskus", "nuorisotyo", "harrastukset", "leirit"];
function Activities({ lang }) {
  const t = texts[lang].activities;
  return (
    <>
      <PageIntro title={t.title}><p>{t.intro}</p><ActivityNav lang={lang} current="/toiminta" /></PageIntro>
      <div className="wrap section prose activity-list">
        {t.sections.map(([title, text], i) => (
          <section key={title}>
            <h2>{title}</h2>
            <img src={`/images/toiminta-${activityImages[i]}.webp`} width="800" height="602" alt="" loading={i ? "lazy" : "eager"} decoding="async" />
            <p>{text}</p>
          </section>
        ))}
        <div className="actions"><a className="button" href={href(lang, "/toimintakalenteri")}>{t.seeWeek}</a><a className="button secondary" href={href(lang, "/liikuntavuorot")}>{t.seeSports}</a></div>
      </div>
    </>
  );
}

function WeekPage({ lang }) {
  const t = texts[lang].week;
  return (
    <>
      <PageIntro title={t.title}><p>{t.intro}</p><ActivityNav lang={lang} current="/toimintakalenteri" /></PageIntro>
      <div className="wrap section"><h2 className="sr-only">{t.list}</h2><Week lang={lang} /></div>
    </>
  );
}

function Sports({ lang }) {
  const t = texts[lang].sports;
  return (
    <>
      <PageIntro title={t.title}><p>{t.intro}</p><ActivityNav lang={lang} current="/liikuntavuorot" /></PageIntro>
      <div className="wrap section">
        <h2>{t.young}</h2>
        <table className="sports">
          <thead><tr><th scope="col">{t.area}</th><th scope="col">{t.school}</th><th scope="col">{t.times}</th></tr></thead>
          <tbody>{sports.map((s) => <tr key={s.school}><th scope="row">{s.area}</th><td>{s.school}</td><td>{s.times.map((x) => <span key={x}>{slot(lang, x)}</span>)}</td></tr>)}</tbody>
        </table>
        <h2 className="spaced">{t.adults}</h2>
        <p>{t.adultText}<br />{t.more} <a href="tel:+358468442177">046 844 2177</a></p>
      </div>
    </>
  );
}

function Contact({ lang }) {
  const t = texts[lang].contact;
  return (
    <>
      <PageIntro title={t.title}><p>{t.intro}</p></PageIntro>
      <div className="wrap section prose">
        <section><h2>{t.visit}</h2><p>{t.visitText}</p></section>
        <section><h2>{t.call}</h2><p><Phone /></p></section>
        <section><h2>{t.write}</h2><p><a href="mailto:info@vantaayhdessary.fi">info@vantaayhdessary.fi</a></p></section>
        <div className="actions"><a className="button" href="tel:+358468442177">{t.callButton}</a><a className="button secondary" href="mailto:info@vantaayhdessary.fi">{t.writeButton}</a></div>
      </div>
    </>
  );
}

function News({ lang }) {
  const t = texts[lang].news;
  return (
    <>
      <PageIntro title={t.title}><p>{t.intro}</p></PageIntro>
      <div className="wrap section post-list">
        {publications.map((p) => post(lang, p)).map((p) => (
          <article id={`j${p.id}`} key={p.id}>
            <a className="poster" href={p.image} target="_blank" rel="noreferrer" aria-label={`${t.poster}: ${p.title}`}><img src={p.image} alt={p.alt || ""} loading={p.id === "18130323493930057" ? "eager" : "lazy"} decoding="async" /></a>
            <div><time dateTime={p.date}>{p.label}</time><div lang={p.untranslated ? "fi" : undefined} dir={p.untranslated ? "ltr" : undefined}><h2>{p.title}</h2><p style={p.video || p.id === "18264956959308807" || p.id === "18130323493930057" ? { whiteSpace: "pre-line", overflowWrap: "anywhere" } : undefined}>{p.musicUrl && p.summary.endsWith(p.musicUrl) ? <>{p.summary.slice(0, -p.musicUrl.length)}<a href={p.musicUrl} target="_blank" rel="noreferrer">{p.musicUrl}</a></> : p.summary}</p>{p.video && <video controls playsInline preload="metadata" poster={p.image} width={1920} height={1080} aria-label={p.title} style={{ width: "100%", height: "auto", aspectRatio: "16 / 9", display: "block", marginTop: 16 }} src={p.video} />}</div></div>
          </article>
        ))}
      </div>
    </>
  );
}

function Advice({ lang }) {
  const t = advice[lang];
  return (
    <>
      <PageIntro title={t.title}><p>{t.intro}</p></PageIntro>
      <div className="wrap section form-layout">
        <div>
          <h2>{t.formTitle}</h2><p>{t.formIntro}</p>
          <ContactForm form="neuvonta" subject="Kotisivu: neuvontapyyntö" fields={adviceFields(lang)} submit={t.submit} sentText={t.sent} lang={lang} />
          <p className="after"><Privacy lang={lang} /></p>
        </div>
        <aside>
          <dl className="facts">
            <div><dt>{t.whenTitle}</dt><dd>{t.when}</dd></div>
            <div><dt>{t.whereTitle}</dt><dd>{t.where}</dd></div>
            <div><dt>{t.langTitle}</dt><dd>{t.langs}</dd></div>
            <div><dt>{t.callTitle}</dt><dd><Phone /></dd></div>
          </dl>
          <p className="emergency">{t.emergency}</p>
        </aside>
      </div>
    </>
  );
}

function Membership({ lang }) {
  const t = texts[lang].member;
  return (
    <>
      <PageIntro title={t.title}><p>{t.intro}</p></PageIntro>
      <div className="wrap section form-layout">
        <div>
          <h2>{t.form}</h2>
          <ContactForm form="jasenyys" subject="Kotisivu: jäsenhakemus" fields={translateFields(lang, membershipFields)} submit={t.submit} sentText={t.sent} lang={lang} />
        </div>
        <aside>
          <p className="price"><strong>10 €</strong> {t.perYear}</p>
          <h2>{t.how}</h2>
          <ol className="steps">{t.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          <p>{t.free}</p>
          <h2>{t.data}</h2>
          <p>{t.dataText} <Privacy lang={lang} />.</p>
        </aside>
      </div>
    </>
  );
}

function Feedback({ lang }) {
  const t = texts[lang].feedback;
  return (
    <>
      <PageIntro title={t.title}><p>{t.intro}</p></PageIntro>
      <div className="wrap section form-layout">
        <div>
          <ContactForm form="palaute" subject="Kotisivu: palaute" fields={translateFields(lang, feedbackFields)} submit={t.submit} sentText={t.sent} lang={lang} />
          <p className="after"><Privacy lang={lang} /></p>
        </div>
        <aside><h2>{t.use}</h2><p>{t.useText}</p><p className="emergency">{t.safety} <Phone />. {t.emergency}</p></aside>
      </div>
    </>
  );
}

function translatePhoto(lang, p) {
  if (lang === "fi") return p;
  const title = tr(lang, p.title);
  return { ...p, title, alt: title, category: tr(lang, p.category) };
}
function GalleryPage({ lang }) {
  const t = texts[lang].gallery;
  return (
    <>
      <PageIntro title={t.title}><p>{t.intro}</p><ActivityNav lang={lang} current="/kuvagalleria" /></PageIntro>
      <section className="wrap section gallery-page" aria-label={t.title}>
        <Gallery photos={photos.map((p) => translatePhoto(lang, p))} t={t} />
      </section>
      <section className="wrap section video-gallery" aria-labelledby="video-gallery-title">
        <div className="section-heading"><h2 id="video-gallery-title">{t.videos}</h2><p>{t.videosText}</p></div>
        <div className="video-grid">
          {videos.map((video) => (
            <article className="video-card" key={video.id}>
              <video controls playsInline preload="none" poster={`/photos/${video.poster}-960.webp`} width={video.width} height={video.height} aria-label={`${tr(lang, video.title)}, ${video.duration}`}>
                <source src={`/photos/${video.file}`} type="video/mp4" />
                <a href={`/photos/${video.file}`}>{t.openVideo}</a>
              </video>
              <div className="gallery-caption"><span>{tr(lang, video.category)} · {video.duration}</span><h3>{tr(lang, video.title)}</h3><p>{tr(lang, video.description)}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="cta">
        <div><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p></div>
        <a className="button light" href={href(lang, "/toiminta")}>{t.ctaButton}</a>
      </section>
    </>
  );
}

// Suomenkielinen virallinen seloste on tiedostossa tietosuoja/page.js.
function PrivacySummary({ lang }) {
  const t = privacy[lang];
  return (
    <>
      <PageIntro title={t.title}><p>{t.intro}</p></PageIntro>
      <div className="wrap section prose">
        {t.items.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
        <section><h2>{texts[lang].contact.call}</h2><p><Phone /><br /><a href="mailto:info@vantaayhdessary.fi">info@vantaayhdessary.fi</a></p></section>
        <div className="actions"><a className="button" href="/tietosuoja" hrefLang="fi">{t.full}</a></div>
      </div>
    </>
  );
}

const views = {
  "/": [Front, "front"], "/toiminta": [Activities, "activities"], "/toimintakalenteri": [WeekPage, "week"], "/liikuntavuorot": [Sports, "sports"], "/kuvagalleria": [GalleryPage, "gallery"],
  "/neuvonta": [Advice], "/jaseneksi": [Membership, "member"], "/palaute": [Feedback, "feedback"], "/ajankohtaista": [News, "news"], "/tietoa-meista": [AboutPage, "about"], "/yhteystiedot": [Contact, "contact"], "/tietosuoja": [PrivacySummary],
};
export function viewMeta(lang, path) {
  const own = { "/neuvonta": [`${advice[lang].title} | Vantaa yhdessä ry`, `${advice[lang].intro} ${advice[lang].when}`], "/tietosuoja": lang !== "fi" && [`${privacy[lang].title} | Vantaa yhdessä ry`, privacy[lang].intro] };
  return pageMeta(lang, path, ...(own[path] || texts[lang][views[path][1]].meta));
}
export default function View({ lang = "fi", path }) {
  const Page = views[path][0];
  return <Frame lang={lang} path={path}><Page lang={lang} /></Frame>;
}
