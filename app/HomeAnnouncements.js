import {
  eventAnnouncement,
  secondEventAnnouncement,
  breakingNews,
} from "./announcements";
import { publications } from "./publications";

function PublicationFeed() {
  return (
    <section className="latest-publications" id="ajankohtaista" aria-labelledby="publications-title">
      <div className="publication-heading">
        <div><h2 id="publications-title">Ajankohtaista</h2><p>Vantaa yhdessä ry:n viimeisimmät julkaisut.</p></div>
        <a className="text-link" href="https://www.instagram.com/vantaayhdessary/" target="_blank" rel="noreferrer">Instagram ↗</a>
      </div>
      <div className="publication-grid">
        {publications.map(post => (
          <article className="publication-card" key={post.id}>
            <a className="publication-poster" href={post.image} target="_blank" rel="noreferrer" aria-label={`Avaa juliste: ${post.title}`}>
              <img src={post.image} alt={post.title} loading="lazy" decoding="async" />
            </a>
            <div className="publication-copy">
              <time className="publication-date" dateTime={post.date}>{post.label}</time>
              <h3>{post.title}</h3><p>{post.summary}</p>
              {post.url ? (
                <a className="publication-link" href={post.url} target="_blank" rel="noreferrer">Alkuperäinen julkaisu Instagramissa ↗</a>
              ) : (
                <div>
                  <a className="publication-link" href="https://www.instagram.com/vantaayhdessary/" target="_blank" rel="noreferrer">Instagram ↗</a>
                  {" · "}
                  <a className="publication-link" href="https://www.facebook.com/Vantaayhdessa" target="_blank" rel="noreferrer">Facebook ↗</a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


function EventAnnouncement({ event, titleId }) {
  return (
    <section className="section announcement-event" aria-labelledby={titleId}>
      <div className="announcement-copy">
        <div className="eyebrow">{event.label}</div>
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
export default function HomeAnnouncements() {
  const showFirst = eventAnnouncement.visibility === "show";
  const showSecond = secondEventAnnouncement.visibility === "show";
  const showNews = breakingNews.visibility === "show";
  if (!showFirst && !showSecond && !showNews && !publications.length) return null;

  return (
    <div className="home-announcements">
      <PublicationFeed />
      {showNews && (
        <aside className="breaking-news" aria-label="Ajankohtaista">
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