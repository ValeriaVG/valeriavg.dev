import { getEmDashEntry } from "emdash";
import { HOME_CONTENT, HOME_SLUG, HOME_TITLE } from "./home-defaults";

/** The home page: the `pages` entry "home", or the built-in default until it exists. */
export async function getHome() {
	const { entry, cacheHint } = await getEmDashEntry("pages", HOME_SLUG);
	return {
		entry,
		title: entry?.data.title || HOME_TITLE,
		content: (entry ? entry.data.content : HOME_CONTENT) ?? [],
		cacheHint,
	};
}
