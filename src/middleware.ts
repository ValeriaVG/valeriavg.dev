import { defineMiddleware } from "astro:middleware";
import { CONTENT_SIGNAL } from "./lib/agents";
import { SITE_URL } from "./lib/site";

const SITE_HOST = new URL(SITE_URL).host;

/** Old URLs that still get requested, with or without a trailing slash. */
const REDIRECTS: Record<string, string> = {
	"/index.xml": "/feed.xml", // the pre-2024 RSS feed URL
	"/grounded-ai": "/", // the book's landing page, removed 2026-10-16
};

/** One year; no includeSubDomains, so other subdomains are left alone. */
const HSTS = "max-age=31536000";

/** Top-level paths that aren't posts, so never rewritten to /<slug>.md. */
const NOT_POSTS = new Set(["blog", "tags", "pages", "media", "og", "mcp", "feed", "search"]);

/** q-value of a media type in an Accept header (0 when absent). */
function quality(accept: string, type: string) {
	let best = 0;
	for (const part of accept.split(",")) {
		const [media, ...params] = part.trim().split(";").map((s) => s.trim());
		if (media !== type) continue;
		const q = params.find((p) => p.startsWith("q="));
		best = Math.max(best, q ? Number(q.slice(2)) || 0 : 1);
	}
	return best;
}

/** The Markdown twin of a page path, or undefined when there is none. */
function markdownPath(pathname: string) {
	if (pathname === "/") return "/index.md";
	const slug = /^\/([a-z0-9-]+)$/.exec(pathname)?.[1];
	return slug && !NOT_POSTS.has(slug) ? `/${slug}.md` : undefined;
}

export const onRequest = defineMiddleware(async (context, next) => {
	const { pathname, search } = context.url;

	// Plain-HTTP requests to the live site: one 301 to the HTTPS URL. (The
	// zone's "Always Use HTTPS" setting does this before the cache; this
	// covers it being off.)
	if (context.url.protocol === "http:" && context.url.host === SITE_HOST) {
		context.cache?.set(false);
		return context.redirect(`https://${SITE_HOST}${pathname}${search}`, 301);
	}

	const moved = REDIRECTS[pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname];
	if (moved) {
		context.cache?.set(false);
		return context.redirect(moved, 301);
	}

	// Match the legacy site: /some-path/ → /some-path. Leading slashes are
	// collapsed so "//evil.com/" can't become a protocol-relative redirect,
	// and only same-origin targets are allowed. EmDash routes (/_…) untouched.
	if (pathname.length > 1 && pathname.endsWith("/") && !pathname.startsWith("/_")) {
		const target = new URL("/" + pathname.replace(/^[/\\]+/, "").replace(/\/+$/, "") + search, context.url.origin);
		if (target.origin !== context.url.origin) return next();
		context.cache?.set(false);
		return context.redirect(target.pathname + target.search, 301);
	}

	// Markdown for Agents: Accept: text/markdown (preferred over HTML) gets
	// the page's Markdown twin. Its own URL (/slug.md) keeps caching separate.
	const md = markdownPath(pathname);
	const accept = context.request.headers.get("accept") ?? "";
	if (md && quality(accept, "text/markdown") > 0 && quality(accept, "text/markdown") >= quality(accept, "text/html")) {
		context.cache?.set(false);
		const response = await context.rewrite(md);
		response.headers.set("Vary", "Accept");
		return response;
	}

	const response = await next();
	if (!pathname.startsWith("/_") && (response.headers.get("content-type") ?? "").startsWith("text/html")) {
		const links = [
			...(md ? [`<${md}>; rel="alternate"; type="text/markdown"`] : []),
			`</feed.xml>; rel="alternate"; type="application/atom+xml"; title="ValeriaVG"`,
			`</sitemap.xml>; rel="sitemap"; type="application/xml"`,
			`</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"`,
			`</.well-known/agent-skills/index.json>; rel="describedby"; type="application/json"`,
		];
		response.headers.append("Link", links.join(", "));
		response.headers.set("Vary", "Accept");
		response.headers.set("Content-Signal", CONTENT_SIGNAL);
		if (context.url.protocol === "https:" && context.url.host === SITE_HOST) {
			response.headers.set("Strict-Transport-Security", HSTS);
		}
	}
	return response;
});
