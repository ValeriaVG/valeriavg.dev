/**
 * Share images at /og/:slug.png, the same URLs as the legacy site, so links
 * already shared on social media keep their preview. Serves the post's quote
 * image from the media library (internal rewrite, no redirect), or renders a
 * title card for posts that don't have one.
 */
import type { APIRoute } from "astro";
import { getEmDashEntry } from "emdash";
import { renderQuoteCard } from "../../lib/og-image";
import { internalMediaPath, mediaUrl } from "../../lib/site";

export const GET: APIRoute = async ({ params, rewrite, cache, url }) => {
	const { entry, cacheHint } = await getEmDashEntry("posts", params.slug ?? "");
	if (!entry || !entry.data.publishedAt) return new Response("Not found", { status: 404 });
	if (cache?.enabled) cache.set(cacheHint);
	const target = internalMediaPath(mediaUrl(entry.data.featured_image));
	if (target) return rewrite(target);
	const png = await renderQuoteCard(url.origin, entry.data.title, entry.data.quote ?? "");
	return new Response(png as Uint8Array<ArrayBuffer>, {
		headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" },
	});
};
