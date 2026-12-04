import { notFound } from "next/navigation";
import { LOCALES, RTL_LOCALES, isLocale } from "@/lib/locales";
import { getTexts } from "@/lib/texts";
import HtmlLang from "@/components/HtmlLang";

// only the site's languages exist under /[locale]: any other first path segment (/es, /foo,
// /logo.png, ...) is a 404, checked here once for every page below this layout
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale: locale }));
}

// Open Graph locale of each language
const OG_LOCALES: any = { en: "en_US", de: "de_DE", ar: "ar_AR" };

// link preview picture (1200x630, made from the hero picture)
const OG_IMAGE = { url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Prowem" };

// <title>, description, canonical url, hreflang links (one per language and x-default) and the
// Open Graph / Twitter tags of each language's page, from the meta.* texts of that language.
// Relative urls are made absolute with metadataBase (SITE_URL, root layout).
export async function generateMetadata(props: any) {
  const params = await props.params;
  const locale = params.locale;
  if (!isLocale(locale)) {
    return {};
  }
  const texts = getTexts(locale == "en" ? ["en"] : [locale, "en"]);
  const title = texts[locale]["meta.title"] || texts.en["meta.title"] || "Prowem";
  const description = texts[locale]["meta.description"] || texts.en["meta.description"];

  const languages: any = {};
  for (const l of LOCALES) {
    languages[l] = "/" + l;
  }
  languages["x-default"] = "/en";

  return {
    title: title,
    description: description,
    alternates: {
      canonical: "/" + locale,
      languages: languages,
    },
    openGraph: {
      type: "website",
      url: "/" + locale,
      siteName: "Prowem",
      title: title,
      description: description,
      locale: OG_LOCALES[locale],
      alternateLocale: LOCALES.filter((l) => l != locale).map((l) => OG_LOCALES[l]),
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: [OG_IMAGE.url],
    },
  };
}

export default async function LocaleLayout(props: any) {
  const params = await props.params;
  const locale = params.locale;
  // also checked at render time (the page is rendered per request), so nothing below runs
  // (no database queries, no content requests) for an unknown locale
  if (!isLocale(locale)) {
    notFound();
  }
  const dir = RTL_LOCALES.includes(locale) ? "rtl" : "ltr";

  return (
    <div lang={locale} dir={dir} className="locale-root">
      {/* <html lang dir> after arriving here with next/link (from the dashboard or the 404 page) */}
      <HtmlLang lang={locale} dir={dir} />
      {props.children}
    </div>
  );
}
