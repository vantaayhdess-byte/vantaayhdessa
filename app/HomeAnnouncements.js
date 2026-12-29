import {
  eventAnnouncement,
  secondEventAnnouncement,
  breakingNews,
} from "./announcements";
import { publications } from "./publications";

function SourceLinks({ post }) {
  if (post.url) return <a className="text-link" href={post.url} target="_blank" rel="noreferrer">Katso Instagramissa</a>;
  return <a className="text-link" href="https://www.instagram.com/vantaayhdessary/" target="_blank" rel="noreferrer">Seuraa Instagramissa</a>;
}

function PublicationFeed() {
  const [first, ...rest] = publications; // Etusivulla kolme uusinta, loput sivulla /ajankohtaista.
  if (!first) return null;
  return (
    <section className="news" id="ajankohtaista" aria-labelledby="publications-title">
      <div className="wrap">
        <div className="section-head"><h2 id="publications-title">Ajankohtaista</h2><a className="text-link" href="/ajankohtaista">Kaikki julkaisut</a></div>
        <div className="news-grid">
          <article className="news-first">
            <a className="poster" href={first.image} target="_blank" rel="noreferrer" aria-label={`Avaa juliste: ${first.title}`}><img src={first.image} alt="" loading="lazy" decoding="async" /></a>
            <div><time dateTime={first.date}>{first.label}</time><h3>{first.title}</h3><p>{first.summary}</p><SourceLinks post={first} /></div>
          </article>
          <div className="news-rest">
            {rest.slice(0, 2).map((post) => (
              <article key={post.id}>
                <a className="poster" href={post.image} target="_blank" rel="noreferrer" aria-label={`Avaa juliste: ${post.title}`}><img src={post.image} alt="" loading="lazy" decoding="async" /></a>
                <div><time dateTime={post.date}>{post.label}</time><h3>{post.title}</h3><SourceLinks post={post} /></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EventAnnouncement({ event, titleId }) {
  return (
    <section className="section wrap announcement-event" aria-labelledby={titleId}>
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