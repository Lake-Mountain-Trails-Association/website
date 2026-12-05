/**
 * /sitemap.xml: the list of pages search engines should crawl. Built from the
 * pages collection, so new pages are added automatically and drafts are left out.
 */
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { site } from "../site.config";

export const GET: APIRoute = async ({ site: astroSite }) => {
  const base = astroSite ?? new URL(site.url);
  const pages = await getCollection("pages", ({ data }) => !data.draft);
  const paths = pages.map(({ id }) => (id === "home" ? "/" : `/${id}/`)).sort();

  const urls = paths.map((path) => `  <url><loc>${new URL(path, base).href}</loc></url>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
