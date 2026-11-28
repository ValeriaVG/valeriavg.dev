/**
 * Minimal public MCP server (Streamable HTTP, stateless JSON responses) for
 * agents: read-only access to published posts. EmDash's own MCP server
 * (/_emdash/api/mcp) is the authenticated one for managing the site.
 */
import { getPublishedPosts } from "./posts";
import { postMarkdown, searchMarkdown } from "./agents";
import { SITE_URL } from "./site";

export const MCP_SERVER_INFO = { name: "valeriavg-dev", title: "valeriavg.dev articles", version: "1.0.0" };
const PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];

export const MCP_TOOLS = [
	{
		name: "search_posts",
		description: "Full-text search over Valeria Viana Gusmao's published articles. Returns Markdown results with links, snippets and relevance.",
		inputSchema: {
			type: "object",
			properties: {
				query: { type: "string", description: "What to search for" },
				limit: { type: "integer", minimum: 1, maximum: 25, default: 10 },
			},
			required: ["query"],
		},
		annotations: { readOnlyHint: true, openWorldHint: false },
	},
	{
		name: "list_posts",
		description: "List all published articles, newest first, with slug, title, date, tags and summary.",
		inputSchema: { type: "object", properties: {} },
		annotations: { readOnlyHint: true, openWorldHint: false },
	},
	{
		name: "get_post",
		description: "Get one article as Markdown (with YAML front matter) by its slug, e.g. \"simplicity-police\".",
		inputSchema: { type: "object", properties: { slug: { type: "string" } }, required: ["slug"] },
		annotations: { readOnlyHint: true, openWorldHint: false },
	},
] as const;

type JsonRpcRequest = { jsonrpc: "2.0"; id?: string | number | null; method: string; params?: Record<string, any> };
const text = (t: string, isError = false) => ({ content: [{ type: "text", text: t }], ...(isError ? { isError: true } : {}) });

async function callTool(name: string, args: Record<string, any>, origin: string) {
	if (name === "search_posts") {
		const { markdown } = await searchMarkdown(String(args.query ?? ""), origin, Number(args.limit ?? 10));
		return text(markdown);
	}
	if (name === "list_posts") {
		const { posts } = await getPublishedPosts();
		return text(
			posts
				.map((p) => `- ${p.slug}: "${p.title}" (${p.date.toISOString().slice(0, 10)}) [${p.tags.map((t) => t.slug).join(", ")}] ${SITE_URL}/${p.slug}\n  ${p.summary.trim()}`)
				.join("\n"),
		);
	}
	if (name === "get_post") {
		const slug = String(args.slug ?? "").replace(/^\/+|\.md$/g, "");
		const { markdown } = await postMarkdown(slug, origin);
		return markdown ? text(markdown) : text(`No published post with slug "${slug}". Use list_posts or search_posts.`, true);
	}
	return null;
}

/** Handle one JSON-RPC message; returns undefined for notifications. */
export async function handleMcpMessage(msg: JsonRpcRequest, origin: string) {
	const reply = (result: unknown) => ({ jsonrpc: "2.0", id: msg.id ?? null, result });
	const error = (code: number, message: string) => ({ jsonrpc: "2.0", id: msg.id ?? null, error: { code, message } });
	if (msg?.jsonrpc !== "2.0" || typeof msg.method !== "string") return error(-32600, "Invalid Request");
	const isNotification = msg.id === undefined;

	switch (msg.method) {
		case "initialize": {
			const requested = msg.params?.protocolVersion;
			return reply({
				protocolVersion: PROTOCOL_VERSIONS.includes(requested) ? requested : PROTOCOL_VERSIONS[0],
				capabilities: { tools: { listChanged: false } },
				serverInfo: MCP_SERVER_INFO,
				instructions: "Read-only access to valeriavg.dev articles. Use search_posts to find articles, get_post to read one as Markdown.",
			});
		}
		case "ping":
			return reply({});
		case "tools/list":
			return reply({ tools: MCP_TOOLS });
		case "tools/call": {
			const result = await callTool(String(msg.params?.name), msg.params?.arguments ?? {}, origin);
			return result ? reply(result) : error(-32602, `Unknown tool: ${msg.params?.name}`);
		}
		default:
			if (isNotification) return undefined; // e.g. notifications/initialized
			return error(-32601, `Method not found: ${msg.method}`);
	}
}
