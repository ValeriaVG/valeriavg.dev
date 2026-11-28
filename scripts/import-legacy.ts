/**
 * One-off migration: legacy Markdown posts + talks → EmDash.
 *
 *   pnpm import:legacy                      # local dev server (dev bypass auth)
 *   pnpm import:legacy --dry-run            # write converted JSON, change nothing
 *   EMDASH_TOKEN=ec_pat_… pnpm import:legacy --url https://…   # remote instance
 *   pnpm import:legacy --only talks --replace   # re-import just one collection
 *
 * Idempotent: entries whose slug already exists are skipped (pass --replace to
 * overwrite them in place). Uploaded media is not deduplicated across runs.
 */
import { mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import fm from "front-matter";
import { marked } from "marked";
import {
	EmDashClient,
	createTransport,
	csrfInterceptor,
	devBypassInterceptor,
	markdownToPortableText,
	tokenInterceptor,
	type PortableTextBlock,
} from "emdash/client";
import seed from "../seed/seed.json" with { type: "json" };

const ROOT = path.resolve(import.meta.dirname, "..");
const LEGACY = path.join(ROOT, "legacy");
const CONTENT_DIR = path.join(LEGACY, "content");

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const option = (name: string) => {
	const i = args.indexOf(`--${name}`);
	return i === -1 ? undefined : args[i + 1];
};
const BASE_URL = option("url") ?? "http://localhost:4321";
const DRY_RUN = flag("dry-run");
const REPLACE = flag("replace");
const ONLY = option("only"); // "posts" | "talks"
const TOKEN = process.env.EMDASH_TOKEN;
const OUT_DIR = path.join(ROOT, ".emdash", "import");

const client = new EmDashClient({ baseUrl: BASE_URL, token: TOKEN, devBypass: !TOKEN });
// The client has no method for entry↔term assignment, so call the REST route directly.
const http = createTransport({
	interceptors: [csrfInterceptor(), TOKEN ? tokenInterceptor(TOKEN) : devBypassInterceptor(BASE_URL)],
});

interface Frontmatter {
	id: string;
	title: string;
	date: string | Date;
	tags?: string[];
	summary?: string;
	quote?: string;
	draft?: boolean;
	dev_to?: string;
	twitter?: string;
	updatedAt?: string;
}

const warnings: string[] = [];
const warn = (msg: string) => {
	warnings.push(msg);
	console.warn(`  ⚠ ${msg}`);
};

// ---------------------------------------------------------------------------
// Markdown → Portable Text, with the raw HTML the old renderer passed through
// converted into EmDash's iframe / htmlBlock types.
// ---------------------------------------------------------------------------

/** Legacy `<!--render:X-->` component names → demo keys in plugins/site-blocks. */
const LEGACY_DEMOS: Record<string, string> = { CalendarExample: "calendar" };

type Segment = { kind: "markdown"; text: string } | { kind: "block"; block: Record<string, unknown> };

const attr = (html: string, name: string) =>
	new RegExp(`${name}="([^"]*)"`, "i").exec(html)?.[1];

function codepenBlock(html: string) {
	const user = attr(html, "data-user");
	const slug = attr(html, "data-slug-hash");
	const tab = attr(html, "data-default-tab") ?? "result";
	const height = Math.round(Number(attr(html, "data-height") ?? 400));
	return {
		_type: "iframe",
		src: `https://codepen.io/${user}/embed/${slug}?default-tab=${encodeURIComponent(tab)}`,
		title: attr(html, "data-pen-title") ?? "CodePen",
		width: 1000,
		height,
		allowFullscreen: true,
	};
}

function iframeBlock(html: string) {
	const style = attr(html, "style") ?? "";
	const height = Number(/height:\s*(\d+)px/.exec(style)?.[1] ?? attr(html, "height") ?? 500);
	return {
		_type: "iframe",
		src: attr(html, "src"),
		title: attr(html, "title") ?? "Embedded content",
		width: 1000,
		height,
		allow: attr(html, "allow"),
		allowFullscreen: true,
	};
}

/** Split a post body into Markdown runs and pre-built blocks for raw HTML outside code fences. */
function segment(body: string, slug: string): Segment[] {
	const lines = body.split("\n");
	const segments: Segment[] = [];
	let md: string[] = [];
	let inFence = false;
	const flush = () => {
		if (md.join("").trim()) segments.push({ kind: "markdown", text: md.join("\n") });
		md = [];
	};

	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
		if (inFence || !/^\s*<[a-z!]/i.test(line)) {
			md.push(line);
			continue;
		}

		// "Read more" marker from the dev.to era, rendered as nothing.
		if (/^\s*<!--\s*more\s*-->\s*$/.test(line)) continue;

		// Collapsible hint: <details><summary>…</summary> + Markdown (code fences) + </details>.
		// Kept collapsible as one inline HTML block; the inner Markdown is rendered to HTML.
		if (/^\s*<details/i.test(line)) {
			const chunk: string[] = [];
			while (i < lines.length && !/<\/details>/i.test(lines[i])) chunk.push(lines[i++]);
			flush();
			const raw = chunk.join("\n");
			const summary = /<summary>([\s\S]*?)<\/summary>/i.exec(raw)?.[1].trim() ?? "Details";
			const inner = raw.replace(/^\s*<details[^>]*>/i, "").replace(/<summary>[\s\S]*?<\/summary>/i, "");
			segments.push({
				kind: "block",
				block: { _type: "htmlBlock", html: `<details><summary>${summary}</summary>\n${marked.parse(inner.trim(), { async: false })}</details>` },
			});
			continue;
		}

		// Raw HTML block: collect until the next blank line.
		const chunk: string[] = [];
		while (i < lines.length && lines[i].trim() !== "") chunk.push(lines[i++]);
		const html = chunk.join("\n");
		flush();

		const render = /<!--\s*render:\s*([\w-]+)\s*-->/.exec(html);
		if (render) {
			// Interactive demo (legacy Hono island) → site-blocks plugin block.
			const demo = LEGACY_DEMOS[render[1]];
			if (demo) segments.push({ kind: "block", block: { _type: "interactiveDemo", demo } });
			else warn(`${slug}: unknown interactive demo "${render[1]}" dropped`);
		} else if (/class="codepen"/.test(html)) {
			segments.push({ kind: "block", block: codepenBlock(html) });
		} else if (/^\s*<iframe/i.test(html)) {
			segments.push({ kind: "block", block: iframeBlock(html) });
		} else {
			segments.push({ kind: "block", block: { _type: "htmlBlock", html, isolated: true } });
			warn(`${slug}: unrecognised raw HTML kept as an isolated HTML block: ${html.slice(0, 60)}…`);
		}
	}
	flush();
	return segments;
}

