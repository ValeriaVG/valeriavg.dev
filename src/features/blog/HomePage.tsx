import { Meta } from "core/meta";
import type { Article } from "types";
import { List } from "./List";
import Pagination from "./Pagination";

export default function BlogListPage({
  articles,
  page,
  totalPages,
}: {
  articles: Omit<Article, 'content'>[];
  page: number;
  totalPages: number;
}) {
  return (
    <main>
      <Meta
        title={page > 1 ? `Blog posts / Page ${page}` : "Blog posts"}
        description={
          page > 1
            ? "Blog about frontend, backend and everything in between"
            : undefined
        }
      />

      <link
        href="/feed.xml"
        type="application/atom+xml"
        rel="alternate"
        title="ValeriaVG Blog feed"
      />

      <List articles={articles} />
      <Pagination current={page} total={totalPages} baseUrl="/blog" />
    </main>
  );
}
