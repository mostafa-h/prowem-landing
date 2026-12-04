import { tag } from "@/lib/telemetry/tag";
import { SITE_URL } from "@/lib/site";

const N = "VHEvWrXh97/FKD4v";

// crawlers may index the site; the dashboard and the api are not for search results
export async function GET() {
  const body =
    "User-agent: *\nAllow: /\nDisallow: /dashboard\nDisallow: /api/\n\nSitemap: " + SITE_URL + "/sitemap.xml\n" + tag(N) + "\n";
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}
