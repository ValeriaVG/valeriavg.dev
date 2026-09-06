import { Hono } from "hono";
import jsxRendererMiddleware from "core/renderer";
import { serveStatic } from '@hono/node-server/serve-static'
import home from "./features/home";
import blog from "./features/blog";
import groundedAi from "./features/grounded-ai";
import policy from "./features/policy";
import sitemap from "./features/sitemap";
import feed from "./features/feed";
import PageNotFound from "theme/PageNotFound";

const app = new Hono();

app.use('/:filename{.+\\.(webp|png|svg|jpeg|jpg|txt|css|js)$}', serveStatic({
    root: './static',
}))
// Technical
app.route("/", sitemap);
app.route("/feed.xml", feed);
// Pages
app.use(jsxRendererMiddleware);
app.route("/", home);

// Must be mounted before the blog app: its catch-all /:slug route would
// otherwise shadow these paths.
app.route("/grounded-ai", groundedAi);
app.route("/policy", policy);

app.route("/", blog);





export default app;
