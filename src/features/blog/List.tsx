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
    padding: 2rem 0;

    & + article {
      border-top: 1px solid #e5e5e5;
    }

    h2 {
      margin: 0 0 0.75rem;
      font-size: 1.5rem;
      font-weight: 600;
      letter-spacing: -0.01em;
      line-height: 1.3;
    }

    p {
      line-height: 1.7;
      margin: 0.75rem 0;
      opacity: 0.75;
    }

    > a:last-child {
      font-size: 0.9375rem;
      font-weight: 500;
      opacity: 0.7;
      transition: opacity 0.2s ease;

      &:hover {
        opacity: 1;
      }
    }
  `,
  title: css`
    text-decoration: none;
    opacity: 1;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.75;
    }
  `,
};
