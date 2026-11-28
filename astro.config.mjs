import cloudflare from "@astrojs/cloudflare";
import { cacheCloudflare } from "@astrojs/cloudflare/cache";
import preact from "@astrojs/preact";
import react from "@astrojs/react";
import { siteBlocks } from "@valeriavg/site-blocks";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { cloudflareEmail } from "@emdash-cms/cloudflare/plugins";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

const DAY = 86_400;

export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	// Edge caching: a hit never runs the Worker. EmDash purges these tags when
	// content is published, so long lifetimes still update within seconds.
	// Every public route gets an explicit rule (see EmDash "Route Caching").
	cache: { provider: cacheCloudflare() },
	routeRules: {
		// Pages (home included) can embed article and engagement lists.
		"/": { maxAge: DAY, swr: DAY, tags: ["pages", "posts", "talks", "all"] },
		"/[slug]": { maxAge: DAY, swr: DAY, tags: ["posts", "all"] },
		"/blog/[...page]": { maxAge: DAY, swr: DAY, tags: ["posts", "all"] },
		"/tags/[tag]/[...page]": { maxAge: DAY, swr: DAY, tags: ["posts", "emdash:taxonomy:tag", "all"] },
		"/pages/[slug]": { maxAge: DAY, swr: DAY, tags: ["pages", "posts", "talks", "all"] },
		"/og/[slug].png": { maxAge: DAY, swr: DAY, tags: ["posts", "all"] },
		"/feed.xml": { maxAge: DAY, swr: DAY, tags: ["posts", "all"] },
		"/sitemap.xml": { maxAge: DAY, swr: DAY, tags: ["posts", "pages", "all"] },
		"/sitemap-[collection].xml": { maxAge: DAY, swr: DAY, tags: ["posts", "pages", "all"] },
		"/sitemap-pages.xml": { maxAge: DAY, swr: DAY, tags: ["posts", "pages", "all"] },
		"/sitemap-posts.xml": { maxAge: DAY, swr: DAY, tags: ["posts", "all"] },
	},
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		// Admin UI is React; interactive post demos are Preact islands.
		react({ exclude: ["**/src/demos/**/*.tsx"] }),
		preact({ include: ["**/src/demos/**/*.tsx"] }),
		emdash({
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			// Media is served at /media/<key> (src/pages/media/[...key].ts) instead
			// of EmDash's internal /_emdash/api/media/file/<key>.
			storage: r2({ binding: "MEDIA", publicUrl: "/media" }),
			plugins: [
				siteBlocks(),
				// Magic links, invites, account recovery. Sends through Cloudflare
				// Email Sending (send_email binding "EMAIL" in wrangler.jsonc); the
				// sender domain must be onboarded in the Cloudflare dashboard first.
				cloudflareEmail({
					from: { email: "cms@mail.valeriavg.dev", name: "ValeriaVG" },
					replyTo: "mail@valeriavg.dev",
				}),
			],
			// Recommended with route caching: the edit pill loads client-side,
			// so cached pages stay identical for every visitor.
			toolbar: "client",
			// Admin UI uses system fonts: no Google Fonts download at build time
			// (it made CI builds flaky), matching the public site's font stack.
			fonts: false,
		}),
	],
	devToolbar: { enabled: false },
});
