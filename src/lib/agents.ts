/**
 * Agent-facing helpers: Markdown versions of pages, site search, and the
 * discovery metadata advertised in HTML (<meta name="agent:*">), Markdown
 * front matter, HTTP Link headers, robots.txt and /.well-known.
 */
import { getEmDashEntry, getSeoMeta, search } from "emdash";
import { portableTextToMarkdown } from "emdash/client";
import { getHome } from "./home";
import { HOME_DESCRIPTION } from "./home-defaults";
import { getPublishedPosts } from "./posts";
import { getTalks, formatTalkDate } from "./talks";
import { AUTHOR_NAME, CONTENT_LICENSE, SITE_NAME, SITE_URL, mediaUrl } from "./site";

/** robots.txt + response header: AI training, search and AI input all allowed. */
export const CONTENT_SIGNAL = "ai-train=yes, search=yes, ai-input=yes";

export const AGENT_INSTRUCTIONS =
	"Search this site with the endpoint below instead of crawling pages; results come back as Markdown with links. " +
	"Any page is also available as Markdown: request it with Accept: text/markdown or append .md to a post URL.";

export const searchEndpoint = (origin: string) => `${origin}/.well-known/search?q={query}`;
export const SEARCH_DOCS = "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/";

const yaml = (value: string) => JSON.stringify(value); // JSON strings are valid YAML scalars

/** YAML front matter shared by every Markdown response. */
function frontMatter(fields: Record<string, string | string[] | undefined>, origin: string) {
	const lines = ["---"];
	for (const [key, value] of Object.entries(fields)) {
		if (value === undefined || value === "" || (Array.isArray(value) && !value.length)) continue;
		lines.push(Array.isArray(value) ? `${key}: [${value.map(yaml).join(", ")}]` : `${key}: ${yaml(value)}`);
	}
	lines.push(
		"agent:",
		`  instructions: ${yaml(AGENT_INSTRUCTIONS)}`,
		`  endpoint: ${yaml(searchEndpoint(origin))}`,
		"  method: GET",
		`  documentation: ${yaml(SEARCH_DOCS)}`,
		"---",
		"",
	);
	return lines.join("\n");
}

const decodeEntities = (s: string) =>
	s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");

/**
 * HTML blocks as Portable Text code/paragraph blocks. The posts use them for
 * collapsible hints: <details><summary>…</summary><pre><code class="language-x">…
 * becomes a bold summary line followed by its code block.
 */