// ---------------------------------------------------------------------------
// Media
// ---------------------------------------------------------------------------

const uploaded = new Map<string, { id: string; url: string }>();

async function upload(source: string, alt: string | undefined, postDir: string) {
	const key = source.startsWith("http") ? source : path.resolve(postDir, source);
	const cached = uploaded.get(key);
	if (cached) return cached;

	let bytes: Uint8Array;
	let filename: string;
	if (source.startsWith("http")) {
		const res = await fetch(source);
		if (!res.ok) throw new Error(`Download failed (${res.status}): ${source}`);
		bytes = new Uint8Array(await res.arrayBuffer());
		const ext = (res.headers.get("content-type") ?? "image/png").split("/")[1].split(";")[0];
		const base = path.basename(new URL(source).pathname).replace(/[^\w.-]/g, "") || "image";
		filename = path.extname(base) ? base : `${base}.${ext === "jpeg" ? "jpg" : ext}`;
	} else {
		bytes = await readFile(key);
		filename = path.basename(key);
	}

	if (DRY_RUN) {
		const fake = { id: `dry-run:${filename}`, url: source };
		uploaded.set(key, fake);
		return fake;
	}
	const media = await client.mediaUpload(bytes, filename, { alt });
	const result = { id: media.id, url: media.url };
	uploaded.set(key, result);
	return result;
}

async function toPortableText(body: string, slug: string, postDir: string) {
	const blocks: PortableTextBlock[] = [];
	for (const [s, seg] of segment(body, slug).entries()) {
		const converted =
			seg.kind === "markdown" ? markdownToPortableText(seg.text) : [{ ...seg.block, _key: "b" } as PortableTextBlock];
		for (const block of converted) {
			// Keys must be unique per document; conversion restarts them per segment.
			const b = { ...block, _key: `s${s}${block._key}` } as PortableTextBlock & Record<string, any>;
			if (b._type === "image" && b.asset?.url && !b.asset._ref) {
				const media = await upload(b.asset.url, b.alt, postDir);
				b.asset = { _ref: media.id, url: media.url };
				// The legacy site served ./img.png at /<slug>/img.png; keep that URL working.
				if (b.asset.url && !String(block.asset?.url ?? "").startsWith("http")) {
					legacyMedia.set(`/${slug}/${path.basename(String((block as any).asset.url))}`, media.url);
				}
			}
			blocks.push(b);
		}
	}
	return blocks;
}

// ---------------------------------------------------------------------------
// Redirects for legacy in-post image URLs (/<slug>/<file>.png → /media/<key>)
// ---------------------------------------------------------------------------

const legacyMedia = new Map<string, string>();

