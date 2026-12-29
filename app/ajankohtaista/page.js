import { Header, Footer, PageIntro } from "../components";
import { publications } from "../publications";
export const metadata = { title: "Ajankohtaista | Vantaa yhdessä ry", description: "Vantaa yhdessä ry:n uusimmat julkaisut ja tiedotteet.", alternates: { canonical: "/ajankohtaista" } };
export default function Page() {
  return (
    <>
      <Header />
      <main id="sisalto">
        <PageIntro title="Ajankohtaista"><p>Uusimmat julkaisumme ja tiedotteemme.</p></PageIntro>
        <div className="wrap section post-list">
          {publications.map((post) => (
            <article id={`j${post.id}`} key={post.id}>
              <a className="poster" href={post.image} target="_blank" rel="noreferrer" aria-label={`Avaa juliste: ${post.title}`}><img src={post.image} alt="" loading="lazy" decoding="async" /></a>
              <div><time dateTime={post.date}>{post.label}</time><h2>{post.title}</h2><p>{post.summary}</p>{post.url && <a className="text-link" href={post.url} target="_blank" rel="noreferrer">Katso Instagramissa</a>}</div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
