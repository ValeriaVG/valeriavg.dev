use matchit::Router;
use worker::*;

#[event(fetch)]
async fn fetch(req: Request, _env: Env, _ctx: Context) -> Result<Response> {
    let mut router = Router::new();
    router.insert("/", "home").expect("invalid route");
    router.insert("/blog", "blog").expect("invalid route");
    router.insert("/tags/{tag}", "tag").expect("invalid route");
    router.insert("/feed.xml", "feed").expect("invalid route");
    // /{slug} must come last so the more specific routes above take priority
    router.insert("/{slug}", "post").expect("invalid route");

    let path = req.path();

    match router.at(&path) {
        Ok(matched) => match *matched.value {
            "home" => Response::ok("Welcome to valeriavg.dev — home page placeholder."),
            "blog" => Response::ok("Blog — list of all posts placeholder."),
            "tag" => {
                let tag = matched.params.get("tag").unwrap_or("unknown");
                Response::ok(format!("Posts tagged \"{}\" — placeholder.", tag))
            }
            "feed" => {
                let headers = Headers::new();
                headers.set("Content-Type", "application/xml")?;
                Ok(Response::ok(
                    "<?xml version=\"1.0\" encoding=\"UTF-8\"?><feed><!-- RSS/Atom feed placeholder --></feed>",
                )?
                .with_headers(headers))
            }
            "post" => {
                let slug = matched.params.get("slug").unwrap_or("unknown");
                Response::ok(format!("Post \"{}\" — placeholder.", slug))
            }
            _ => Response::error("Not Found", 404),
        },
        Err(_) => Response::error("Not Found", 404),
    }
}
