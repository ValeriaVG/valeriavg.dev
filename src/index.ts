import { Hono } from "hono";
import jsxRendererMiddleware from "core/renderer";
import { serveStatic } from '@hono/node-server/serve-static'
import home from "./features/home";
import blog from "./features/blog";
import sitemap from "./features/sitemap";
import feed from "./features/feed";
import cv from "./features/cv";
import projects from "./features/projects";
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
app.route("/", cv);
app.route("/", projects);

app.route("/", blog);





export default app;
