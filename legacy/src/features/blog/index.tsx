import { Hono } from "hono";

import BlogListPage from "./HomePage";
import TagPage from "./TagPage";
import { paginate } from "./utils";
import { getArticleBySlug, getArticlesByPubDate, getArticlesByTag, getRelatedArticles } from "lib/content";
import ArticlePage from "./ArticlePage";

const app = new Hono();



app.get("/blog/:page{[0-9]+}?", async (c) => {
  if (c.req.param().page === "1") return c.redirect("/blog");
  const page = parseInt(c.req.param().page ?? "1");
  const articlesByPubDate = await getArticlesByPubDate();
  const paginated = paginate(articlesByPubDate, { page, pageSize: 3 });
  if (!paginated) return c.notFound();
  return c.render(
    <BlogListPage
      articles={paginated?.items}
      totalPages={paginated?.totalPages}
      page={page}
    />
  );
});

app.get("/:slug{[-a-z0-9]+}", async (c) => {
  const slug = c.req.param('slug');
  const article = await getArticleBySlug(slug);
  if (!article) return c.notFound();
  const relatedArticles = await getRelatedArticles(article);
  return c.render(
    <ArticlePage article={article} relatedArticles={relatedArticles} />
  );
});

app.get("/tags/:tag/:page{[0-9]+}?", async (c) => {
  const { tag } = c.req.param();
  const allArticles = await getArticlesByTag(tag);
  if (!allArticles) return c.notFound();
  if (c.req.param().page === "1") return c.redirect(`/tags/${tag}`);
  const page = parseInt(c.req.param().page ?? "1");
  const paginated = paginate(allArticles, { page, pageSize: 3 });
  if (!paginated) return c.notFound();
  return c.render(
    <TagPage
      tag={tag}
      articles={paginated.items}
      page={page}
      totalPages={paginated.totalPages}
    />
  );
});


// app.get(
//   "/:slug{[-a-z0-9]+}/:filename{.+\\.(png|svg|jpeg|jpg)$}",
//   serveStatic({ root: "./content" })
// );

export default app;
