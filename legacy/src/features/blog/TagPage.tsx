import { Meta } from "core/meta";
import type { Article } from "types";
import { List } from "./List";
import Pagination, { PaginationLinks } from "./Pagination";

export default function TagPage({
  articles,
  tag,
  page,
  totalPages,
}: {
  tag: string;
  articles: Omit<Article, "content">[];
  page: number;
  totalPages: number;
}) {
  const baseUrl = `/tags/${tag}`;

  return (
    <main>
      <Meta
        title={`#${tag}`}
        description={`Blog posts about ${tag}`}
        canonical={`https://valeriavg.dev/tags/${tag}`}
      />
      <PaginationLinks current={page} total={totalPages} baseUrl={baseUrl} />
      <List articles={articles} />
      <Pagination current={page} total={totalPages} baseUrl={baseUrl} />
    </main>
  );
}
