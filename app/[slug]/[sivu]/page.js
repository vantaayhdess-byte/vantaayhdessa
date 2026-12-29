// Sivut muilla kielillä: /en/toiminta, /so/neuvonta, /ar/palaute ja niin edelleen.
import { notFound } from "next/navigation";
import View, { viewMeta } from "../../views";
import { languages, pagePaths } from "../../lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => languages.slice(1).flatMap((slug) => pagePaths.slice(1).map((path) => ({ slug, sivu: path.slice(1) })));
export async function generateMetadata({ params }) {
  const { slug, sivu } = await params;
  return viewMeta(slug, `/${sivu}`);
}
export default async function Page({ params }) {
  const { slug, sivu } = await params;
  if (!languages.slice(1).includes(slug) || !pagePaths.includes(`/${sivu}`)) notFound();
  return <View lang={slug} path={`/${sivu}`} />;
}
