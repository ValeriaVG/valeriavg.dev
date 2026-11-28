/**
 * Non-post pages for search engines: home, /blog and every tag page.
 * Posts are listed by EmDash's built-in /sitemap.xml; robots.txt names both.
 */
import type { APIRoute } from "astro";
import { getPublishedPosts } from "../lib/posts";
import { SITE_URL } from "../lib/site";

export const GET: APIRoute = async ({ cache }) => {
	const { posts, cacheHint } = await getPublishedPosts();
	if (cache?.enabled) cache.set(cacheHint);
	const latest = posts[0]?.date ?? new Date();

	const tagLatest = new Map<string, Date>();
	for (const post of posts) for (const tag of post.tags) if (!tagLatest.has(tag.slug)) tagLatest.set(tag.slug, post.date);

	const url = (loc: string, lastmod: Date) => `\t<url>\n\t\t<loc>${SITE_URL}${loc}</loc>\n\t\t<lastmod>${lastmod.toISOString()}</lastmod>\n\t</url>`;
	const xml = `<?xml version="1.0" encoding="utf-8" standalone="yes"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
	url("/", latest),
	url("/blog", latest),
	...[...tagLatest].map(([tag, date]) => url(`/tags/${tag}`, date)),
].join("\n")}
</urlset>
`;
	return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
