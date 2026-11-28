/** Site identity, ported from the pre-CMS site's src/core/meta.tsx and theme/Layout.tsx. */
export const SITE_NAME = "ValeriaVG";
export const SITE_URL = "https://valeriavg.dev";
export const AUTHOR_NAME = "Valeria Viana Gusmao";
export const AUTHOR_EMAIL = "mail@valeriavg.dev";
export const DEFAULT_IMAGE = `${SITE_URL}/valeria.png`;
export const GA_ID = "G-0K48DBJ4GD";

/** Articles are CC BY 4.0: free to share and adapt, with credit. (Code is MIT; see README.) */
export const CONTENT_LICENSE = {
	id: "CC-BY-4.0",
	name: "CC BY 4.0",
	url: "https://creativecommons.org/licenses/by/4.0/",
	attribution: "Credit Valeria Viana Gusmao and link to the original article.",
};
export const GITHUB_URL = "https://github.com/ValeriaVG";
export const LINKEDIN_URL = "https://www.linkedin.com/in/valeria-viana-gusmao-80b210b6/";

/** Canonical @id anchors for the site-wide schema.org graph. */
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PERSON_ID = `${SITE_URL}/#person`;

/** Evolution Exchange Nordics, the podcast Valeria appears on as a panelist. */
export const PODCAST_URL = "https://shows.acast.com/evolution-exchange-nordics-podcast";
export const JOB_TITLE = "Head of Web at Strawberry · CTO at Fynn";

/** The site's author and publisher: every page's graph includes this node. */
export const personNode = {
	"@type": "Person",
	"@id": PERSON_ID,
	name: AUTHOR_NAME,
	url: SITE_URL,
	image: DEFAULT_IMAGE,
	jobTitle: JOB_TITLE,
	sameAs: [GITHUB_URL, LINKEDIN_URL, PODCAST_URL],
};

export const websiteNode = {
	"@type": "WebSite",
	"@id": WEBSITE_ID,
	url: SITE_URL,
	name: SITE_NAME,
	description: "Writing on engineering leadership, AI-assisted development and building web software, from 18+ years in tech.",
	inLanguage: "en",
	publisher: { "@id": PERSON_ID },
};

/** One schema.org graph for a page: WebSite + Person, plus the page's own nodes. */
export const siteGraph = (nodes: object[] = []) => ({
	"@context": "https://schema.org",
	"@graph": [websiteNode, personNode, ...nodes],
});

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Oct 20, 2024": the article/list date format. */
export const shortDate = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;

/** "October 20, 2024": the home page date format. */
export const longDate = (d: Date) =>
	d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** JSON for a <script type="application/ld+json">, safe against "</script>" in values. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

/** URL of an EmDash image/file field value ({ id, src?, url?, meta.storageKey? }). */
export function mediaUrl(img: unknown): string | undefined {
	if (!img || typeof img !== "object") return undefined;
	const i = img as { src?: string; url?: string; id?: string; meta?: { storageKey?: string } };
	const key = i.meta?.storageKey;
	if (key) return `/media/${encodeURIComponent(key)}`;
	const url = i.src ?? i.url;
	// Older values may carry EmDash's internal URL; serve them from /media too.
	if (url?.startsWith("/_emdash/api/media/file/")) return url.replace("/_emdash/api/media/file/", "/media/");
	return url ?? (i.id ? `/media/${encodeURIComponent(i.id)}` : undefined);
}

/** Storage keys EmDash generates: ULID + extension. Anything else is rejected. */
const SAFE_MEDIA_KEY = /^[A-Za-z0-9._-]{1,200}$/;

/**
 * Internal EmDash file route for a site media URL ("/media/<key>"), or
 * undefined when the key isn't a plain storage key (no "/", "..", "%" or
 * other characters that could steer an internal rewrite elsewhere).
 */
export function internalMediaPath(url: string | undefined): string | undefined {
	if (!url?.startsWith("/media/")) return undefined;
	let key: string;
	try {
		key = decodeURIComponent(url.slice("/media/".length));
	} catch {
		return undefined;
	}
	if (!SAFE_MEDIA_KEY.test(key) || key.includes("..")) return undefined;
	return `/_emdash/api/media/file/${key}`;
}
