import { Hono } from "hono";
import LandingPage from "./LandingPage";
import { getArticlesByPubDate } from "lib/content";

const app = new Hono();

app.get("/", async (c) => {
  const articlesByPubDate = await getArticlesByPubDate();
  // Get the 3 most recent articles
  const recentArticles = articlesByPubDate.slice(0, 3);

  return c.render(<LandingPage recentArticles={recentArticles} />, { hideHeader: true });
});

export default app;