/** EmDash media URL → the site's friendly /media/<key> path. */
const friendlyMediaPath = (url: string) => url.replace(/^.*\/_emdash\/api\/media\/file\//, "/media/");

async function createLegacyRedirects() {
	if (DRY_RUN || legacyMedia.size === 0) return 0;
	const list = await http.fetch(new Request(`${BASE_URL}/_emdash/api/redirects?limit=100&group=${encodeURIComponent("Legacy media")}`));
	if (!list.ok) throw new Error(`Listing redirects failed (${list.status}): ${await list.text()}`);
	const existing = new Map<string, { id: string; destination: string }>(
		((await list.json()) as { data: { items: Array<{ id: string; source: string; destination: string }> } }).data.items.map(
			(r) => [r.source, r] as const,
		),
	);
	let created = 0;
	for (const [source, url] of legacyMedia) {
		const destination = friendlyMediaPath(url);
		const current = existing.get(source);
		if (current?.destination === destination) continue;
		const res = await http.fetch(
			new Request(`${BASE_URL}/_emdash/api/redirects${current ? `/${current.id}` : ""}`, {
				method: current ? "PUT" : "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ source, destination, type: 301, groupName: "Legacy media" }),
			}),
		);
		if (!res.ok) throw new Error(`Redirect ${source} failed (${res.status}): ${await res.text()}`);
		console.log(`  ↪ ${source} → ${destination}`);
		created++;
	}
	return created;
}

// ---------------------------------------------------------------------------
// Taxonomy
// ---------------------------------------------------------------------------

const termIds = new Map<string, string>();

async function ensureTags(tags: string[]) {
	if (termIds.size === 0) {
		for (const t of (await client.terms("tag", { limit: 500 })).items) termIds.set(t.slug, t.id);
	}
	const labels = new Map(
		seed.taxonomies.find((t) => t.name === "tag")!.terms.map((t) => [t.slug, t.label] as const),
	);
	for (const tag of tags) {
		if (termIds.has(tag)) continue;
		const label = labels.get(tag) ?? tag;
		if (!labels.has(tag)) warn(`tag "${tag}" is not in seed.json, created with label "${tag}"`);
		// 1.6.0 returns { term } here despite the declared Term return type.
		const res = (await client.createTerm("tag", { slug: tag, label })) as unknown as { id?: string; term?: { id: string } };
		const id = res.id ?? res.term?.id;
		if (!id) throw new Error(`createTerm("${tag}") returned no id: ${JSON.stringify(res)}`);
		termIds.set(tag, id);
	}
	return tags.map((t) => termIds.get(t)!);
}

async function setTags(entryId: string, tags: string[]) {
	const ids = await ensureTags(tags);
	const res = await http.fetch(
		new Request(`${BASE_URL}/_emdash/api/content/posts/${entryId}/terms/tag`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ termIds: ids }),
		}),
	);
	if (!res.ok) throw new Error(`Setting tags failed (${res.status}): ${await res.text()}`);
}

// ---------------------------------------------------------------------------
// Posts
// ---------------------------------------------------------------------------

async function existingSlugs(collection: string) {
	const slugs = new Map<string, string>();
	for await (const item of client.listAll(collection, { limit: 100 })) slugs.set(item.slug!, item.id);
	return slugs;
}

/**
 * For a post that's already imported, find where its local legacy images
 * ended up (matching the Markdown image alt text to the stored image block),
 * so their old URLs can be redirected without uploading anything again.
 */
async function mapExistingImages(id: string, slug: string, body: string) {
	const local = [...body.matchAll(/!\[([^\]]*)\]\((\.\/[^)\s]+)\)/g)];
	if (!local.length || DRY_RUN) return;
	const item = (await client.get("posts", id, { raw: true })) as unknown as { data: { content?: Array<Record<string, any>> } };
	const images = (item.data.content ?? []).filter((b) => b._type === "image");
	for (const [, alt, src] of local) {
		const block = images.find((b) => b.alt === alt);
		if (block?.asset?.url) legacyMedia.set(`/${slug}/${path.basename(src)}`, block.asset.url);
		else warn(`${slug}: no stored image found for legacy ${src}`);
	}
}

