import { Meta } from "core/meta";
import type { Article } from "types";
import { List } from "./List";
import Pagination, { PaginationLinks } from "./Pagination";

export default function BlogListPage({
  articles,
  page,
  totalPages,
}: {
  articles: Omit<Article, "content">[];
  page: number;
  totalPages: number;
}) {
  const baseUrl = "/blog";

  return (
    <main>
      <Meta
        title={page > 1 ? `Blog posts / Page ${page}` : "Blog posts"}
        description="Blog about frontend, backend and everything in between"
      />

      <PaginationLinks current={page} total={totalPages} baseUrl={baseUrl} />

      <link
        href="/feed.xml"
        type="application/atom+xml"
        rel="alternate"
        title="ValeriaVG Blog feed"
      />

      <List articles={articles} />
      <Pagination current={page} total={totalPages} baseUrl={baseUrl} />
    </main>
  );
}
