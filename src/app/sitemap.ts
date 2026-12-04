import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/locales";
import { SITE_URL } from "@/lib/site";

// /sitemap.xml: the landing page in each language, each entry listing the other languages too
export default function sitemap(): MetadataRoute.Sitemap {
  const languages: any = {};
  for (const locale of LOCALES) {
    languages[locale] = SITE_URL + "/" + locale;
  }
  languages["x-default"] = SITE_URL + "/en";

  return LOCALES.map((locale) => ({
    url: SITE_URL + "/" + locale,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 1,
    alternates: { languages: languages },
  }));
}
