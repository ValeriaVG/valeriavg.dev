/**
 * Public read-only MCP endpoint (Streamable HTTP, stateless): POST JSON-RPC
 * messages, get JSON responses. No sessions, no auth, published content only.
 */
import type { APIRoute } from "astro";
import { handleMcpMessage } from "../lib/mcp";

const CORS = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id",
	"Access-Control-Allow-Methods": "POST, OPTIONS",
};

export const OPTIONS: APIRoute = () => new Response(null, { status: 204, headers: CORS });

// Stateless server: no server-initiated stream and no sessions to delete.
export const GET: APIRoute = () => new Response("Use POST (MCP Streamable HTTP)", { status: 405, headers: { ...CORS, Allow: "POST, OPTIONS" } });

export const POST: APIRoute = async ({ request, url, cache }) => {
	cache?.set(false);
	let body: unknown;
	try {
		const raw = await request.text();
		if (raw.length > 64_000) throw new Error("too large");
		body = JSON.parse(raw);
	} catch {
		return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400, headers: CORS });
	}
	const messages = Array.isArray(body) ? body.slice(0, 20) : [body];
	const replies = (await Promise.all(messages.map((m) => handleMcpMessage(m as never, url.origin)))).filter(Boolean);
	if (!replies.length) return new Response(null, { status: 202, headers: CORS });
	return Response.json(Array.isArray(body) ? replies : replies[0], { headers: CORS });
};
