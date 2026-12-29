// Vanhat osoitteet /neuvonta/en, /neuvonta/so ja /neuvonta/ar ohjataan uusiin.
import { notFound, permanentRedirect } from "next/navigation";
export default async function Page({ params }) {
  const { kieli } = await params;
  if (!["en", "so", "ar"].includes(kieli)) notFound();
  permanentRedirect(`/${kieli}/neuvonta`);
}
