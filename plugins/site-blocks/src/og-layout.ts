/**
 * Share-image layouts (satori element trees), used by the admin's image
 * worker (admin/og.worker.ts) and the site's /og/:slug.png route.
 * Ported 1:1 from the pre-CMS site's src/lib/og.ts and
 * scripts/generate-talk-images.ts, plus boxSizing: border-box on the
 * root: satori ≥0.60 no longer fits the root's padding inside 100% height,
 * which pushed the title/byline row off the bottom of the image.
 */
const AUTHOR = "Valeria Viana Gusmao";

export type VNode = { type: string; props: Record<string, unknown> };
function el(type: string, props: Record<string, unknown> = {}, ...children: unknown[]): VNode {
	return {
		type,
		props: { ...props, children: children.length === 1 ? children[0] : children.length > 1 ? children : props.children },
	};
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

export function quoteTree(title: string, quoteText: string, logo: string) {
	const quote = quoteText ? truncate(quoteText, 120) : "";
	const root = { width: "100%", height: "100%", boxSizing: "border-box", backgroundColor: "white", display: "flex", flexDirection: "column", padding: "70px 80px", fontFamily: "Inter", color: "#000000" };
	const header = el("div", { style: { display: "flex", alignItems: "center" } }, el("img", { src: logo, style: { width: "52px", height: "56px" } }));
	const byline = el("span", { style: { fontSize: "18px", fontWeight: 400, color: "#666666" } }, `by ${AUTHOR}`);
	if (!quote) {
		// Title card (no quote): the title large in the middle, like the talk cards.
		return el(
			"div",
			{ style: root },
			header,
			el("div", { style: { display: "flex", flex: 1, alignItems: "center" } },
				el("span", { style: { fontSize: "60px", fontWeight: 700, lineHeight: 1.15, maxWidth: "940px" } }, title)),
			el("div", { style: { display: "flex", justifyContent: "flex-end" } }, byline),
		);
	}
	return el(
		"div",
		{ style: root },
		header,
		el("div", { style: { display: "flex", flex: 1, alignItems: "center" } },
			el("span", { style: { fontSize: "44px", fontStyle: "italic", fontWeight: 400, lineHeight: 1.3, maxWidth: "75%" } }, asQuote(quote))),
		el("div", { style: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" } },
			el("span", { style: { fontSize: "32px", fontWeight: 700, lineHeight: 1.2, textAlign: "right" } }, title),
			byline),
	);
}

function formatTalkDate(date: string) {
	const [y, m, d] = date.split("-").map(Number);
	return new Date(Date.UTC(y, m - 1, d ?? 1)).toLocaleDateString("en-US", { ...(d ? { day: "numeric" } : {}), month: "long", year: "numeric", timeZone: "UTC" });
}

export function talkTree(t: { title: string; type: string; venue: string; date: string }, logo: string) {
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
