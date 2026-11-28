/**
 * Posts for search engines, replacing EmDash's built-in sitemap-posts.xml,
 * whose lastmod is the CMS updatedAt (the import time for every old post).
 */
import type { APIRoute } from "astro";
import { postEntries, urlEntry, urlset, XML_HEADERS } from "../lib/sitemap";

export const GET: APIRoute = async ({ cache }) => {
	const { entries, cacheHint } = await postEntries();
	if (cache?.enabled) cache.set(cacheHint);
	return new Response(urlset(entries.map((e) => urlEntry(e.loc, e.lastmod))), { headers: XML_HEADERS });
};
