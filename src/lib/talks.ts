import { getEmDashCollection, type EditProxy } from "emdash";
import { mediaUrl } from "./site";

export interface Talk {
	id: string;
	title: string;
	type: string;
	venue: string;
	/** "YYYY-MM-DD", or "YYYY-MM" when only the month is known */
	date: string;
	externalUrl?: string;
	image?: string;
	links: { label: string; href: string }[];
	/** Visual-editing attributes (no-op for visitors). */
	edit: EditProxy;
}

/** Published talks, newest first. */
export async function getTalks() {
	const { entries, cacheHint } = await getEmDashCollection("talks", { limit: 200 });
	const talks: Talk[] = entries
		.map((t) => ({
			id: t.id,
			title: t.data.title,
			type: t.data.talk_type,
			venue: t.data.venue,
			date: t.data.date,
			externalUrl: t.data.external_url || undefined,
			image: mediaUrl(t.data.image),
			links: [
				// Uploaded slides (PDF in the media library) come first
				...(mediaUrl(t.data.slides) ? [{ label: "Slides", href: mediaUrl(t.data.slides)! }] : []),
				...((t.data.links ?? []) as Talk["links"]),
			],
			edit: t.edit,
		}))
		.sort((a, b) => b.date.localeCompare(a.date));
	return { talks, cacheHint };
}

/** "2026-04-10" → "April 10, 2026"; "2025-11" → "November 2025". */
export function formatTalkDate(date: string): string {
	const [year, month, day] = date.split("-").map(Number);
	return new Date(Date.UTC(year, month - 1, day ?? 1)).toLocaleDateString("en-US", {
		...(day ? { day: "numeric" } : {}),
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});
}
