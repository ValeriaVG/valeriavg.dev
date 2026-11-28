import { Hono } from "hono";
import { generateFeed } from "./atom";

const app = new Hono();


app.get("/", async (c) => {
  const feed = await generateFeed()
  return c.text(feed, 200, {
    "Content-Type": "application/atom+xml",
  });
});

export default app