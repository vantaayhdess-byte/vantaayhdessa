// Suomenkieliset sisältösivut sekä muiden kielten etusivut /en, /so ja /ar. Tekstit ovat tiedostossa lib/i18n.js.
import { notFound } from "next/navigation";
import View, { viewMeta } from "../views";
import { languages } from "../lib/i18n";

const pages = ["toiminta", "toimintakalenteri", "liikuntavuorot", "tietoa-meista", "yhteystiedot"];
const translated = languages.slice(1);
const resolve = (slug) => (translated.includes(slug) ? [slug, "/"] : pages.includes(slug) ? ["fi", `/${slug}`] : null);

export const dynamicParams = false;
export const generateStaticParams = () => [...pages, ...translated].map((slug) => ({ slug }));
export async function generateMetadata({ params }) {
  const found = resolve((await params).slug);
  return found ? viewMeta(...found) : {};
}
export default async function Page({ params }) {
  const found = resolve((await params).slug);
  if (!found) notFound();
  return <View lang={found[0]} path={found[1]} />;
}
