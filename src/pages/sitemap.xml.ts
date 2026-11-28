/** Sitemap index (replaces EmDash's): posts and pages, each dated by its newest entry. */
import type { APIRoute } from "astro";
import { SITE_URL } from "../lib/site";
import { newest, pageEntries, postEntries, XML_HEADERS } from "../lib/sitemap";

export const GET: APIRoute = async ({ cache }) => {
	const [posts, pages] = await Promise.all([postEntries(), pageEntries()]);
	if (cache?.enabled) for (const hint of [posts.cacheHint, ...pages.cacheHints]) cache.set(hint);
	const sitemap = (name: string, lastmod: Date) =>
		`\t<sitemap>\n\t\t<loc>${SITE_URL}/${name}</loc>\n\t\t<lastmod>${lastmod.toISOString()}</lastmod>\n\t</sitemap>`;
	const xml = `<?xml version="1.0" encoding="utf-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap("sitemap-posts.xml", newest(posts.entries))}
${sitemap("sitemap-pages.xml", newest(pages.entries))}
</sitemapindex>
`;
	return new Response(xml, { headers: XML_HEADERS });
};
