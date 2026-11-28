/**
 * Server-side share images: the admin's quote-card layout (title, plus the
 * post's quote when it has one), rendered with satori + resvg in the Worker
 * for posts that don't have a quote image in the media library.
 */
import { env } from "cloudflare:workers";
// satori 0.33+ inlines harfbuzz as wasm bytes, which Workers refuse to
// compile at runtime; 0.32 takes its one wasm (yoga) as a module instead.
import satori, { init as initSatori } from "satori-worker/standalone";
import yogaWasm from "satori-worker/yoga.wasm?module";
import { initWasm, Resvg } from "@resvg/resvg-wasm";
import resvgWasm from "@resvg/resvg-wasm/index_bg.wasm?module";
import { quoteTree } from "@valeriavg/site-blocks/og";

type Assets = { fetch: (input: URL | string) => Promise<Response> };

let ready: Promise<{ fonts: ArrayBuffer[]; logo: string }> | null = null;

/** Wasm and fonts are loaded once per isolate. Static files come from the assets binding. */
function setup(origin: string) {
	ready ??= (async () => {
		const assets = (env as unknown as { ASSETS?: Assets }).ASSETS;
		const get = async (path: string) => {
			const url = new URL(path, origin);
			const res = await (assets ? assets.fetch(url) : fetch(url));
			if (!res.ok) throw new Error(`${path}: ${res.status}`);
			return res;
		};
		const [, , regular, bold, italic, logoSvg] = await Promise.all([
			initSatori(yogaWasm),
			initWasm(resvgWasm),
			get("/fonts/Inter-Regular.woff").then((r) => r.arrayBuffer()),
			get("/fonts/Inter-Bold.woff").then((r) => r.arrayBuffer()),
			get("/fonts/Inter-Italic.woff").then((r) => r.arrayBuffer()),
			get("/logo.svg").then((r) => r.text()),
		]);
		return { fonts: [regular, bold, italic], logo: `data:image/svg+xml,${encodeURIComponent(logoSvg)}` };
	})().catch((error) => {
		ready = null; // let the next request retry
		throw error;
	});
	return ready;
}

/** A 1200×630 PNG share card for a post. */
export async function renderQuoteCard(origin: string, title: string, quote = ""): Promise<Uint8Array> {
	const { fonts, logo } = await setup(origin);
	const svg = await satori(quoteTree(title, quote, logo) as never, {
		width: 1200,
		height: 630,
		fonts: [
			{ name: "Inter", data: fonts[0], weight: 400, style: "normal" },
			{ name: "Inter", data: fonts[1], weight: 700, style: "normal" },
			{ name: "Inter", data: fonts[2], weight: 400, style: "italic" },
		],
	});
	return new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
}
