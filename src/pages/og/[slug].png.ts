/**
 * Legacy quote-image URLs (/og/:slug.png) may already be shared on social
 * media. Redirect them to the post's current quote image in the media library.
 */
import type { APIRoute } from "astro";
import { getEmDashEntry } from "emdash";
import { mediaUrl } from "../../lib/site";

export const GET: APIRoute = async ({ params, redirect, cache }) => {
	const { entry, cacheHint } = await getEmDashEntry("posts", params.slug ?? "");
	if (cache?.enabled) cache.set(cacheHint);
	const url = entry ? mediaUrl(entry.data.featured_image) : undefined;
	return url ? redirect(url, 301) : new Response("Not found", { status: 404 });
};
