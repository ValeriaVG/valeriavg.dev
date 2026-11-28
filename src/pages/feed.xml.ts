/**
 * Atom feed at /feed.xml, byte-compatible with the legacy feed: same feed ID
 * and the same per-entry urn:uuid IDs (legacy_id), so existing subscribers
 * don't see duplicates. Ported from the pre-CMS site's src/features/feed/atom.ts.
 */
import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";
import { postModified } from "../lib/seo";
import { AUTHOR_EMAIL, AUTHOR_NAME, CONTENT_LICENSE, SITE_URL } from "../lib/site";

const escape = (s: string) =>
	s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export const GET: APIRoute = async ({ cache }) => {
	const { entries, cacheHint } = await getEmDashCollection("posts", {
		orderBy: { published_at: "desc" },
		limit: 1000,
	});
	if (cache?.enabled) cache.set(cacheHint);
	const posts = entries.filter((p) => p.data.publishedAt);
	const updated = posts.reduce(
		(max, p) =>
			Math.max(max, postModified({ slug: p.id, publishedAt: p.data.publishedAt!, updated: p.data.updated, updatedAt: p.data.updatedAt }).getTime()),
		0,
	);

	const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
	<title>ValeriaVG</title>
	<subtitle>Collection of tutorials, essays and articles about things I've learned along the way.</subtitle>
	<rights>© ${AUTHOR_NAME}. Articles licensed under ${CONTENT_LICENSE.name} (${CONTENT_LICENSE.url}): ${CONTENT_LICENSE.attribution}</rights>
	<link href="${SITE_URL}/feed.xml" rel="self" />
	<link href="${SITE_URL}/" />
	<id>urn:uuid:0623df77-4f14-442d-a72b-e7fd2f4ac96a</id>
	<updated>${new Date(updated || Date.now()).toISOString()}</updated>
${posts
	.map(
		(p) => `	<entry>
		<title>${escape(p.data.title)}</title>
		<link href="${SITE_URL}/${p.id}" />
		<id>urn:uuid:${p.data.legacy_id || p.data.id}</id>
		<published>${p.data.publishedAt!.toISOString()}</published>
		<updated>${p.data.publishedAt!.toISOString()}</updated>
		<summary>${escape(p.data.excerpt ?? "")}</summary>
		<author>
			<name>${AUTHOR_NAME}</name>
			<email>${AUTHOR_EMAIL}</email>
		</author>
	</entry>`,
	)
	.join("\n")}
</feed>
`;
	return new Response(xml, {
		headers: { "Content-Type": "application/atom+xml; charset=utf-8" },
	});
};
