/**
 * Friendly media URLs: /media/<storageKey> is served by EmDash's own file
 * handler (internal rewrite, so its caching, range requests and
 * purge-on-replace all still apply). R2 storage is configured with
 * publicUrl "/media", so EmDash renders these URLs itself.
 */
import type { APIRoute } from "astro";

const SAFE_KEY = /^[A-Za-z0-9._-]{1,200}$/;

export const GET: APIRoute = ({ params, rewrite }) => {
	const key = params.key ?? "";
	if (!SAFE_KEY.test(key)) return new Response("Not found", { status: 404 });
	return rewrite(`/_emdash/api/media/file/${key}`);
};
