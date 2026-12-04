import { notFound } from "next/navigation";
import { LOCALES, isLocale } from "@/lib/locales";

// locales that are written right-to-left
const RTL_LOCALES = ["ar"];

// only the site's languages exist under /[locale]: any other first path segment (/es, /foo,
// /logo.png, /sitemap.xml, ...) is a 404, checked here once for every page below this layout
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale: locale }));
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
      {props.children}
    </div>
  );
}
