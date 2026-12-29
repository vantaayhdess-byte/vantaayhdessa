import { Header, Footer, PageIntro } from "../components";
import ContactForm from "../ContactForm";
import { feedbackFields } from "../lib/forms";
export const metadata = { title: "Anna palautetta | Vantaa yhdessä ry", description: "Anna palautetta Vantaa yhdessä ry:n toiminnasta. Vastaaminen vie pari minuuttia.", alternates: { canonical: "/palaute" } };
export default function Page() {
  return (
    <>
      <Header />
      <main id="sisalto">
        <PageIntro title="Anna palautetta"><p>Kerro, mikä toimii ja mitä voisimme tehdä paremmin. Vastaaminen vie pari minuuttia.</p></PageIntro>
        <div className="wrap section form-layout">
          <div>
            <ContactForm form="palaute" subject="Kotisivu: palaute" fields={feedbackFields} submit="Lähetä palaute" sentText="Kiitos palautteestasi! Käytämme sitä toimintamme kehittämiseen." />
            <p className="after"><a href="/tietosuoja">Lue tietosuojaseloste</a></p>
          </div>
          <aside><h2>Mihin palautetta käytetään?</h2><p>Kokoamme palautteen ja kehitämme toimintaa sen pohjalta.</p><p className="emergency">Koskeeko asia lapsen tai nuoren turvallisuutta? Soita meille <a href="tel:+358465870831">046 587 0831</a>. Hätätilanteessa soita 112.</p></aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
