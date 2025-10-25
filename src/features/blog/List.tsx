import { css } from "hono/css";
import { Article } from "types";
import { Info } from "./Info";

export function List({
  articles,
  linkOnly,
}: {
  articles: Omit<Article, 'content'>[];
  linkOnly?: boolean;
}) {
  if (!articles.length) return null;
  return (
    <>
      {articles.map((article) => (
        <article class={styles.article}>
          <a href={article.url} class={styles.title}>
            {linkOnly ? article.title : <h2>{article.title}</h2>}
          </a>
          <Info tags={article.tags} date={new Date(article.date)} />
          <p>{article.summary}</p>
          <a href={article.url}>[read more]</a>
        </article>
      ))}
    </>
  );
}

const styles = {
  article: css`
    padding: 1rem 0;
    & + article {
      border-top: 1px solid gainsboro;
    }
    > a {
      font-size: 1rem;
      font-weight: bold;
    }
  `,
  title: css`
    text-decoration: none;
  `,
};
