use std::collections::HashMap;
use std::future::Future;
use std::pin::Pin;
use worker::{Request, Response, Result};

/// Owned URL parameters extracted from a matched route.
pub type RawParams = HashMap<String, String>;

/// An async route handler (the trampoline signature emitted by `#[route]`).
pub type Handler = fn(Request, RawParams) -> Pin<Box<dyn Future<Output = Result<Response>>>>;

/// A route definition: pattern + handler, emitted as a `const` by `#[route]`.
pub struct Route {
    pub pattern: &'static str,
    pub handler: Handler,
}

/// Thin typed wrapper around [`matchit::Router`].
pub struct Router {
    inner: matchit::Router<Handler>,
}

impl Router {
    pub fn new() -> Self {
        Self {
            inner: matchit::Router::new(),
        }
    }

    /// Register a route from a `Route` const emitted by `#[route]`.
    /// Panics on invalid patterns (caught at startup, not at request time).
    pub fn add(&mut self, route: Route) {
        self.inner
            .insert(route.pattern, route.handler)
            .expect("invalid route pattern");
    }

    /// Match a path and return `(handler, owned params)`, or `None` on miss.
    pub fn route(&self, path: &str) -> Option<(Handler, RawParams)> {
        self.inner.at(path).ok().map(|m| {
            let params = m
                .params
                .iter()
                .map(|(k, v)| (k.to_owned(), v.to_owned()))
                .collect();
            (*m.value, params)
        })
    }
}
