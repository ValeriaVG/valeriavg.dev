import type { APIRoute } from "astro";
import { SEARCH_SKILL } from "../../../../lib/agents";

export const GET: APIRoute = () =>
	new Response(SEARCH_SKILL, { headers: { "Content-Type": "text/markdown; charset=utf-8", "Access-Control-Allow-Origin": "*" } });
