// the languages of the site: the only valid values of the [locale] url segment
export const LOCALES = ["en", "de", "ar"];

export function isLocale(value: any) {
  return LOCALES.indexOf(value) != -1;
}