async function importPosts() {
	const entries = await readdir(CONTENT_DIR);
	const existing = DRY_RUN ? new Map<string, string>() : await existingSlugs("posts");
	let created = 0;

	for (const entry of entries.sort()) {
		const isDir = (await stat(path.join(CONTENT_DIR, entry))).isDirectory();
		if (!isDir && !entry.endsWith(".md")) continue;
		const slug = entry.replace(/\.md$/, "");
		const file = isDir ? path.join(CONTENT_DIR, entry, "index.md") : path.join(CONTENT_DIR, entry);
		const postDir = isDir ? path.join(CONTENT_DIR, entry) : CONTENT_DIR;
		const { attributes: meta, body } = fm<Frontmatter>(await readFile(file, "utf8"));

		console.log(`• ${slug}`);
		const existingId = existing.get(slug);
		if (existingId && !REPLACE) {
			console.log("  exists, skipped");
			await mapExistingImages(existingId, slug, body);
			continue;
		}

		const content = await toPortableText(body, slug, postDir);
		const date = new Date(meta.date).toISOString();
		const data: Record<string, unknown> = {
			title: meta.title,
			excerpt: meta.summary?.trim(),
			content,
			quote: meta.quote,
			dev_to: meta.dev_to,
			twitter: meta.twitter ? String(meta.twitter) : undefined,
			legacy_id: meta.id,
		};

		// Quote image: the legacy build already rendered these with lib/og.ts.
		if (meta.quote) {
			const png = path.join(LEGACY, "build", "og", `${slug}.png`);
			const exists = await stat(png).catch(() => null);
			if (exists) {
				const media = await upload(png, `Quote: ${meta.quote}`, postDir);
				data.featured_image = { id: media.id, src: media.url, alt: `Quote: ${meta.quote}`, width: 1200, height: 630 };
			} else warn(`${slug}: has a quote but no legacy/build/og/${slug}.png (run the legacy build first)`);
		}

		if (DRY_RUN) {
			await mkdir(OUT_DIR, { recursive: true });
			await writeFile(path.join(OUT_DIR, `${slug}.json`), JSON.stringify({ slug, date, tags: meta.tags, data }, null, 2));
			created++;
			continue;
		}

		// The API only creates drafts; publishing afterwards records the original date.
		const id = existingId
			? (await client.update("posts", existingId, { data, publishedAt: meta.draft ? null : date, overrideLock: true })).id
			: (await client.create("posts", { data, slug, createdAt: date })).id;
		if (!meta.draft) await client.publish("posts", id, { publishedAt: date, overrideLock: true });
		if (meta.tags?.length) await setTags(id, meta.tags);
		created++;
	}
	return created;
}

// ---------------------------------------------------------------------------
// Talks
// ---------------------------------------------------------------------------

const isLocalPdf = (href: string) => href.startsWith("/") && href.endsWith(".pdf");

async function importTalks() {
	const { talks } = await import("../legacy/src/lib/talks.ts");
	const existing = DRY_RUN ? new Map<string, string>() : await existingSlugs("talks");
	let created = 0;

	for (const talk of talks) {
		console.log(`• talk: ${talk.id}`);
		const existingId = existing.get(talk.id);
		if (existingId && !REPLACE) {
			console.log("  exists, skipped");
			continue;
		}
		const data: Record<string, unknown> = {
			title: talk.title,
			talk_type: talk.type,
			venue: talk.venue,
			date: talk.date,
			external_url: talk.externalUrl,
			// Local slide PDFs (/talks/*.pdf) move to the media library (slides field).
			links: (talk.links ?? []).filter((l) => !isLocalPdf(l.href)).map((l) => ({ label: l.label, href: l.href })),
		};
		const slides = (talk.links ?? []).find((l) => isLocalPdf(l.href));
		if (slides) {
			const media = await upload(path.join(LEGACY, "static", slides.href), `${talk.title} (slides)`, LEGACY);
			data.slides = { id: media.id, url: media.url, filename: path.basename(slides.href), mimeType: "application/pdf" };
		}
		if (talk.image) {
			const media = await upload(path.join(LEGACY, "static", talk.image), talk.title, LEGACY);
			data.image = { id: media.id, src: media.url, alt: talk.title };
		}
		if (DRY_RUN) {
			await mkdir(OUT_DIR, { recursive: true });
			await writeFile(path.join(OUT_DIR, `talk-${talk.id}.json`), JSON.stringify(data, null, 2));
		} else {
			const id = existingId
				? (await client.update("talks", existingId, { data, overrideLock: true })).id
				: (await client.create("talks", { data, slug: talk.id })).id;
			await client.publish("talks", id, { publishedAt: new Date(talk.date).toISOString(), overrideLock: true });
		}
		created++;
	}
	return created;
}

console.log(`${DRY_RUN ? "[dry run] " : ""}Importing into ${BASE_URL}\n`);
const posts = ONLY === "talks" ? 0 : await importPosts();
const talks = ONLY === "posts" ? 0 : await importTalks();
const redirects = await createLegacyRedirects();
console.log(`\nDone: ${posts} posts, ${talks} talks, ${uploaded.size} media files, ${redirects} redirects.`);
if (warnings.length) console.log(`\n${warnings.length} warning(s):\n${warnings.map((w) => `- ${w}`).join("\n")}`);
