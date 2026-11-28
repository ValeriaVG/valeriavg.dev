/**
 * Share images at /og/:slug.png, the same URLs as the legacy site, so links
 * already shared on social media keep their preview. Serves the post's
 * current quote image from the media library (internal rewrite, no redirect).
 */
import type { APIRoute } from "astro";
import { getEmDashEntry } from "emdash";
import { mediaUrl } from "../../lib/site";

export const GET: APIRoute = async ({ params, rewrite, cache }) => {
	const { entry, cacheHint } = await getEmDashEntry("posts", params.slug ?? "");
	if (cache?.enabled) cache.set(cacheHint);
	const url = entry ? mediaUrl(entry.data.featured_image) : undefined;
	if (!url?.startsWith("/media/")) return new Response("Not found", { status: 404 });
	return rewrite(url.replace("/media/", "/_emdash/api/media/file/"));
};
