mod router;

use macros::route;
use router::Router;
use worker::*;

// ── handlers ────────────────────────────────────────────────────────────────

#[route("/")]
async fn home(req: Request, _params: home::Params) -> Result<Response> {
    Response::ok("Welcome to valeriavg.dev — home page placeholder.")
}

#[route("/blog")]
async fn blog(req: Request, _params: blog::Params) -> Result<Response> {
    Response::ok("Blog — list of all posts placeholder.")
}

#[route("/tags/{tag}")]
async fn tag(req: Request, params: tag::Params) -> Result<Response> {
    Response::ok(format!("Posts tagged \"{}\" — placeholder.", params.tag))
}

#[route("/feed.xml")]
async fn feed(req: Request, _params: feed::Params) -> Result<Response> {
    let headers = Headers::new();
    headers.set("Content-Type", "application/xml")?;
    Ok(Response::ok(
        r#"<?xml version="1.0" encoding="UTF-8"?><feed><!-- RSS/Atom feed placeholder --></feed>"#,
    )?
    .with_headers(headers))
}

#[route("/{slug}")]
async fn post(req: Request, params: post::Params) -> Result<Response> {
    Response::ok(format!("Post \"{}\" — placeholder.", params.slug))
}

// ── entry point ─────────────────────────────────────────────────────────────

#[event(fetch)]
async fn fetch(req: Request, _env: Env, _ctx: Context) -> Result<Response> {
    let mut router = Router::new();
    router.add(home::route);
    router.add(blog::route);
    router.add(tag::route);
    router.add(feed::route);
    router.add(post::route); // wildcard — must be last

    let path = req.path();
    match router.route(&path) {
        Some((handler, params)) => handler(req, params).await,
        None => Response::error("Not Found", 404),
    }
}
