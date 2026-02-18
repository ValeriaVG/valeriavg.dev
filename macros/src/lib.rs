use proc_macro::TokenStream;
use proc_macro2::Span;
use quote::quote;
use syn::{parse_macro_input, FnArg, ItemFn, LitStr, Pat, PatType};

/// Attribute macro that turns an async handler into a typed, routable fn.
///
/// Usage:
/// ```rust
/// #[route("/tags/{tag}")]
/// async fn tag(req: Request, params: tag) -> Result<Response> {
///     Response::ok(format!("tag = {}", params.tag))
/// }
///
/// // registration — pattern is embedded, no duplication:
/// router.add(tag::ROUTE);
/// ```
///
/// The macro generates:
/// 1. A typed `struct Params` with one `pub String` field per `{param}`.
/// 2. The async handler rewritten to accept that struct.
/// 3. A hidden trampoline fn that deserialises `HashMap → Params`.
/// 4. A `pub const ROUTE: router::Route` bundling pattern + trampoline.
#[proc_macro_attribute]
pub fn route(attr: TokenStream, item: TokenStream) -> TokenStream {
    // ── parse inputs ────────────────────────────────────────────────────────
    let pattern_lit = parse_macro_input!(attr as LitStr);
    let pattern = pattern_lit.value();
    let input_fn = parse_macro_input!(item as ItemFn);

    // Extract param names from "{name}" segments in the pattern.
    let param_names: Vec<String> = pattern
        .split('/')
        .filter_map(|seg| {
            seg.strip_prefix('{')
                .and_then(|s| s.strip_suffix('}'))
                .map(str::to_owned)
        })
        .collect();

    let fn_name = &input_fn.sig.ident;
    let fn_body = &input_fn.block;
    let fn_attrs = &input_fn.attrs;

    // ── Params struct fields ─────────────────────────────────────────────────
    let param_fields = param_names.iter().map(|name| {
        let ident = syn::Ident::new(name, Span::call_site());
        quote! { pub #ident: String }
    });

    // ── HashMap → Params deserialisation ────────────────────────────────────
    let param_extracts = param_names.iter().map(|name| {
        let ident = syn::Ident::new(name, Span::call_site());
        let key = name.as_str();
        quote! {
            #ident: __raw_params.get(#key).cloned().unwrap_or_default()
        }
    });

    // ── pull the `req` argument name from the original signature ─────────────
    let req_arg_name = input_fn
        .sig
        .inputs
        .iter()
        .next()
        .and_then(|a| {
            if let FnArg::Typed(PatType { pat, .. }) = a {
                if let Pat::Ident(pi) = pat.as_ref() {
                    return Some(pi.ident.clone());
                }
            }
            None
        })
        .unwrap_or_else(|| syn::Ident::new("req", Span::call_site()));

    // ── derived identifiers ──────────────────────────────────────────────────
    // Module that namespaces the Params struct and ROUTE const.
    let mod_name = fn_name;
    // Private trampoline inside the module.
    let trampoline_name = syn::Ident::new(&format!("__{fn_name}_trampoline"), Span::call_site());

    let expanded = quote! {
        // Everything lives in a module named after the handler so that:
        //   - `tag::ROUTE`   → the Route const
        //   - `tag::Params`  → the typed params struct (for doc/test use)
        pub mod #mod_name {
            use super::*;

            /// Typed URL parameters for this route.
            #[allow(non_camel_case_types)]
            #[derive(Debug)]
            pub struct Params {
                #(#param_fields,)*
            }

            // The async handler with the typed Params.
            #(#fn_attrs)*
            #[allow(unused_variables)]
            pub async fn handler(
                #req_arg_name: worker::Request,
                params: Params,
            ) -> worker::Result<worker::Response>
            #fn_body

            // Trampoline: HashMap → Params → handler.
            pub fn #trampoline_name(
                req: worker::Request,
                __raw_params: std::collections::HashMap<String, String>,
            ) -> std::pin::Pin<Box<dyn std::future::Future<Output = worker::Result<worker::Response>>>>
            {
                let params = Params {
                    #(#param_extracts,)*
                };
                Box::pin(handler(req, params))
            }

            /// Route definition: pattern + handler, ready for `router.add`.
            pub const route: crate::router::Route = crate::router::Route {
                pattern: #pattern_lit,
                handler: #trampoline_name,
            };
        }
    };

    expanded.into()
}
