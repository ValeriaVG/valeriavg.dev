import { getEmDashCollection, getTermsForEntries, type EditProxy } from "emdash";
import { postModified } from "./seo";

export interface PostSummary {
	slug: string;
	title: string;
	summary: string;
	date: Date;
	/** Last real change (see postModified) */
	modified: Date;
	tags: { slug: string; label: string }[];
	/** Visual-editing attributes; spread `{...post.edit.title}` etc. (no-op for visitors). */
	edit: EditProxy;
}

type CacheHint = Parameters<NonNullable<typeof Astro.cache>["set"]>[0];

/**
 * All published posts, newest first, with their tags. The blog is small
 * (tens of posts), so lists and pagination work on the full set in memory.
 */
export async function getPublishedPosts(options: { tag?: string } = {}) {
	const { entries, cacheHint } = await getEmDashCollection("posts", {
		...(options.tag ? { where: { tag: options.tag } } : {}),
		orderBy: { published_at: "desc" },
		limit: 1000,
	});
	const tagsByEntry = await getTermsForEntries(
		"posts",
		entries.map((p) => p.data.id),
		"tag",
	);
	const posts: PostSummary[] = entries
		.filter((p) => p.data.publishedAt)
		.map((p) => ({
			slug: p.id,
			title: p.data.title,
			summary: p.data.excerpt ?? "",
			date: p.data.publishedAt!,
			modified: postModified({ slug: p.id, publishedAt: p.data.publishedAt!, updated: p.data.updated, updatedAt: p.data.updatedAt }),
			tags: (tagsByEntry.get(p.data.id) ?? []).map((t) => ({ slug: t.slug, label: t.label })),
			edit: p.edit,
		}));
	return { posts, cacheHint: cacheHint as CacheHint };
}

/**
 * Up to `count` other posts: those sharing the most tags first, newest first
 * among equals, then the newest remaining posts to fill the list.
 */
export function relatedPosts(posts: PostSummary[], slug: string, tagSlugs: string[], count = 3) {
	const tags = new Set(tagSlugs);
	return posts
		.filter((p) => p.slug !== slug)
		.map((p, i) => ({ p, i, shared: p.tags.filter((t) => tags.has(t.slug)).length }))
		.sort((a, b) => b.shared - a.shared || a.i - b.i)
		.slice(0, count)
		.map(({ p }) => p);
}

export const PAGE_SIZE = 3;

/** Legacy pagination: 3 per page, null when the page is out of range. */
export function paginate<T>(items: T[], page: number, pageSize = PAGE_SIZE) {
	const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
	if (!Number.isInteger(page) || page < 1 || page > totalPages) return null;
	return { items: items.slice((page - 1) * pageSize, page * pageSize), totalPages };
}

/** Parse the optional "/N" rest param. Returns 1 for none, NaN for junk. */
export const parsePage = (param: string | undefined) => (param ? Number(param) : 1);
