/** Shared bits of the sitemap routes (sitemap.xml, sitemap-posts.xml, sitemap-pages.xml). */
import { getEmDashCollection } from "emdash";
import { HOME_SLUG } from "./home-defaults";
import { getPublishedPosts } from "./posts";
import { SITE_URL } from "./site";

export const XML_HEADERS = { "Content-Type": "application/xml; charset=utf-8" };

const escapeXml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const urlEntry = (loc: string, lastmod: Date) =>
	`\t<url>\n\t\t<loc>${escapeXml(SITE_URL + loc)}</loc>\n\t\t<lastmod>${lastmod.toISOString()}</lastmod>\n\t</url>`;

export const urlset = (entries: string[]) =>
	`<?xml version="1.0" encoding="utf-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`;

const latest = (dates: Date[]) => new Date(Math.max(...dates.map((d) => d.getTime())));

/** Every post, with its real last-modified date. */
export async function postEntries() {
	const { posts, cacheHint } = await getPublishedPosts();
	return { entries: posts.map((p) => ({ loc: `/${p.slug}`, lastmod: p.modified })), cacheHint };
}

/**
 * Pages other than posts: home, /blog and the CMS pages. Tag pages are
 * left out on purpose (they're noindex). Home and /blog change when a new
 * post appears, so their lastmod is the newest post's publish date (or the
 * home entry's last edit, if later).
 */
export async function pageEntries() {
	const { posts, cacheHint } = await getPublishedPosts();
	const { entries: pages, cacheHint: pagesHint } = await getEmDashCollection("pages", { limit: 1000 });
	const newestPost = posts[0]?.date ?? new Date(0);
	const home = pages.find((p) => p.id === HOME_SLUG);
	const entries = [
		{ loc: "/", lastmod: latest([newestPost, ...(home ? [home.data.updatedAt ?? home.data.createdAt] : [])]) },
		{ loc: "/blog", lastmod: newestPost },
		...pages
			.filter((p) => p.id !== HOME_SLUG)
			.map((p) => ({ loc: `/pages/${p.id}`, lastmod: p.data.updatedAt ?? p.data.createdAt })),
	];
	return { entries, cacheHints: [cacheHint, pagesHint] };
}

export const newest = (entries: { lastmod: Date }[]) => latest(entries.map((e) => e.lastmod));
