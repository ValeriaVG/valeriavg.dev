/**
 * Add fields that exist in seed/seed.json but not on an EmDash instance.
 * The seed is only applied to an empty database, so schema changes made in
 * the seed afterwards need this to reach existing sites. Additive only: it
 * never changes or removes existing fields.
 *
 *   pnpm schema:sync                                        # local dev server
 *   EMDASH_TOKEN=… pnpm schema:sync --url https://…         # remote instance
 */
import { EmDashClient } from "emdash/client";
import seed from "../seed/seed.json" with { type: "json" };

const args = process.argv.slice(2);
const urlIdx = args.indexOf("--url");
const BASE_URL = urlIdx === -1 ? "http://localhost:4321" : args[urlIdx + 1];
const TOKEN = process.env.EMDASH_TOKEN;
const client = new EmDashClient({ baseUrl: BASE_URL, token: TOKEN, devBypass: !TOKEN });

let added = 0;
for (const collection of seed.collections) {
	const live = await client.collection(collection.slug);
	const existing = new Set(live.fields.map((f) => f.slug));
	for (const [i, field] of collection.fields.entries()) {
		if (existing.has(field.slug)) continue;
		await client.createField(collection.slug, { ...field, sortOrder: i } as Parameters<typeof client.createField>[1]);
		console.log(`+ ${collection.slug}.${field.slug} (${field.type})`);
		added++;
	}
}
console.log(added ? `Added ${added} field(s) on ${BASE_URL}.` : `${BASE_URL} is up to date.`);
