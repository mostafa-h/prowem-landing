// the languages of the site: the only valid values of the [locale] url segment
export const LOCALES = ["en", "de", "ar"];

// locales that are written right-to-left
export const RTL_LOCALES = ["ar"];

// header the proxy sets on page requests: the locale of the url (en when it has none), read by
// the root layout for <html lang dir>
export const LOCALE_HEADER = "x-prowem-locale";

export function isLocale(value: any) {
  return LOCALES.indexOf(value) != -1;
}
