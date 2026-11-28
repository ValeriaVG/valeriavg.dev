/** MCP Server Card (SEP-1649) describing the public read-only MCP server at /mcp. */
import type { APIRoute } from "astro";
import { MCP_SERVER_INFO, MCP_TOOLS } from "../../../lib/mcp";

export const GET: APIRoute = ({ url }) =>
	Response.json(
		{
			serverInfo: MCP_SERVER_INFO,
			description: "Read-only access to Valeria Viana Gusmao's articles: search, list and read posts as Markdown.",
			endpoint: `${url.origin}/mcp`,
			transport: { type: "streamable-http", url: `${url.origin}/mcp` },
			capabilities: { tools: { listChanged: false }, resources: {}, prompts: {} },
			tools: MCP_TOOLS.map(({ name, description }) => ({ name, description })),
			authentication: { required: false },
		},
		{ headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" } },
	);
