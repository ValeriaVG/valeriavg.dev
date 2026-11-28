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
			],
		},
	});
}

export default createPlugin;
