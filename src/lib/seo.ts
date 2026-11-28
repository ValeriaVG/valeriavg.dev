/** Search-engine helpers: meta descriptions and real "last modified" dates. */
import { LEGACY_UPDATED } from "./legacy-dates";

/** Google shows roughly this many characters of a description. */
export const DESCRIPTION_LENGTH = 155;

/** Markdown/HTML → plain text, whitespace collapsed. */
export function plainText(text: string): string {
	return text
		.replace(/<[^>]*>/g, " ")
		.replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // images
		.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links → their text
		.replace(/`{1,3}([^`]*)`{1,3}/g, "$1")
		.replace(/(\*\*|__|\*|_|~~)(?=\S)([^*_~]*?\S)\1/g, "$2")
		.replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "")
		.replace(/&nbsp;/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

/**
 * A meta description of at most ~155 characters: cut at the last sentence
 * end before the limit if that keeps most of the text, otherwise at the last
 * word boundary, with an ellipsis.
 */
export function metaDescription(text: string, max = DESCRIPTION_LENGTH): string {
	const t = plainText(text);
	if (t.length <= max) return t;
	const cut = t.slice(0, max + 1);
	const sentenceEnd = Math.max(...[". ", "! ", "? "].map((p) => cut.lastIndexOf(p)));
	if (sentenceEnd >= max * 0.6) return cut.slice(0, sentenceEnd + 1);
	const space = cut.lastIndexOf(" ", max - 1);
	return cut.slice(0, space > 0 ? space : max - 1).replace(/[\s,;:–—-]+$/, "") + "…";
}

type PortableBlock = { _type?: string; style?: string; children?: { text?: string }[] };

/** Text of the first normal paragraph in Portable Text content. */
export function firstParagraph(content: unknown): string {
	if (!Array.isArray(content)) return "";
	for (const block of content as PortableBlock[]) {
		if (block._type !== "block" || (block.style && block.style !== "normal")) continue;
		const text = (block.children ?? []).map((c) => c.text ?? "").join("").trim();
		if (text) return text;
	}
	return "";
}

/**
 * The CMS import (2026-11-28) stamped every post's updatedAt with the import
 * time. Saves after this moment are real edits.
 */
const IMPORT_CUTOFF = Date.parse("2026-11-29T00:00:00Z");

/**
 * When a post last really changed, for article:modified_time, JSON-LD
 * dateModified, the sitemap and the feed. In order: the post's "Updated"
 * field, a CMS save after the import, the last git commit of its file on the
 * pre-CMS site, the publish date. Never earlier than the publish date.
 */
export function postModified(post: { slug: string; publishedAt: Date; updated?: Date | string | null; updatedAt?: Date | null }): Date {
	const candidates = [
		post.updated ? new Date(post.updated) : undefined,
		post.updatedAt && post.updatedAt.getTime() >= IMPORT_CUTOFF ? post.updatedAt : undefined,
		LEGACY_UPDATED[post.slug] ? new Date(LEGACY_UPDATED[post.slug]) : undefined,
	];
	const modified = candidates.find((d) => d && !Number.isNaN(d.getTime())) ?? post.publishedAt;
	return modified.getTime() < post.publishedAt.getTime() ? post.publishedAt : modified;
}
