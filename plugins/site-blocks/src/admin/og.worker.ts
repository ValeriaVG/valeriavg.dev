/// <reference lib="webworker" />
/**
 * Renders quote images (posts) and talk cards in a Web Worker.
 *
 * The admin's Content-Security-Policy forbids WebAssembly on the page itself,
 * but this worker is served from its own bundled file under /_astro/, which
 * carries no CSP, so satori's layout engine and resvg can run here.
 * Layouts are ported 1:1 from the pre-CMS site's src/lib/og.ts and
 * scripts/generate-talk-images.ts, plus boxSizing: border-box on the
 * root: satori ≥0.60 no longer fits the root's padding inside 100% height,
 * which pushed the title/byline row off the bottom of the image.
 */
import satori, { init as initSatori } from "satori/standalone";
import layoutWasmUrl from "satori/layout.wasm?url";
import { initWasm, Resvg } from "@resvg/resvg-wasm";
import resvgWasmUrl from "@resvg/resvg-wasm/index_bg.wasm?url";

export type RenderRequest =
	| { id: number; kind: "quote"; title: string; quote: string }
	| { id: number; kind: "talk"; title: string; type: string; venue: string; date: string };
export type RenderResponse = { id: number; png: ArrayBuffer } | { id: number; error: string };

const AUTHOR = "Valeria Viana Gusmao";

type VNode = { type: string; props: Record<string, unknown> };
function el(type: string, props: Record<string, unknown> = {}, ...children: unknown[]): VNode {
	return {
		type,
		props: { ...props, children: children.length === 1 ? children[0] : children.length > 1 ? children : props.children },
	};
}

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

/** Truncate on a word boundary with an ellipsis. */
function truncate(text: string, max: number): string {
	const t = text.trim();
	if (t.length <= max) return t;
	const cut = t.slice(0, max);
	const lastSpace = cut.lastIndexOf(" ");
	return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd() + "…";
}
const asQuote = (text: string) => (/^["“]/.test(text.trim()) ? text.trim() : `"${text.trim()}"`);

function quoteTree(title: string, quoteText: string, logo: string) {
	const quote = quoteText ? truncate(quoteText, 120) : "";
	return el(
		"div",
		{ style: { width: "100%", height: "100%", boxSizing: "border-box", backgroundColor: "white", display: "flex", flexDirection: "column", padding: "70px 80px", fontFamily: "Inter", color: "#000000" } },
		el("div", { style: { display: "flex", alignItems: "center" } }, el("img", { src: logo, style: { width: "52px", height: "56px" } })),
		...(quote
			? [el("div", { style: { display: "flex", flex: 1, alignItems: "center" } },
				el("span", { style: { fontSize: "44px", fontStyle: "italic", fontWeight: 400, lineHeight: 1.3, maxWidth: "75%" } }, asQuote(quote)))]
			: []),
		el("div", { style: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" } },
			el("span", { style: { fontSize: "32px", fontWeight: 700, lineHeight: 1.2, textAlign: "right" } }, title),
			el("span", { style: { fontSize: "18px", fontWeight: 400, color: "#666666" } }, `by ${AUTHOR}`)),
	);
}

function formatTalkDate(date: string) {
	const [y, m, d] = date.split("-").map(Number);
	return new Date(Date.UTC(y, m - 1, d ?? 1)).toLocaleDateString("en-US", { ...(d ? { day: "numeric" } : {}), month: "long", year: "numeric", timeZone: "UTC" });
}

function talkTree(t: { title: string; type: string; venue: string; date: string }, logo: string) {
	const show = t.venue.split(", ")[0];
	const badge = (t.venue.split(", ").pop() ?? t.venue).toUpperCase();
	return el(
		"div",
		{ style: { width: "100%", height: "100%", boxSizing: "border-box", backgroundColor: "white", display: "flex", flexDirection: "column", padding: "60px 70px", fontFamily: "Inter", color: "#000000" } },
		el("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } },
			el("img", { src: logo, style: { width: "44px", height: "48px" } }),
			el("span", { style: { fontSize: "24px", fontWeight: 600, color: "#666666", letterSpacing: "4px" } }, badge)),
		el("div", { style: { display: "flex", flex: 1, alignItems: "center" } },
			el("span", { style: { fontSize: "52px", fontWeight: 700, lineHeight: 1.2, maxWidth: "920px" } }, t.title)),
		el("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end" } },
			el("span", { style: { fontSize: "26px", color: "#666666" } }, `${t.type} · ${show}`),
			el("span", { style: { fontSize: "26px", color: "#666666" } }, `${AUTHOR} · ${formatTalkDate(t.date)}`)),
	);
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
