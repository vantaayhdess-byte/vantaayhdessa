import { notFound } from "next/navigation";
import AdvicePage, { adviceMetadata } from "../AdvicePage";
const translated = ["en", "so", "ar"];
export const dynamicParams = false;
export const generateStaticParams = () => translated.map((kieli) => ({ kieli }));
export async function generateMetadata({ params }) {
  const { kieli } = await params;
  return translated.includes(kieli) ? adviceMetadata(kieli) : {};
}
export default async function Page({ params }) {
  const { kieli } = await params;
  if (!translated.includes(kieli)) notFound();
  return <AdvicePage lang={kieli} />;
}
