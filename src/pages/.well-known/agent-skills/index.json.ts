/** Agent Skills discovery index (cloudflare/agent-skills-discovery-rfc v0.2.0). */
import type { APIRoute } from "astro";
import { SEARCH_SKILL } from "../../../lib/agents";

async function sha256(text: string) {
	const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
	return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export const GET: APIRoute = async () =>
	Response.json(
		{
			$schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
			skills: [
				{
					name: "search-valeriavg-dev",
					type: "skill-md",
					description:
						"Search and read articles on valeriavg.dev (Valeria Viana Gusmao's blog on engineering leadership, web development and AI-assisted development).",
					url: "/.well-known/agent-skills/search-valeriavg-dev/SKILL.md",
					digest: `sha256:${await sha256(SEARCH_SKILL)}`,
				},
			],
		},
		{ headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" } },
	);
