/**
 * Add collections and fields that exist in seed/seed.json but not on an
 * EmDash instance, and create the home page entry if it's missing.
 * The seed is only applied to an empty database, so schema changes made in
 * the seed afterwards need this to reach existing sites. Additive only: it
 * never changes or removes existing collections, fields or content.
 *
 *   pnpm schema:sync                                        # local dev server
 *   EMDASH_TOKEN=… pnpm schema:sync --url https://…         # remote instance
 *
 * CI runs it against production after every deploy (.github/workflows/ci.yml).
 */
import { EmDashClient, markdownToPortableText } from "emdash/client";
import seed from "../seed/seed.json" with { type: "json" };
import { HOME_DEFAULTS, HOME_SLUG } from "../src/lib/home-defaults";

const args = process.argv.slice(2);
const urlIdx = args.indexOf("--url");
const BASE_URL = urlIdx === -1 ? "http://localhost:4321" : args[urlIdx + 1];
const TOKEN = process.env.EMDASH_TOKEN;
const client = new EmDashClient({ baseUrl: BASE_URL, token: TOKEN, devBypass: !TOKEN });

let added = 0;
const liveCollections = new Set((await client.collections()).map((c) => c.slug));
for (const collection of seed.collections) {
	if (!liveCollections.has(collection.slug)) {
		const { slug, label, labelSingular, supports } = collection;
		await client.createCollection({ slug, label, labelSingular, supports });
		console.log(`+ collection ${slug}`);
		added++;
	}
	const live = await client.collection(collection.slug);
	const existing = new Set(live.fields.map((f) => f.slug));
	for (const [i, field] of collection.fields.entries()) {
		if (existing.has(field.slug)) continue;
		await client.createField(collection.slug, { ...field, sortOrder: i } as Parameters<typeof client.createField>[1]);
		console.log(`+ ${collection.slug}.${field.slug} (${field.type})`);
		added++;
	}
}
// The home page copy is a single entry; create it from the defaults once.
const { items: homeEntries } = await client.list("home", { limit: 1 });
if (homeEntries.length === 0) {
	const { philosophy, ...rest } = HOME_DEFAULTS;
	const item = await client.create("home", { slug: HOME_SLUG, data: { ...rest, philosophy: markdownToPortableText(philosophy) } });
	await client.publish("home", item.id);
	console.log(`+ home/${HOME_SLUG} (published)`);
	added++;
}

console.log(added ? `Made ${added} addition(s) on ${BASE_URL}.` : `${BASE_URL} is up to date.`);