function htmlBlockToMarkdown(html: string) {
	const summary = /<summary>([\s\S]*?)<\/summary>/i.exec(html)?.[1];
	const blocks: Array<Record<string, unknown>> = [];
	if (summary) {
		const label = decodeEntities(summary.replace(/<[^>]+>/g, "")).trim();
		blocks.push({ _type: "block", style: "normal", children: [{ _type: "span", marks: ["strong"], text: label }] });
	}
	for (const [, lang, code] of html.matchAll(/<pre><code(?: class="language-([\w-]+)")?>([\s\S]*?)<\/code><\/pre>/gi)) {
		blocks.push({ _type: "code", language: lang, code: decodeEntities(code).replace(/\n$/, "") });
	}
	if (!blocks.length) {
		const text = decodeEntities(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
		if (text) blocks.push({ _type: "block", style: "normal", children: [{ _type: "span", text }] });
	}
	return blocks;
}

/** Portable Text → Markdown, with the site's custom blocks given readable stand-ins. */
function contentToMarkdown(content: unknown[], origin: string) {
	const blocks = (content as Array<Record<string, any>>).flatMap((b) => {
		if (b._type === "interactiveDemo")
			return { _type: "block", style: "normal", children: [{ _type: "span", text: `Interactive demo: ${b.demo} (open the page in a browser to try it).` }] };
		if (b._type === "iframe")
			return { _type: "block", style: "normal", markDefs: [{ _key: "l", _type: "link", href: b.src }], children: [{ _type: "span", marks: ["l"], text: `Embedded: ${b.title ?? b.src}` }] };
		if (b._type === "htmlBlock") return htmlBlockToMarkdown(String(b.html ?? ""));
		if (b._type === "image" && b.asset?.url?.startsWith("/")) return { ...b, asset: { ...b.asset, url: origin + b.asset.url.replace("/_emdash/api/media/file/", "/media/") } };
		return b;
	});
	return portableTextToMarkdown(blocks as never);
}

/** Markdown for a published post, or null. */
export async function postMarkdown(slug: string, origin: string) {
	const { entry, cacheHint } = await getEmDashEntry("posts", slug);
	if (!entry?.data.publishedAt) return { markdown: null, cacheHint };
	const image = mediaUrl(entry.data.featured_image);
	const tags = (entry.data.terms?.tag ?? []).map((t) => t.slug);
	const markdown =
		frontMatter(
			{
				title: entry.data.title,
				description: entry.data.excerpt?.trim(),
				image: image ? `${origin}/og/${slug}.png` : undefined,
				url: `${SITE_URL}/${slug}`,
				author: AUTHOR_NAME,
				license: `${CONTENT_LICENSE.id} (${CONTENT_LICENSE.url})`,
				attribution: CONTENT_LICENSE.attribution,
				published: entry.data.publishedAt.toISOString(),
				tags,
			},
			origin,
		) +
		`# ${entry.data.title}\n\n` +
		contentToMarkdown(entry.data.content ?? [], origin) +
		"\n";
	return { markdown, cacheHint };
}

/**
 * Page content (rich text + page blocks) as Markdown. Article lists include
 * every matching post, not just the block's count: for agents the home page
 * is the site index.
 */
async function pageToMarkdown(content: unknown[], origin: string) {
	const out: string[] = [];
	let run: unknown[] = [];
	const flush = () => {
		if (run.length) out.push(contentToMarkdown(run, origin).trim());
		run = [];
	};
	const abs = (url?: string) => (url?.startsWith("/") ? origin + url.replace("/_emdash/api/media/file/", "/media/") : url);
	for (const b of content as Array<Record<string, any>>) {
		switch (b._type) {
			case "hero": {
				flush();
				const text = String(b.text ?? "").split("\n").map((l) => l.trim()).filter(Boolean).join(" ");
				out.push([b.eyebrow?.trim(), text].filter(Boolean).join("\n\n"));
				break;
			}
			case "postList": {
				flush();
				const { posts } = await getPublishedPosts({ tag: b.tag?.trim() || undefined });
				out.push(
					[`## ${b.title || "Articles"}`, "", ...posts.map((p) => `- [${p.title}](${SITE_URL}/${p.slug}) (${p.date.toISOString().slice(0, 10)}): ${p.summary.trim()}`)].join("\n"),
				);
				break;
			}
			case "talkList": {
				flush();
				const { talks } = await getTalks();
				const items = talks.map((t) => {
					const links = t.links.map((l) => `[${l.label}](${abs(l.href)})`).join(", ");
					return `- **${t.title}**, ${t.type} at ${t.venue}, ${formatTalkDate(t.date)}${links ? `. ${links}` : ""}`;
				});
				out.push([`## ${b.title || "Speaking"}`, "", ...(b.intro ? [b.intro, ""] : []), ...items].join("\n"));
				break;
			}
			case "newsletter":
				flush();
				break; // a form: nothing to read
			default:
				run.push(b);
		}
	}
	flush();
	return out.filter(Boolean).join("\n\n");
}

/** Markdown for the home page: who Valeria is, every post, and talks. */
export async function homeMarkdown(origin: string) {
	const { entry, title, content, cacheHint } = await getHome();
	const markdown = [
		frontMatter(
			{
				title: `${title} - ${SITE_NAME}`,
				description: (entry && getSeoMeta(entry, { defaultDescription: HOME_DESCRIPTION }).description) || HOME_DESCRIPTION,
				image: `${origin}/valeria.png`,
				url: `${SITE_URL}/`,
			},
			origin,
		),
		`# ${title}`,
		"",
		await pageToMarkdown(content, origin),
		"",
		`Feed: ${SITE_URL}/feed.xml`,
		"",
	];
	return { markdown: markdown.join("\n"), cacheHint };
}

/** Search published posts and render results as Markdown (Search for Agents). */
export async function searchMarkdown(query: string, origin: string, limit = 10) {
	const q = query.trim().slice(0, 200);
	if (!q) return { status: 400, markdown: "# Search\n\nPass a query: `/.well-known/search?q=your+question`\n" };
	const [{ items }, { posts }] = await Promise.all([
		search(q, { collections: ["posts"], status: "published", limit: Math.min(Math.max(limit, 1), 25) }),
		getPublishedPosts(),
	]);
	// The search index's title can differ from the post's; prefer the real one.
	const titles = new Map(posts.map((p) => [p.slug, p.title]));
	const strip = (s = "") => s.replace(/<\/?mark>/g, "**").replace(/<[^>]+>/g, "");
	const body = items.length
		? items.map((r, i) => `## ${i + 1}. [${titles.get(r.slug ?? "") ?? r.title ?? r.slug}](${SITE_URL}/${r.slug})\n\nSource: ${SITE_URL}/${r.slug} (Markdown: ${origin}/${r.slug}.md)\nRelevance: ${r.score.toFixed(3)}\n\n${strip(r.snippet)}\n`).join("\n")
		: "No matching articles.\n";
	return { status: 200, markdown: `# Search results for "${q}"\n\n${body}`, items };
}

/** Headers for every Markdown response (matches Cloudflare's Markdown for Agents). */
export const markdownHeaders = (extra: Record<string, string> = {}) => ({
	"Content-Type": "text/markdown; charset=utf-8",
	Vary: "Accept",
	"Content-Signal": CONTENT_SIGNAL,
	"Access-Control-Allow-Origin": "*",
	...extra,
});

/** The site's one Agent Skill: how to search and read valeriavg.dev. */
export const SEARCH_SKILL = `---
name: search-valeriavg-dev
description: Search and read articles on valeriavg.dev (Valeria Viana Gusmao's blog on engineering leadership, web development and AI-assisted development).
---

# Search and read valeriavg.dev

- Search: \`GET https://valeriavg.dev/.well-known/search?q=<query>\` returns Markdown results with links and relevance scores.
- Read any article as Markdown: request its URL with \`Accept: text/markdown\`, or append \`.md\` (e.g. \`https://valeriavg.dev/simplicity-police.md\`).
- Overview of all articles and talks: \`https://valeriavg.dev/index.md\`.
- MCP (Streamable HTTP, read-only): \`https://valeriavg.dev/mcp\` with tools \`search_posts\`, \`list_posts\` and \`get_post\`.
- Feed: \`https://valeriavg.dev/feed.xml\` (Atom).

Content-Signal: ${CONTENT_SIGNAL}.
`;
