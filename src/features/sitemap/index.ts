import { Hono } from "hono";
import { createSitemap } from "./sitemap";

const app = new Hono();

app.get("/sitemap.xml", async (c) => {
  const sitemap = await createSitemap();
  return c.text(sitemap, 200, { "Content-Type": "application/xml" })
});

export default app;
