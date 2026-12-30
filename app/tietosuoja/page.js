import { PageIntro } from "../components";
import { Frame } from "../views";
import { pageMeta } from "../lib/i18n";
export const metadata = pageMeta("fi", "/tietosuoja", "Tietosuojaseloste | Vantaa yhdessä ry", "Näin Vantaa yhdessä ry käsittelee henkilötietoja.");
const rows = [
  ["Jäsenluettelo", "Jäsenyyden hoito, kokouskutsut ja jäsenmaksut. Nimi, kotikunta, jäsenlaji, yhteystiedot, maksutiedot, hyväksymis- ja eropäivä.", "Lakisääteinen velvoite (yhdistyslaki 11 §) ja jäsensuhde", "Jäsenyyden ajan ja 2 vuotta sen päättymisestä"],
  ["Monikielinen neuvonta", "Asiakkaan asian hoitaminen ja ajanvaraus. Nimi, yhteystieto ja asian kuvaus.", "Suostumus", "12 kuukautta viimeisestä asioinnista"],
  ["Ilmoittautumiset kerhoihin, leireille ja retkille", "Toiminnan järjestäminen ja turvallisuus. Osallistujan nimi, ikä, huoltajan yhteystiedot ja tarvittavat erityistiedot.", "Oikeutettu etu tai sopimus", "12 kuukautta toiminnan päättymisestä"],
  ["Terveystiedot leireillä", "Turvallisuus: allergiat, lääkitys ja muut välttämättömät tiedot.", "Nimenomainen suostumus", "Hävitetään viimeistään 1 kuukausi leirin päättymisestä"],
  ["Valokuvat ja videot", "Toiminnasta viestiminen verkkosivuilla, somessa ja raporteissa.", "Suostumus (kuvauslupa)", "Kunnes suostumus perutaan"],
  ["Työntekijät ja vapaaehtoiset", "Työsuhteen ja vapaaehtoistoiminnan hoito, palkanmaksu. Rikostaustaotteesta kirjataan vain, että se on nähty.", "Lakisääteinen velvoite ja sopimus", "Lainsäädännön edellyttämän ajan"],
  ["Osallistujatilastot", "Avustusten käyttöselvitykset ja toimintakertomus. Vain lukumäärät, ei nimiä.", "Ei henkilötietoja", "–"],
];
export default function Page() {
  return (
    <Frame lang="fi" path="/tietosuoja">
        <PageIntro title="Tietosuojaseloste"><p>Näin käsittelemme henkilötietoja. Päivitetty 30.12.2026.</p></PageIntro>
        <div className="wrap section prose">
          <section><h2>Rekisterinpitäjä</h2><p>Vantaa yhdessä ry, Y-tunnus 2917615-7<br />Jönsaksentie 6 A, 01600 Vantaa<br /><a href="mailto:info@vantaayhdessary.fi">info@vantaayhdessary.fi</a>, 046 844 2177</p><p>Tietosuoja-asioista vastaa hallituksen puheenjohtaja. Käsittelemme pyynnöt viimeistään kuukauden kuluessa.</p></section>
          <section><h2>Mitä tietoja käsittelemme ja miksi</h2>
            <dl className="privacy-list">{rows.map(([name, use, basis, time]) => <div key={name}><dt>{name}</dt><dd>{use}</dd><dd><b>Peruste:</b> {basis}</dd><dd><b>Säilytysaika:</b> {time}</dd></div>)}</dl></section>
          <section><h2>Kotisivun lomakkeet</h2><p>Kotisivu ei tallenna lomakkeiden tietoja. Ne välitetään yhdistyksen sähköpostiin Resend-palvelun kautta. Resend on ulkopuolinen sähköpostipalvelu, joka säilyttää viestit Yhdysvalloissa 30 päivää. Siirto perustuu EU:n vakiosopimuslausekkeisiin ja EU:n ja Yhdysvaltojen tietosuojakehykseen. Jos et halua lähettää tietojasi lomakkeella, soita 046 844 2177 tai tule paikan päälle. Palautteen voi antaa ilman nimeä. Jos lähetys ei onnistu, voit lähettää vastauksesi omasta sähköpostistasi. Silloin osoitteesi näkyy meille.</p></section>
          <section><h2>Mistä tiedot saadaan</h2><p>Saamme tiedot sinulta itseltäsi tai alaikäisen osallistujan huoltajalta.</p></section>
          <section><h2>Luovutukset ja siirrot</h2><p>Emme myy henkilötietoja emmekä luovuta niitä markkinointiin. Avustuksen myöntäjille raportoimme vain osallistujamäärät. Leireillä ja retkillä voimme antaa välttämättömiä tietoja majoittajalle, kuljetuksen järjestäjälle tai vakuutusyhtiölle.</p><p>Tiedot säilytetään yhdistyksen Microsoft 365 -palvelussa. Muuten kuin kotisivun lomakkeiden välityksessä tietoja ei siirretä tarkoituksellisesti EU- tai ETA-alueen ulkopuolelle.</p></section>
          <section><h2>Suojaus</h2><p>Tietoihin pääsevät vain ne hallituksen jäsenet, työntekijät ja vapaaehtoiset, jotka tarvitsevat niitä tehtävässään. Käyttäjätunnukset ovat henkilökohtaisia. Paperilomakkeet säilytetään lukitussa kaapissa ja hävitetään silppurilla.</p></section>
          <section><h2>Oikeutesi</h2><p>Voit tarkastaa tietosi, pyytää niiden korjaamista tai poistamista, rajoittaa tai vastustaa käsittelyä ja pyytää tietojen siirtoa. Voit perua suostumuksesi milloin tahansa. Lähetä pyyntö osoitteeseen <a href="mailto:info@vantaayhdessary.fi">info@vantaayhdessary.fi</a>. Voit myös tehdä valituksen tietosuojavaltuutetulle (<a href="https://tietosuoja.fi" target="_blank" rel="noreferrer">tietosuoja.fi</a>).</p><p>Emme tee automaattisia päätöksiä emmekä profiloi henkilöitä.</p></section>
          <section><h2>Evästeet</h2><p>Käytämme Google Ads -mainonnan mittausta vain, jos annat siihen luvan. Silloin Google saa tiedon siitä, että puhelinlinkkiä on painettu tai lomake on lähetetty, mutta ei lomakkeen sisältöä. Voit muuttaa valintaasi sivun alareunan kohdasta Evästeasetukset.</p></section>
        </div>
    </Frame>
  );
}
