/** `?module` imports (Cloudflare Vite plugin): a compiled WebAssembly module. */
declare module "*.wasm?module" {
	const module: WebAssembly.Module;
	export default module;
}
