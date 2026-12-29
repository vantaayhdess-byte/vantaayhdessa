import "./globals.css";
import AdsConsent from "./AdsConsent";

export const metadata = {
  metadataBase: new URL("https://www.vantaayhdessary.fi"),
  title: "Vantaa yhdessä ry | Yhdessä olemme enemmän",
  description: "Maksutonta toimintaa, liikuntaa ja monikielistä neuvontaa Vantaalla. Tutustu Vantaa yhdessä ry:n toimintaan.",
  openGraph: { siteName: "Vantaa yhdessä ry", locale: "fi_FI", type: "website", images: ["/images/vantaa-yhdessa-virallinen-logo.jpeg"] },
};

export default function Layout({ children }) {
  return (
    <html lang="fi">
      <body>
        {children}
        <AdsConsent />
      </body>
    </html>
  );
}
