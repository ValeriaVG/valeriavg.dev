/**
 * Responsive images through Cloudflare's zone image transformations
 * (/cdn-cgi/image/…, enabled on valeriavg.dev on 2026-11-28): resized to the
 * size an image is shown, as AVIF or WebP when the browser accepts them
 * (format=auto). onerror=redirect falls back to the original image.
 *
 * Not EmDash's /_image endpoint: that uses the Workers Images binding, which
 * fails on this account ("not available using legacy billing").
 * The dev server has no /cdn-cgi, so images stay as they are there.
 */
const ENABLED = import.meta.env.PROD;

const transformUrl = (src: string, width: number) =>
	`/cdn-cgi/image/width=${width},format=auto,onerror=redirect${src}`;

/**
 * srcset for a same-site image shown at `widths` CSS pixels (1x and 2x of
 * each, never wider than the original), or undefined when it can't be
 * transformed.
 */
export function imageSrcset(src: string | undefined, widths: number[], originalWidth?: number): string | undefined {
	if (!ENABLED || !src || !src.startsWith("/") || src.startsWith("//") || src.endsWith(".svg")) return undefined;
	const sizes = [...new Set(widths.flatMap((w) => [w, w * 2]))]
		.map((w) => (originalWidth ? Math.min(w, originalWidth) : w))
		.filter((w, i, all) => all.indexOf(w) === i)
		.sort((a, b) => a - b);
	return sizes.map((w) => `${transformUrl(src, w)} ${w}w`).join(", ");
}
