import { Header, Footer, PageIntro } from "../components";
import ContactForm from "../ContactForm";
import { membershipFields } from "../lib/forms";
export const metadata = { title: "Liity jäseneksi, 10 € vuodessa | Vantaa yhdessä ry", description: "Hae Vantaa yhdessä ry:n jäseneksi. Jäsenmaksu on 10 € vuodessa. Hallitus hyväksyy uudet jäsenet.", alternates: { canonical: "/jaseneksi" } };
export default function Page() {
  return (
    <>
      <Header />
      <main id="sisalto">
        <PageIntro title="Liity jäseneksi"><p>Jäsenenä olet mukana päättämässä yhdistyksen toiminnasta. Jäsenmaksu on 10 € vuodessa.</p></PageIntro>
        <div className="wrap section form-layout">
          <div>
            <h2>Jäsenhakemus</h2>
            <ContactForm form="jasenyys" subject="Kotisivu: jäsenhakemus" fields={membershipFields} submit="Lähetä jäsenhakemus" sentText="Kiitos hakemuksestasi! Hallitus käsittelee sen, ja saat meiltä vastauksen ja maksuohjeet." />
          </div>
          <aside>
            <p className="price"><strong>10 €</strong> vuodessa</p>
            <h2>Näin liittyminen etenee</h2>
            <ol className="steps"><li>Täytä hakemus tällä sivulla.</li><li>Hallitus käsittelee hakemuksen.</li><li>Saat vastauksen ja maksuohjeet. Älä maksa ennen sitä.</li></ol>
            <p>Voit osallistua toimintaamme maksutta myös ilman jäsenyyttä.</p>
            <h2>Tietosi</h2>
            <p>Käytämme tietojasi vain jäsenyyden hoitamiseen. Yhdistyslaki edellyttää, että jäsenluettelossa on jäsenen koko nimi ja kotipaikka. <a href="/tietosuoja">Lue tietosuojaseloste</a>.</p>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
