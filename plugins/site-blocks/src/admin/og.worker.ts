/// <reference lib="webworker" />
/**
 * Renders quote images (posts) and talk cards in a Web Worker.
 *
 * The admin's Content-Security-Policy forbids WebAssembly on the page itself,
 * but this worker is served from its own bundled file under /_astro/, which
 * carries no CSP, so satori's layout engine and resvg can run here.
 * The layouts are in ../og-layout.ts, shared with the site's /og/:slug.png route.
 */
import satori, { init as initSatori } from "satori/standalone";
import layoutWasmUrl from "satori/layout.wasm?url";
import { initWasm, Resvg } from "@resvg/resvg-wasm";
import resvgWasmUrl from "@resvg/resvg-wasm/index_bg.wasm?url";
import { quoteTree, talkTree } from "../og-layout";

export type RenderRequest =
	| { id: number; kind: "quote"; title: string; quote: string }
	| { id: number; kind: "talk"; title: string; type: string; venue: string; date: string };
export type RenderResponse = { id: number; png: ArrayBuffer } | { id: number; error: string };

let ready: Promise<{ fonts: { regular: ArrayBuffer; bold: ArrayBuffer; italic: ArrayBuffer }; logo: string }> | null = null;
function setup() {
	ready ??= (async () => {
		const origin = self.location.origin;
		const get = (path: string) => fetch(new URL(path, origin)).then((r) => {
			if (!r.ok) throw new Error(`${path}: ${r.status}`);
			return r;
		});
		const [, , regular, bold, italic, logoSvg] = await Promise.all([
			get(layoutWasmUrl).then((r) => r.arrayBuffer()).then((b) => initSatori(b)),
			initWasm(get(resvgWasmUrl)),
			get("/fonts/Inter-Regular.woff").then((r) => r.arrayBuffer()),
			get("/fonts/Inter-Bold.woff").then((r) => r.arrayBuffer()),
			get("/fonts/Inter-Italic.woff").then((r) => r.arrayBuffer()),
			get("/logo.svg").then((r) => r.text()),
		]);
		return { fonts: { regular, bold, italic }, logo: `data:image/svg+xml,${encodeURIComponent(logoSvg)}` };
	})();
	return ready;
}

self.onmessage = async (event: MessageEvent<RenderRequest>) => {
	const req = event.data;
	try {
		const { fonts, logo } = await setup();
		const [width, height, tree] =
			req.kind === "quote" ? [1200, 630, quoteTree(req.title, req.quote, logo)] : [1200, 675, talkTree(req, logo)];
		const svg = await satori(tree as never, {
			width,
			height,
			fonts: [
				{ name: "Inter", data: fonts.regular, weight: 400, style: "normal" },
				{ name: "Inter", data: fonts.bold, weight: 700, style: "normal" },
				{ name: "Inter", data: fonts.italic, weight: 400, style: "italic" },
			],
		});
		const png = new Resvg(svg, { fitTo: { mode: "width", value: width } }).render().asPng();
		const buffer = png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength) as ArrayBuffer;
		(self as unknown as DedicatedWorkerGlobalScope).postMessage({ id: req.id, png: buffer } satisfies RenderResponse, [buffer]);
	} catch (err) {
		self.postMessage({ id: req.id, error: err instanceof Error ? err.message : String(err) } satisfies RenderResponse);
	}
};
