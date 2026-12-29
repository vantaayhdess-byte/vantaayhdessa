import { href, languages, pagePaths } from "./lib/i18n";

const url = (lang, path) => `https://www.vantaayhdessary.fi${href(lang, path)}`.replace(/\/$/, "");
export default function sitemap() {
  return pagePaths.flatMap((path) => languages.map((lang) => ({ url: url(lang, path), alternates: { languages: Object.fromEntries(languages.map((l) => [l, url(l, path)])) } })));
}
