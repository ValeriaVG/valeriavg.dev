/**
 * Responsive images through the /_image endpoint (EmDash + the Cloudflare
 * Images binding): AVIF/WebP at the size an image is shown.
 *
 * Off until Cloudflare Images is enabled on the account: today the binding
 * fails with "The Images Binding is not available using legacy billing", and
 * a <source> that errors doesn't fall back to the <img>. Once
 * `/_image?href=%2Fvaleria.png&w=240&f=avif` returns an image on the live
 * site, set this to true.
 */
export const IMAGE_TRANSFORMS = false;

export type ImageFormat = "avif" | "webp";

/** The path /_image reads: EmDash's internal file route for /media/<key>, public files as-is. */
function sourcePath(src: string) {
	return src.startsWith("/media/") ? src.replace("/media/", "/_emdash/api/media/file/") : src;
}

/** A /_image URL, its query in the endpoint's canonical order (href, w, f) so it isn't redirected. */
export const transformUrl = (src: string, width: number, format: ImageFormat) =>
	`/_image?${new URLSearchParams({ href: sourcePath(src), w: String(width), f: format })}`;

/**
 * <source> sets for a same-site image shown at `widths` CSS pixels (1x and 2x
 * of each), or [] when transforms are off or the image isn't ours.
 */
export function imageSources(src: string | undefined, widths: number[]): { type: string; srcset: string }[] {
	if (!IMAGE_TRANSFORMS || !src || !src.startsWith("/") || src.startsWith("//") || src.endsWith(".svg")) return [];
	const sizes = [...new Set(widths.flatMap((w) => [w, w * 2]))].sort((a, b) => a - b);
	return (["avif", "webp"] as const).map((format) => ({
		type: `image/${format}`,
		srcset: sizes.map((w) => `${transformUrl(src, w, format)} ${w}w`).join(", "),
	}));
}
