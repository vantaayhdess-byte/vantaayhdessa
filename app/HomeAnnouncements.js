import {
  eventAnnouncement,
  secondEventAnnouncement,
  breakingNews,
} from "./announcements";
import { publications } from "./publications";
import { href, texts } from "./lib/i18n";
import { post } from "./lib/translations";

// Etusivulla kolme uusinta julkaisua, loput sivulla /ajankohtaista.
function PublicationFeed({ lang }) {
  const t = texts[lang].front;
  if (!publications.length) return null;
  return (
    <section className="news" id="ajankohtaista" aria-labelledby="publications-title">
      <div className="wrap">
        <div className="section-head"><h2 id="publications-title">{t.news}</h2><a className="text-link" href={href(lang, "/ajankohtaista")}>{t.allNews}</a></div>
        <div className="news-grid">
          {publications.slice(0, 3).map((p) => post(lang, p)).map((p) => (
            <a className="news-item" href={`${href(lang, "/ajankohtaista")}#j${p.id}`} key={p.id}>
              <img src={p.image} alt="" loading="lazy" decoding="async" />
              <span><time dateTime={p.date}>{p.label}</time><strong lang={p.untranslated ? "fi" : undefined}>{p.title}</strong></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function EventAnnouncement({ event, titleId }) {
  return (
    <section lang="fi" dir="ltr" className="section wrap announcement-event" aria-labelledby={titleId}>
      <div className="announcement-copy">
        <p className="event-label">{event.label}</p>
        <h2 id={titleId}>
          {event.title}
          {event.titleAccent && (
            <>
              <br />
              <span>{event.titleAccent}</span>
            </>
          )}
        </h2>
        {(event.when || event.where) && (
          <dl className="event-details">
            {event.when && (
              <div>
                <dt>Milloin</dt>
                <dd>{event.when}</dd>
              </div>
            )}
            {event.where && (
              <div>
                <dt>Missä</dt>
                <dd>{event.where}</dd>
              </div>
            )}
          </dl>
        )}
        {event.paragraphs.filter(Boolean).map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        {event.buttonText && event.buttonHref && (
          <a className="button" href={event.buttonHref}>
            {event.buttonText} <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
      <div className="announcement-image">
        <img
          src={event.image}
          alt={event.imageAlt}
          width="1200"
          height="800"
          loading="lazy"
          decoding="async"
          style={{
            objectFit: event.imageFit === "cover" ? "cover" : "contain",
          }}
        />
      </div>
    </section>
  );
}

// Each event and the news strip can be shown or hidden independently.
export default function HomeAnnouncements({ lang = "fi" }) {
  const showFirst = eventAnnouncement.visibility === "show";
  const showSecond = secondEventAnnouncement.visibility === "show";
  const showNews = breakingNews.visibility === "show";
  if (!showFirst && !showSecond && !showNews && !publications.length) return null;

  return (
    <div className="home-announcements">
      <PublicationFeed lang={lang} />
      {/* Tapahtumanostot ja uutisrivi näkyvät kaikilla kielillä suomeksi. */}
      {showNews && (
        <aside lang="fi" dir="ltr" className="breaking-news" aria-label="Ajankohtaista">
          <span className="news-label">{breakingNews.label}</span>
          <div className="news-lines">
            <p>{breakingNews.line1}</p>
            {breakingNews.line2 && <p>{breakingNews.line2}</p>}
          </div>
          {breakingNews.linkText && breakingNews.linkHref && (
            <a className="text-link" href={breakingNews.linkHref}>
              {breakingNews.linkText} <span aria-hidden="true">→</span>
            </a>
          )}
        </aside>
      )}
      {showFirst && (
        <EventAnnouncement
          event={eventAnnouncement}
          titleId="event-announcement-title"
        />
      )}
      {showSecond && (
        <EventAnnouncement
          event={secondEventAnnouncement}
          titleId="second-event-announcement-title"
        />
      )}
    </div>
  );
}