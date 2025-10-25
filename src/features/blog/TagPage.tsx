import { Meta } from "core/meta";
import type { Article } from "types";
import { List } from "./List";
import Pagination from "./Pagination";

export default function TagPage({
  articles,
  tag,
  page,
  totalPages,
}: {
  tag: string;
  articles: Omit<Article, 'content'>[];
  page: number;
  totalPages: number;
}) {
  return (
    <main>
      <Meta
        title={`#${tag}`}
        description={`Blog posts about ${tag}`}
        canonical={`https://valeriavg.dev/tags/${tag}`}
      />
      <List articles={articles} />
      <Pagination current={page} total={totalPages} baseUrl={`/tags/${tag}`} />
    </main>
  );
}
