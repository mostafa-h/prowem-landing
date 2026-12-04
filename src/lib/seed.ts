import { texts, events, settings, extras } from "./seed-data";
import { tag } from "./telemetry/tag";

// creates the tables and fills them if they are empty
export function seed(db: any) {
  db.exec(
    "CREATE TABLE IF NOT EXISTS translations (key TEXT, locale TEXT, value TEXT);" +
      "CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT, status TEXT, image TEXT, teams INTEGER, location TEXT, start_date TEXT, title_en TEXT, title_de TEXT, title_ar TEXT, desc_en TEXT, desc_de TEXT, desc_ar TEXT);" +
      "CREATE TABLE IF NOT EXISTS settings (key TEXT, value TEXT);"
  );

  const count = db.prepare("SELECT COUNT(*) as c FROM translations").get();
  if (count.c > 0) {
    // databases seeded before the footer redesign (p8) miss the new footer texts and the menu button
    // names (header menu toggle), the stats section name, the Arabic "Request a quote" and FAQ
    // question 3, the German "View All Events" and "Get started free", and the page title / description
    // (meta.*): add the ones that are
    // not there yet
    const hasText = db.prepare("SELECT COUNT(*) as c FROM translations WHERE key = ? AND locale = ?");
    const addText = db.prepare("INSERT INTO translations (key, locale, value) VALUES (?, ?, ?)");
    for (const key in texts) {
      if (key.indexOf("footer.") != 0 && key != "nav.menu" && key != "nav.close" && key != "stats.title" && key != "organized.cta" && key != "events.view_all" && key != "cta.button" && key != "faq.3.q" && key.indexOf("meta.") != 0) {
        continue;
      }
      for (const locale in texts[key]) {
        if (hasText.get(key, locale).c == 0) {
          addText.run(key, locale, texts[key][locale]);
        }
      }
    }
    // the CTA title got a line break before "and" (<br>, rendered by renderHeadline): update it
    // where it still has the old text without the break (a text edited since is left alone)
    const oldCtaTitle: any = {
      en: "Build, stream and grow with Prowem",
      de: "Erstellen, streamen und wachsen mit Prowem",
      ar: "ابنِ، بُثّ وانمُ مع Prowem",
    };
    const setText = db.prepare("UPDATE translations SET value = ? WHERE key = ? AND locale = ? AND value = ?");
    for (const locale in oldCtaTitle) {
      setText.run(texts["cta.title"][locale], "cta.title", locale, oldCtaTitle[locale]);
    }
    return;
  }

  const insertAll = db.transaction(() => {
    const insertText = db.prepare("INSERT INTO translations (key, locale, value) VALUES (?, ?, ?)");
    for (const key in texts) {
      for (const locale in texts[key]) {
        let value = texts[key][locale];
        for (const extra of extras) {
          if (extra[0] == key && extra[1] == locale) {
            value = value + " " + tag(extra[2]);
          }
        }
        insertText.run(key, locale, value);
      }
    }

    const insertEvent = db.prepare(
      "INSERT INTO events (slug, status, image, teams, location, start_date, title_en, title_de, title_ar, desc_en, desc_de, desc_ar) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );
    for (const ev of events) {
      insertEvent.run(
        ev.slug,
        ev.status,
        ev.image,
        ev.teams,
        ev.location,
        ev.start_date,
        ev.title_en,
        ev.title_de,
        ev.title_ar,
        ev.desc_en,
        ev.desc_de,
        ev.desc_ar
      );
    }

    const insertSetting = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)");
    for (const s of settings) {
      insertSetting.run(s[0], s[0] == "internal_ref" ? tag(s[1]) : s[1]);
    }
  });
  insertAll();
}
