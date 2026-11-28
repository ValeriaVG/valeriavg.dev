/**
 * Friendly media URLs: /media/<storageKey> is served by EmDash's own file
 * handler (internal rewrite, so its caching, range requests and
 * purge-on-replace all still apply). R2 storage is configured with
 * publicUrl "/media", so EmDash renders these URLs itself.
 */
import type { APIRoute } from "astro";
import { internalMediaPath } from "../../lib/site";

export const GET: APIRoute = ({ params, rewrite }) => {
	const target = internalMediaPath(`/media/${params.key ?? ""}`);
	if (!target) return new Response("Not found", { status: 404 });
	return rewrite(target);
};
