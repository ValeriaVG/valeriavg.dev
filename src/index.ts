import { Hono } from "hono";
import jsxRendererMiddleware from "core/renderer";
import { serveStatic } from '@hono/node-server/serve-static'
import blog from "./features/blog";
import sitemap from "./features/sitemap";
import feed from "./features/feed";

const app = new Hono();
app.use('/:filename{.+\\.(png|svg|jpeg|jpg|txt|css|js)$}', serveStatic({
    root: './static',
}))
// Technical
// app.route("/", sitemap);
// app.route("/feed", feed);
// Pages
app.use(jsxRendererMiddleware);
app.route("/", blog);




export default app;
