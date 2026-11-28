import { definePlugin } from "emdash";
import type { PluginDescriptor } from "emdash";

/**
 * Interactive demos that can be embedded in a post. Keys must match the
 * island map in src/components/blocks/InteractiveDemo.astro.
 */
export const DEMOS = [{ value: "calendar", label: "Calendar (custom-calendar-component)" }];

const ID = "site-blocks";
const VERSION = "0.1.0";

export function siteBlocks(): PluginDescriptor {
	return {
		id: ID,
		version: VERSION,
		format: "native",
		entrypoint: "@valeriavg/site-blocks",
		adminEntry: "@valeriavg/site-blocks/admin",
	};
}

export function createPlugin() {
	return definePlugin({
		id: ID,
		version: VERSION,
		admin: {
			// React admin extensions: the "Social image" editor panel
			entry: "@valeriavg/site-blocks/admin",
			portableTextBlocks: [
				{
					// Rendered on the site by src/components/blocks/InteractiveDemo.astro
					type: "interactiveDemo",
					label: "Interactive demo",
					icon: "code",
					description: "Embed a live component from src/demos",
					category: "Embeds",
					fields: [
						{
							type: "select",
							action_id: "demo",
							label: "Demo",
							options: DEMOS,
							initial_value: DEMOS[0].value,
						},
					],
				},
				// Page-building blocks, rendered by src/components/blocks/*.astro.
				{
					type: "hero",
					label: "Hero",
					icon: "image",
					description: "Round image with a short intro next to it",
					category: "Layout",
					fields: [
						{ type: "media_picker", action_id: "image", label: "Image", mime_type_filter: "image/" },
						{ type: "text_input", action_id: "alt", label: "Image description (alt text)" },
						{ type: "media_picker", action_id: "badge", label: "Badge (small round image on the corner, optional)", mime_type_filter: "image/" },
						{ type: "text_input", action_id: "badgeAlt", label: "Badge description (alt text)" },
						{ type: "text_input", action_id: "eyebrow", label: "Small line above the text" },
						{ type: "text_input", action_id: "text", label: "Text (each line is a paragraph)", multiline: true },
					],
				},
				{
					type: "postList",
					label: "Article list",
					icon: "list",
					description: "Latest published articles",
					category: "Layout",
					fields: [
						{ type: "text_input", action_id: "title", label: "Title", initial_value: "Recent Thoughts" },
						{ type: "number_input", action_id: "count", label: "How many", min: 1, max: 50, initial_value: 3 },
						{ type: "text_input", action_id: "tag", label: "Only this tag (slug, optional)" },
						{ type: "toggle", action_id: "featured", label: "Show the first one large", initial_value: true },
						{ type: "toggle", action_id: "showAll", label: "Link to all articles", initial_value: true },
					],
				},
				{
					type: "talkList",
					label: "Engagements",
					icon: "list",
					description: "Talks and podcast panels, newest first",
					category: "Layout",
					fields: [
						{ type: "text_input", action_id: "title", label: "Title", initial_value: "Speaking" },
						{ type: "text_input", action_id: "intro", label: "Intro", multiline: true },
					],
				},
				{
					type: "newsletter",
					label: "Newsletter signup",
					icon: "link-external",
					description: "Buttondown subscribe form",
					category: "Layout",
					fields: [
						{ type: "text_input", action_id: "title", label: "Title", initial_value: "Subscribe" },
						{ type: "text_input", action_id: "text", label: "Text (each line is a line)", multiline: true },
					],
				},
			],
		},
	});
}

export default createPlugin;
