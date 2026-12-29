import "./globals.css";
import AdsConsent from "./AdsConsent";
import DocumentLanguage from "./DocumentLanguage";

export const metadata = {
  metadataBase: new URL("https://www.vantaayhdessary.fi"),
  title: "Vantaa yhdessä ry | Maksutonta toimintaa ja neuvontaa Vantaalla",
  description: "Vantaa yhdessä ry järjestää maksutonta harrastustoimintaa, nuorisotyötä, leirejä ja monikielistä neuvontaa vantaalaisille lapsille, nuorille ja perheille.",
  openGraph: { siteName: "Vantaa yhdessä ry", locale: "fi_FI", type: "website", images: ["/images/vantaa-yhdessa-virallinen-logo.jpeg"] },
};

export default function Layout({ children }) {
  return (
    <html lang="fi">
      <body>
        <DocumentLanguage />
        {children}
        <AdsConsent />
      </body>
    </html>
  );
}
