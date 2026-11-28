/** Markdown version of a post at /:slug.md (also served for Accept: text/markdown, see middleware). */
import type { APIRoute } from "astro";
import { markdownHeaders, postMarkdown } from "../lib/agents";

export const GET: APIRoute = async ({ params, url, cache }) => {
	const { markdown, cacheHint } = await postMarkdown(params.slug ?? "", url.origin);
	if (cache?.enabled) cache.set(cacheHint);
	if (!markdown) return new Response("# Not found\n", { status: 404, headers: markdownHeaders() });
	return new Response(markdown, { headers: markdownHeaders() });
};
