
import { Header, Footer } from "../components";

export const metadata = {
  title: "Uutiset | Vantaa yhdessä ry",
};

export default function UutisetPage() {
  return (
    <>
      <Header />
      <main id="sisalto">
        <section
  className="page-intro"
>
          <h1>Wararka <span>cusub.</span></h1>
          <p>waxaa is badalay garoomada lagu ciyaaro.</p>
        </section>
        <section className="content-section">
          <article>
            <h2>ciyaaraha</h2>
            <p>waxaa is badalay garoomada lagu ciyaaro laga bilaabo maalinta taariikhdu tahay waxayna noqonayaan sidan
                Garoonka Pahkinarinne klo:12:00-18:00.</p>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}

