import { getEmDashCollection, type EditProxy } from "emdash";
import { mediaUrl, PERSON_ID, SITE_URL } from "./site";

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

/** venue "Show Name, Episode Badge" → [show, badge] */
export function splitVenue(venue: string): [string, string | undefined] {
	const i = venue.indexOf(", ");
	return i === -1 ? [venue, undefined] : [venue.slice(0, i), venue.slice(i + 2)];
}

/** schema.org node for a talk: PodcastEpisode for podcast panels, Event otherwise. */
export function talkSchemaNode(talk: Talk) {
	const [show, badge] = splitVenue(talk.venue);
	const image = talk.image ? new URL(talk.image, SITE_URL).href : undefined;
	if (talk.type === "Podcast panel") {
		return {
			"@type": "PodcastEpisode",
			"@id": `${SITE_URL}/#episode-${talk.id}`,
			name: badge ? `${badge} - ${talk.title}` : talk.title,
			datePublished: talk.date,
			...(talk.externalUrl ? { url: talk.externalUrl } : {}),
			...(image ? { image } : {}),
			partOfSeries: { "@type": "PodcastSeries", name: show },
			contributor: { "@id": PERSON_ID },
		};
	}
	return {
		"@type": "Event",
		"@id": `${SITE_URL}/#talk-${talk.id}`,
		name: talk.title,
		description: `${talk.type} by Valeria Viana Gusmao at ${talk.venue}.`,
		...(image ? { image } : {}),
		// Talks are single sessions: they end the day they start.
		startDate: talk.date,
		endDate: talk.date,
		eventStatus: "https://schema.org/EventScheduled",
		location: talk.venue,
		// "LeadDev × H&M meetup, Stockholm" → "LeadDev × H&M"
		organizer: { "@type": "Organization", name: show.replace(/\s+meetup$/i, "") },
		performer: { "@id": PERSON_ID },
		...(talk.externalUrl ? { url: talk.externalUrl } : {}),
	};
}

/**
 * schema.org nodes for the blocks on a page, merged into its JSON-LD graph by
 * the layout: the talks, when the page has an Engagements (talkList) block.
 */
export async function blockSchema(content: unknown): Promise<object[]> {
	if (!Array.isArray(content) || !content.some((b) => b?._type === "talkList")) return [];
	const { talks } = await getTalks();
	return talks.map(talkSchemaNode);
}
