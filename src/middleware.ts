import { defineMiddleware } from "astro:middleware";

/**
 * Match the legacy site: public URLs with a trailing slash redirect to the
 * slash-less URL (/simplicity-police/ → /simplicity-police). EmDash's own
 * routes (/_emdash, /_astro, /_image) are left alone. Redirects opt out of
 * the route cache, as EmDash's docs require for middleware redirects.
 */
export const onRequest = defineMiddleware((context, next) => {
	const { pathname, search } = context.url;
	if (pathname.length > 1 && pathname.endsWith("/") && !pathname.startsWith("/_")) {
		// Collapse leading slashes so "//evil.com/" can't become a
		// protocol-relative redirect to another site, and only redirect
		// within this origin.
		const target = new URL("/" + pathname.replace(/^[/\\]+/, "").replace(/\/+$/, "") + search, context.url.origin);
		if (target.origin !== context.url.origin) return next();
		context.cache?.set(false);
		return context.redirect(target.pathname + target.search, 301);
	}
	return next();
});
