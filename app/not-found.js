import { PageIntro } from "./components";
import { Frame } from "./views";

export const metadata = { title: "Sivua ei löytynyt | Vantaa yhdessä ry" };

export default function NotFound() {
  return (
    <Frame lang="fi" path="/">
      <PageIntro title="Sivua ei löytynyt"><p>Osoite voi olla väärä tai sivu on poistettu.</p><p lang="en">We could not find this page. Choose your language at the top of the page.</p></PageIntro>
      <div className="wrap section"><a className="button" href="/">Siirry etusivulle</a></div>
    </Frame>
  );
}
