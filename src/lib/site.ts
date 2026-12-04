// the public address of the site (no trailing slash), for absolute urls in metadata, the sitemap
// and robots.txt. Set SITE_URL in the environment (e.g. https://prowem.com); falls back to the
// local dev server.
export const SITE_URL = (process.env.SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
