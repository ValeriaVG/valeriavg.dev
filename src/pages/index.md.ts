/** Markdown version of the home page (also served for "/" with Accept: text/markdown). */
import type { APIRoute } from "astro";
import { homeMarkdown, markdownHeaders } from "../lib/agents";

export const GET: APIRoute = async ({ url, cache }) => {
	const { markdown, cacheHint } = await homeMarkdown(url.origin);
	if (cache?.enabled) cache.set(cacheHint);
	return new Response(markdown, { headers: markdownHeaders() });
};
