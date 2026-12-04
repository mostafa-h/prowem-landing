// the texts (translations table) of one or more locales, read on the server:
// { en: { key: value, ... }, de: { ... } }
import { openDb } from "@/lib/db";

export function getTexts(locales: string[]) {
  const db = openDb();
  const texts: any = {};
  const read = db.prepare("SELECT key, value FROM translations WHERE locale = ?");
  for (const locale of locales) {
    texts[locale] = {};
    const rows: any = read.all(locale);
    for (const row of rows) {
      texts[locale][row.key] = row.value;
    }
  }
  db.close();
  return texts;
}
