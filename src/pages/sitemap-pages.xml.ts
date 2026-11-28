/** Non-post pages for search engines: home, /blog and the CMS pages (see pageEntries). */
import type { APIRoute } from "astro";
import { pageEntries, urlEntry, urlset, XML_HEADERS } from "../lib/sitemap";

export const GET: APIRoute = async ({ cache }) => {
	const { entries, cacheHints } = await pageEntries();
	if (cache?.enabled) for (const hint of cacheHints) cache.set(hint);
	return new Response(urlset(entries.map((e) => urlEntry(e.loc, e.lastmod))), { headers: XML_HEADERS });
};
