/**
 * Search for Agents: GET /.well-known/search?q=… or HTTP QUERY with the query
 * as text/plain or {"q": …} JSON. Returns Markdown results with source links
 * and relevance scores (EmDash full-text search over published posts).
 */
import type { APIRoute } from "astro";
import { markdownHeaders, searchMarkdown } from "../../lib/agents";

async function queryFrom(request: Request, url: URL) {
	if (request.method === "GET" || request.method === "HEAD") return url.searchParams.get("q") ?? "";
	const type = request.headers.get("content-type") ?? "";
	const body = (await request.text()).slice(0, 2000);
	if (type.includes("application/json")) {
		try {
			return String((JSON.parse(body) as { q?: unknown }).q ?? "");
		} catch {
			return "";
		}
	}
	return body;
}

export const ALL: APIRoute = async ({ request, url }) => {
	if (!["GET", "HEAD", "QUERY", "POST"].includes(request.method)) {
		return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD, QUERY, POST", "Accept-Query": "text/plain, application/json" } });
	}
	const limit = Number(url.searchParams.get("limit") ?? 10) || 10;
	const { status, markdown } = await searchMarkdown(await queryFrom(request, url), url.origin, limit);
	return new Response(request.method === "HEAD" ? null : markdown, { status, headers: markdownHeaders({
			"Cache-Control": "public, max-age=300",
			// Advertises HTTP QUERY support and the accepted body types
			"Accept-Query": "text/plain, application/json",
		}) });
};
