import type { JSX } from "hono/jsx/jsx-runtime";

/**
 * Renderable content for a component slot: a plain string or inline JSX.
 */
export type RichText = string | JSX.Element;
