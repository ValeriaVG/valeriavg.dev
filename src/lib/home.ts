import { getEmDashEntry, type EditProxy } from "emdash";
import { markdownToPortableText } from "emdash/client";
import { HOME_DEFAULTS, HOME_SLUG } from "./home-defaults";

export interface HomeCopy {
	greeting: string;
	tagline: string;
	roles: string;
	description: string;
	philosophyTitle: string;
	philosophy: unknown[];
	talksIntro: string;
	/** Visual-editing attributes (no-op for visitors, and when the entry is missing). */
	edit: Partial<EditProxy>;
}

/** The editable home page copy (the single `home` entry), falling back to the defaults. */
export async function getHome() {
	const { entry, cacheHint } = await getEmDashEntry("home", HOME_SLUG);
	const d = entry?.data;
	const home: HomeCopy = {
		greeting: d?.greeting || HOME_DEFAULTS.greeting,
		tagline: d?.tagline ?? HOME_DEFAULTS.tagline,
		roles: d?.roles ?? HOME_DEFAULTS.roles,
		description: d?.description || HOME_DEFAULTS.description,
		philosophyTitle: d?.philosophy_title ?? HOME_DEFAULTS.philosophy_title,
		philosophy: (d ? d.philosophy : markdownToPortableText(HOME_DEFAULTS.philosophy)) ?? [],
		talksIntro: d?.talks_intro ?? HOME_DEFAULTS.talks_intro,
		edit: entry?.edit ?? {},
	};
	return { home, cacheHint };
}
