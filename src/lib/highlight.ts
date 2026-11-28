/**
 * Syntax highlighting with @speed-highlight/core (same library and
 * github-dim theme as the legacy site). Languages are imported statically and
 * served through setLoader, so the Worker bundle never needs the library's
 * dynamic `import()`.
 */
import { highlightHTML, setLoader } from "@speed-highlight/core";
import * as bash from "@speed-highlight/core/languages/bash.js";
import * as css from "@speed-highlight/core/languages/css.js";
import * as html from "@speed-highlight/core/languages/html.js";
import * as js from "@speed-highlight/core/languages/js.js";
import * as jsdoc from "@speed-highlight/core/languages/jsdoc.js";
import * as json from "@speed-highlight/core/languages/json.js";
import * as lua from "@speed-highlight/core/languages/lua.js";
import * as md from "@speed-highlight/core/languages/md.js";
import * as plain from "@speed-highlight/core/languages/plain.js";
import * as py from "@speed-highlight/core/languages/py.js";
import * as regex from "@speed-highlight/core/languages/regex.js";
import * as rs from "@speed-highlight/core/languages/rs.js";
import * as todo from "@speed-highlight/core/languages/todo.js";
import * as toml from "@speed-highlight/core/languages/toml.js";
import * as ts from "@speed-highlight/core/languages/ts.js";
import * as xml from "@speed-highlight/core/languages/xml.js";
import * as yaml from "@speed-highlight/core/languages/yaml.js";

const LANGUAGES = {
	bash, css, html, js, jsdoc, json, lua, md, plain,
	py, regex, rs, todo, toml, ts, xml, yaml,
} as const;
setLoader((name) => LANGUAGES[name as keyof typeof LANGUAGES] as never);

/** Legacy aliases (lib/markdown) plus a few common spellings. */
const ALIASES: Record<string, keyof typeof LANGUAGES> = {
	tsx: "ts", typescript: "ts", jsx: "js", javascript: "js", sh: "bash", shell: "bash", zsh: "bash",
	svelte: "html", rust: "rs", yml: "yaml", markdown: "md",
};

export function resolveLanguage(lang: string | undefined) {
	const l = (lang ?? "").toLowerCase();
	if (l in LANGUAGES) return l as keyof typeof LANGUAGES;
	return ALIASES[l] ?? "plain";
}

/** Highlighted HTML for a code block (without the surrounding <pre><code>). */
export const highlight = (code: string, lang: string | undefined) =>
	highlightHTML(code, resolveLanguage(lang) as never, { block: false });
