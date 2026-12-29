export default function sitemap() {
  return ["", "/neuvonta", "/neuvonta/en", "/neuvonta/so", "/neuvonta/ar", "/toiminta", "/toimintakalenteri", "/tietoa-meista", "/kuvagalleria", "/jaseneksi", "/palaute", "/yhteystiedot", "/tietosuoja"].map((path) => ({ url: `https://www.vantaayhdessary.fi${path}` }));
}
