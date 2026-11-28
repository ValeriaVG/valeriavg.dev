/**
 * Admin extensions for valeriavg.dev: a "Social image" panel in the post and
 * talk editors that renders the quote image / talk card in the browser
 * (see og.worker.ts), previews it, uploads it to the media library and puts
 * it into the entry's image field. Nothing is saved until you click
 * "Use this image", and then only into the open draft.
 */
import { apiFetch } from "emdash/plugin-utils";
import * as React from "react";
import type { RenderRequest, RenderResponse } from "./og.worker";

// Minimal local types for the host's panel context (see EmDash docs,
// "Content editor panels"); kept local to avoid a hard @emdash-cms/admin dependency.
interface DraftSnapshot {
	revision: string;
	readOnly: boolean;
	fields: Record<string, unknown>;
}
type PatchResult = { ok: true } | { ok: false; code: string; message: string };
interface EditorDraft {
	get(): DraftSnapshot;
	patch(ops: Array<{ op: "set"; field: string; value: unknown }>, opts: { expectedRevision: string }): PatchResult;
}
interface PanelContext {
	entry: { id: string; slug?: string | null };
	collection: string;
	editorDraft?: EditorDraft;
}

type Kind = "quote" | "talk";
const CONFIG: Record<string, { kind: Kind; field: string; width: number; height: number }> = {
	posts: { kind: "quote", field: "featured_image", width: 1200, height: 630 },
	talks: { kind: "talk", field: "image", width: 1200, height: 675 },
};

let worker: Worker | null = null;
let nextId = 1;
const pending = new Map<number, (res: RenderResponse) => void>();
function render(req: Omit<RenderRequest, "id">): Promise<Blob> {
	if (!worker) {
		worker = new Worker(new URL("./og.worker.ts", import.meta.url), { type: "module" });
		worker.onmessage = (e: MessageEvent<RenderResponse>) => {
			pending.get(e.data.id)?.(e.data);
			pending.delete(e.data.id);
		};
	}
	const id = nextId++;
	return new Promise((resolve, reject) => {
		pending.set(id, (res) => ("error" in res ? reject(new Error(res.error)) : resolve(new Blob([res.png], { type: "image/png" }))));
		worker!.postMessage({ ...req, id } as RenderRequest);
	});
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/** What the image is generated from, read from the open (possibly unsaved) draft. */
function inputs(kind: Kind, fields: Record<string, unknown>) {
	if (kind === "quote") {
		const title = str(fields.title);
		const quote = str(fields.quote);
		return { req: { kind, title, quote } as const, alt: `Quote: ${quote}`, missing: !title ? "a title" : !quote ? "a quote" : null };
	}
	const req = { kind, title: str(fields.title), type: str(fields.talk_type), venue: str(fields.venue), date: str(fields.date) } as const;
	const missing = !req.title ? "a title" : !req.venue ? "a venue" : !req.date ? "a date" : !req.type ? "a type" : null;
	return { req, alt: req.title, missing };
}

function SocialImagePanel({ entry, collection, editorDraft }: PanelContext) {
	const config = CONFIG[collection]!;
	const [preview, setPreview] = React.useState<{ url: string; blob: Blob; alt: string } | null>(null);
	const [status, setStatus] = React.useState<{ busy?: string; error?: string; done?: string }>({});
	React.useEffect(() => () => preview && URL.revokeObjectURL(preview.url), [preview]);

	if (!editorDraft) return <p className="text-sm">Update EmDash to use this panel (needs editor draft access).</p>;

	const snapshot = editorDraft.get();
	const current = snapshot.fields[config.field] as { alt?: string } | null | undefined;
	const { alt: wantedAlt } = inputs(config.kind, snapshot.fields);
	const outdated = config.kind === "quote" && current?.alt && current.alt !== wantedAlt;

	async function generate() {
		const { req, alt, missing } = inputs(config.kind, editorDraft!.get().fields);
		if (missing) return setStatus({ error: `Add ${missing} first.` });
		setStatus({ busy: "Rendering…" });
		try {
			const blob = await render(req);
			setPreview({ url: URL.createObjectURL(blob), blob, alt });
			setStatus({});
		} catch (err) {
			setStatus({ error: `Rendering failed: ${err instanceof Error ? err.message : String(err)}` });
		}
	}

	async function use() {
		if (!preview) return;
		setStatus({ busy: "Uploading…" });
		try {
			const form = new FormData();
			const slug = entry.slug || entry.id;
			form.append("file", preview.blob, `${collection === "talks" ? "talk" : "quote"}-${slug}.png`);
			form.append("alt", preview.alt);
			const res = await apiFetch("/_emdash/api/media", { method: "POST", body: form });
			if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
			const item = ((await res.json()) as { data: { item: { id: string; url: string } } }).data.item;

			const snap = editorDraft!.get();
			const result = editorDraft!.patch(
				[{ op: "set", field: config.field, value: { id: item.id, src: item.url, alt: preview.alt, width: config.width, height: config.height } }],
				{ expectedRevision: snap.revision },
			);
			if (!result.ok) {
				const why = result.code === "EDITOR_DRAFT_READ_ONLY" ? "the editor is read-only" : result.code === "EDITOR_DRAFT_STALE" ? "the draft changed meanwhile, try again" : result.message;
				throw new Error(`uploaded, but couldn't set the field: ${why}`);
			}
			setStatus({ done: "Image set. Save or publish the entry to keep it." });
			setPreview(null);
		} catch (err) {
			setStatus({ error: `Failed: ${err instanceof Error ? err.message : String(err)}` });
		}
	}

	return (
		<div className="grid gap-2 text-sm">
			<p className="text-kumo-subtle">
				{config.kind === "quote"
					? "Renders the quote image (social preview + top of the article) from the title and quote."
					: "Renders a branded card for talks without artwork."}
			</p>
			{outdated && <p role="status">⚠ The current image is for a different quote.</p>}
			{preview && <img src={preview.url} alt={preview.alt} style={{ width: "100%", border: "1px solid #ddd", borderRadius: 4 }} />}
			<div className="flex gap-2">
				<button type="button" className="rounded border px-2 py-1" onClick={generate} disabled={!!status.busy || snapshot.readOnly}>
					{preview ? "Regenerate" : "Generate preview"}
				</button>
				{preview && (
					<button type="button" className="rounded border px-2 py-1 font-medium" onClick={use} disabled={!!status.busy || snapshot.readOnly}>
						Use this image
					</button>
				)}
			</div>
			{status.busy && <p role="status">{status.busy}</p>}
			{status.error && <p role="alert" style={{ color: "#b91c1c" }}>{status.error}</p>}
			{status.done && <p role="status">{status.done}</p>}
		</div>
	);
}

export const contentEditorPanels = [
	{
		id: "social-image",
		title: "Social image",
		component: SocialImagePanel,
		collections: Object.keys(CONFIG),
		order: 5,
	},
];
