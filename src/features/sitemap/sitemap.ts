import { getArticlesByPubDate } from "lib/content";

export const createSitemap = async () => {
  const articles = (await getArticlesByPubDate()).filter(a => !a.draft);
  const articlesByTag: Record<string, typeof articles> = {};

  // Organize articles by tag
  for (const article of articles) {
    if (article.tags) {
      for (const tag of article.tags) {
        if (!articlesByTag[tag]) {
          articlesByTag[tag] = [];
        }
        articlesByTag[tag].push(article);
      }
    }
  }

  const BASE_URL = "https://valeriavg.dev";
  return `<?xml version="1.0" encoding="utf-8" standalone="yes"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.keys(articlesByTag)
      .map(
        (tag) => `<url>
  <loc>${BASE_URL}/tags/${tag}</loc>
  <lastmod>${new Date(articlesByTag[tag][0].date).toISOString()}</lastmod>
</url>`
      )
      .join("\n")}
${articles
      .map(
        (article) => `<url>
    <loc>${BASE_URL}${article.url}</loc>
    <lastmod>${new Date(article.date).toISOString()}</lastmod>
  </url>`
      )
      .join("\n")}
  <url>
    <loc>${BASE_URL}/</loc>
    <lastmod>${new Date(articles[0].date).toISOString()}</lastmod>
  </url>
  <url>
    <loc>${BASE_URL}/blog</loc>
    <lastmod>${new Date(articles[0].date).toISOString()}</lastmod>
  </url>
  <url>
    <loc>${BASE_URL}/grounded-ai</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </url>
</urlset>`;
};
