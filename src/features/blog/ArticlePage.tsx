import type { Article } from "types";
import { Meta, SITE_URL, AUTHOR_NAME } from "core/meta";
import { raw } from "hono/html";
import { Info } from "./Info";
import { css } from "hono/css";
import { List } from "./List";

// Strip HTML tags for plain text content
function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export default function ArticlePage({
  article,
  relatedArticles,
}: {
  article: Article;
  relatedArticles: Omit<Article, "content">[];
}) {
  const articleUrl = `${SITE_URL}${article.url}`;
  const datePublished = new Date(article.date).toISOString();
  const dateModified = new Date(article.updatedAt || article.date).toISOString();
  const articleBody = stripHtml(article.content);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    datePublished,
    dateModified,
    author: [
      {
        "@type": "Person",
        name: AUTHOR_NAME,
        url: SITE_URL,
      },
    ],
    abstract: article.summary,
    keywords: article.tags,
    url: articleUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    articleBody,
  };

  return (
    <main>
      <Meta
        title={article.title}
        description={article.summary || ""}
        canonical={articleUrl}
        type="article"
        publishedTime={datePublished}
        modifiedTime={dateModified}
        tags={article.tags}
      />

      <link rel="stylesheet" href="https://unpkg.com/@speed-highlight/core/dist/themes/github-dim.css" />


      <script type="application/ld+json">
        {raw(JSON.stringify(structuredData))}
      </script>
      <h1 style="margin-bottom: 0.5rem">{article.title}</h1>
      <Info tags={article.tags} date={new Date(article.date)} />
      <div class={css`
        code>div {
          background:#22272e;
          color: white;
          border-radius:0.25rem;
          padding:1rem;
          overflow-x: auto ;
        }
        `}>{raw(article.content)}</div>
      <section class={styles.newsletter}>
        <p class={styles.newsletterTitle}>Little Software Cradle</p>
        <p>Enjoyed the article? I write about indie gems, ideas, tooling, stories and more for larger-than-life people building tiny awesome products.</p>
        <form
          action="https://buttondown.com/api/emails/embed-subscribe/valeriavg"
          method="post"
          class={styles.newsletterForm}
        >
          <input
            type="email"
            name="email"
            placeholder="your@email.com"
            required
            class={styles.emailInput}
          />
          <input type="submit" value="Subscribe" class={styles.submitButton} />
        </form>
        <p class={styles.powered}>
          <a href="https://buttondown.com/refer/valeriavg" target="_blank" rel="noopener noreferrer">
            Powered by Buttondown.
          </a>
        </p>
      </section>
      <section class={styles.links}>
        {!!article.dev_to && (
          <a
            href={`${article.dev_to}#comments`}
            target="_blank"
            rel="noopener noreferrer"
            class={styles.devToLink}
          >
            Discuss on Dev
          </a>
        )}
        {!!article.twitter && (
          <a
            href={`https://twitter.com/intent/tweet?in_reply_to=${article.twitter}`}
            target="_blank"
            rel="noopener noreferrer"
            class={styles.twitterLink}
          >
            Discuss on Twitter
          </a>
        )}
      </section>
      {relatedArticles.length > 0 && (
        <section class={styles.related}>
          <header>Related articles</header>
          <List articles={relatedArticles} linkOnly />
        </section>
      )}
    </main>
  );
}

const styles = {
  newsletter: css`
    margin-top: 2rem;
    padding: 1.5rem 0;
    border-top: 1px solid #f0f0f0;
    border-bottom: 1px solid #f0f0f0;
    text-align: left;
    p {
      margin: 0.25rem 0 0;
      opacity: 0.7;
      font-size: 0.875rem;
      line-height: 1.5;
    }
  `,
  newsletterTitle: css`
    &&&& {
      font-size: 1.25rem;
      font-weight: 600;
      opacity: 1;
      margin: 0 0 0.25rem;
    }
  `,
  newsletterForm: css`
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
    @media (max-width: 640px) {
      flex-direction: column;
    }
  `,
  emailInput: css`
    padding: 0.5rem 0.75rem;
    border: 1px solid #e5e5e5;
    border-radius: 0.25rem;
    font-size: 0.9375rem;
    font-family: inherit;
    flex: 1;
    max-width: 20rem;
    &:focus {
      outline: none;
      border-color: #1a1a1a;
    }
  `,
  submitButton: css`
    padding: 0.5rem 1.5rem;
    background: #1a1a1a;
    color: white;
    border: none;
    border-radius: 0.25rem;
    font-size: 0.9375rem;
    font-family: inherit;
    cursor: pointer;
    &:hover {
      opacity: 0.85;
    }
  `,
  powered: css`
    &&&& {
      font-size: 0.75rem;
      opacity: 0.5;
      margin-top: 0.75rem;
    }
    a {
      color: inherit;
    }
  `,
  links: css`
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    & > * {
      margin: 0.5rem;
    }
  `,
  devToLink: css`
    color: white;
    background: black;
    padding: 0.5rem 1rem;
    text-decoration: none;
  `,
  twitterLink: css`
    color: white;
    background: #1da1f2;
    padding: 0.5rem 1rem;
    text-decoration: none;
  `,
  related: css`
    margin-top: 2rem;
    header {
      font-size: 1.25rem;
      font-weight: bold;
    }
  `,
};
